"use client";

import { useEffect } from "react";
import { useEnquiryModal } from "@/components/popups/EnquiryModalContext";
import { trackEvent } from "@/lib/analytics";

export function LocationContextSetter({
  locationId,
  locationSlug,
  sourceGroup,
  administrativeState,
  sourcePage,
}: {
  locationId: string;
  locationSlug: string;
  sourceGroup: string;
  administrativeState: string | null;
  sourcePage: string;
}) {
  const { setPageLocationContext } = useEnquiryModal();

  useEffect(() => {
    setPageLocationContext({
      locationId,
      locationSlug,
      sourceGroup,
      administrativeState,
      sourcePage,
    });
    trackEvent("location_page_view", {
      location_id: locationId,
      location_slug: locationSlug,
      source_group: sourceGroup,
      source_page: sourcePage,
    });
    return () => setPageLocationContext(null);
  }, [
    locationId,
    locationSlug,
    sourceGroup,
    administrativeState,
    sourcePage,
    setPageLocationContext,
  ]);

  return null;
}
