"use client";

import { getCalApi } from "@calcom/embed-react";
import { ArrowUpRight } from "lucide-react";
import { useEffect } from "react";

export default function CalBooking() {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "say-hello" });

      cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <button
      type="button"
      data-cal-namespace="say-hello"
      data-cal-link="prince-chaurasiya-od8nz2/say-hello"
      data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
      className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-all duration-300 hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
    >
      Say "Hello"{" "}
      <ArrowUpRight
        size={16}
        className="ml-2 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </button>
  );
}
