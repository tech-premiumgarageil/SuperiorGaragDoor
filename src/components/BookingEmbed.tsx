"use client";

import { useEffect, useRef } from "react";
import { bookingEmbedScript, bookingFormId } from "@/lib/booking-embed";

export function BookingEmbed() {
  const embedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const embed = embedRef.current;
    if (!embed) return;

    // Keep the mount directly before the script, as required by the provider.
    const container = document.createElement("div");
    container.id = `crm-form-${bookingFormId}`;

    // Run the embed on each mount, including after client-side navigation.
    const script = document.createElement("script");
    script.src = bookingEmbedScript;
    script.dataset.formId = bookingFormId;
    embed.append(container, script);

    return () => {
      script.remove();
      container.remove();
    };
  }, []);

  return (
    <div className="rounded-[2rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-md sm:p-5">
      <div id="request-service" ref={embedRef} className="min-h-[400px]" />
    </div>
  );
}
