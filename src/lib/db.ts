import mysql from "mysql2/promise";

let pool: mysql.Pool | null = null;
let tableInitialized = false;

export function isDatabaseConfigured(): boolean {
  if (process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0) {
    return true;
  }
  return Boolean(
    process.env.DB_HOST && process.env.DB_NAME && process.env.DB_USER
  );
}

export function getDbPool(): mysql.Pool {
  if (pool) return pool;

  const databaseUrl = process.env.DATABASE_URL?.trim();
  const ssl =
    process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : undefined;

  if (databaseUrl) {
    const parsed = new URL(databaseUrl);
    pool = mysql.createPool({
      host: parsed.hostname,
      port: parsed.port ? parseInt(parsed.port, 10) : 3306,
      user: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password),
      database: parsed.pathname.replace(/^\//, ""),
      ssl,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 10000,
      timezone: "+05:30",
    });
    return pool;
  }

  const host = process.env.DB_HOST || "localhost";
  const port = parseInt(process.env.DB_PORT || "3306", 10);
  const user = process.env.DB_USER || "root";
  const password = process.env.DB_PASS || process.env.DB_PASSWORD || "";
  const database = process.env.DB_NAME || "best_options_advisory";

  pool = mysql.createPool({
    host,
    port,
    user,
    password,
    database,
    ssl,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000,
    timezone: "+05:30",
  });

  return pool;
}

export async function ensureLeadsTable(): Promise<void> {
  if (tableInitialized) return;

  const db = getDbPool();
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS \`leads\` (
      \`id\` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      \`form_type\` ENUM('popup', 'contact') NOT NULL DEFAULT 'popup',
      \`lead_reference\` VARCHAR(40) UNIQUE,
      \`full_name\` VARCHAR(100) NOT NULL,
      \`mobile_number\` VARCHAR(20) NOT NULL,
      \`email\` VARCHAR(150) NULL,
      \`state\` VARCHAR(100) NULL,
      \`city\` VARCHAR(100) NULL,
      \`interested_service\` VARCHAR(120) NULL,
      \`interested_package\` VARCHAR(120) NULL,
      \`message\` TEXT NULL,
      \`consent_accepted\` TINYINT(1) NOT NULL DEFAULT 1,
      \`consent_version\` VARCHAR(40) NULL,
      \`source_page\` VARCHAR(255) DEFAULT '/',
      \`location_slug\` VARCHAR(150) NULL,
      \`ip_address\` VARCHAR(45) NULL,
      \`user_agent\` TEXT NULL,
      \`status\` ENUM('new', 'contacted', 'onboarded', 'not_interested', 'invalid') NOT NULL DEFAULT 'new',
      \`notes\` TEXT NULL,
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX \`idx_lead_form_type\` (\`form_type\`),
      INDEX \`idx_lead_status\` (\`status\`),
      INDEX \`idx_lead_created\` (\`created_at\`),
      INDEX \`idx_lead_mobile\` (\`mobile_number\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;

  try {
    await db.query(createTableQuery);
    tableInitialized = true;
  } catch (err) {
    console.warn("[DB] Warning ensuring leads table:", (err as Error).message);
  }
}
