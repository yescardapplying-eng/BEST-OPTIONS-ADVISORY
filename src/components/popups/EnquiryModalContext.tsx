"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { LocationEnquiryContext } from "@/lib/enquiry";
import { trackEvent } from "@/lib/analytics";

export interface OpenEnquiryModalOptions {
  defaultService?: string;
  defaultPackage?: string;
  defaultState?: string;
  defaultCity?: string;
  locationContext?: LocationEnquiryContext;
  trigger?: string;
}

interface EnquiryModalContextValue {
  isOpen: boolean;
  options: OpenEnquiryModalOptions;
  pageLocationContext: LocationEnquiryContext | null;
  setPageLocationContext: (ctx: LocationEnquiryContext | null) => void;
  openModal: (opts?: OpenEnquiryModalOptions) => void;
  closeModal: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue | null>(null);

export function EnquiryModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<OpenEnquiryModalOptions>({});
  const [pageLocationContext, setPageLocationContext] =
    useState<LocationEnquiryContext | null>(null);

  const openModal = useCallback(
    (opts: OpenEnquiryModalOptions = {}) => {
      setOptions({
        ...opts,
        locationContext: opts.locationContext ?? pageLocationContext ?? undefined,
      });
      setIsOpen(true);
      trackEvent("enquiry_popup_open", {
        trigger: opts.trigger || "cta",
        service_id: opts.defaultService || undefined,
        package_id: opts.defaultPackage || undefined,
        location_slug:
          (opts.locationContext ?? pageLocationContext)?.locationSlug || undefined,
      });
    },
    [pageLocationContext]
  );

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <EnquiryModalContext.Provider
      value={{
        isOpen,
        options,
        pageLocationContext,
        setPageLocationContext,
        openModal,
        closeModal,
      }}
    >
      {children}
    </EnquiryModalContext.Provider>
  );
}

export function useEnquiryModal(): EnquiryModalContextValue {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) {
    throw new Error("useEnquiryModal must be used within EnquiryModalProvider");
  }
  return ctx;
}
