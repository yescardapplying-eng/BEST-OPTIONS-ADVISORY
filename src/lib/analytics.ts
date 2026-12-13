"use client";

export type AnalyticsEventName =
  | "enquiry_popup_open"
  | "enquiry_popup_dismiss"
  | "generate_lead"
  | "contact_form_start"
  | "contact_form_submit"
  | "package_enquiry_click"
  | "service_cta_click"
  | "article_read"
  | "footer_phone_click"
  | "location_page_view"
  | "location_directory_search"
  | "location_state_filter"
  | "location_related_area_click"
  | "location_service_click"
  | "location_package_enquiry";

export interface AnalyticsEventParams {
  page_type?: string;
  source_page?: string;
  service_id?: string;
  package_id?: string;
  location_id?: string;
  location_slug?: string;
  state_slug?: string;
  source_group?: string;
  article_slug?: string;
  trigger?: string;
}

declare global {
  interface Window {
    gtag?: (
      command: string,
      eventName: string,
      params?: Record<string, string | number | boolean>
    ) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: AnalyticsEventParams = {}
): void {
  if (typeof window === "undefined") return;

  // Never send personal information (names, phones, emails, messages)
  const safeParams: Record<string, string> = {};
  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string" && value.trim()) {
      safeParams[key] = value.trim();
    }
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, safeParams);
  }
}
