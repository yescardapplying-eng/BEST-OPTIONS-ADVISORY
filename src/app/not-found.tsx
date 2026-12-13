import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="bg-[#F8F7F2] py-16 lg:py-24">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <div className="rounded-2xl border border-[#D6DDD1] bg-white p-8 shadow-xs sm:p-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[#92703C]">
            404 Error
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#052E24] sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-3 text-base text-[#52675B]">
            The page you requested may have moved or is no longer available.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#14532D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#052E24]"
            >
              <span>Return to Homepage</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/our-services"
              className="inline-flex items-center justify-center rounded-lg border border-[#14532D] px-5 py-3 text-sm font-semibold text-[#052E24] hover:bg-[#F8F7F2]"
            >
              Explore Advisory Services
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center rounded-lg border border-[#D6DDD1] px-5 py-3 text-sm font-semibold text-[#52675B] hover:bg-[#F8F7F2]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
