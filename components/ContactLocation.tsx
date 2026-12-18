"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Clock, Phone, MessageCircle, ExternalLink, Send } from "lucide-react";
import { getWhatsAppUrl, restaurantConfig } from "@/data/restaurantConfig";

export default function ContactLocation() {
  const [guestName, setGuestName] = useState("");
  const [guests, setGuests] = useState("4 Guests");
  const [visitTime, setVisitTime] = useState("Dinner (8:00 PM)");
  const [notes, setNotes] = useState("");

  const handleWhatsAppEnquiry = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${restaurantConfig.brand.name}, I would like to send a table / dining enquiry (Demo):`,
      guestName.trim() ? `• Name: ${guestName.trim()}` : null,
      `• Party Size: ${guests}`,
      `• Preferred Slot: ${visitTime}`,
      notes.trim() ? `• Note: ${notes.trim()}` : null,
    ].filter(Boolean);

    window.open(getWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="bg-cream py-20 lg:py-28">
      <div className="container mx-auto">
        <div className="mx-auto max-w-2xl text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-spiceRed mb-3">
            Visit &amp; Connect
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-darkBrown mb-4">
            Location, Hours &amp; Enquiries
          </h2>
          <p className="text-darkBrown-muted text-base sm:text-lg">
            Sample Ahmedabad restaurant location and instant WhatsApp enquiry workflow ready to customize with your real restaurant details.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details + Quick WhatsApp Enquiry Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 rounded-2xl border border-outline bg-cream-light p-7 sm:p-8 shadow-card">
            <div className="space-y-6">
              <div>
                <span className="inline-block rounded-full bg-spiceRed/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-spiceRed mb-3">
                  Demo Location Details
                </span>
                <h3 className="font-display text-2xl font-bold text-darkBrown">
                  {restaurantConfig.brand.name}
                </h3>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-spiceRed text-gold-light">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-darkBrown">
                    Address (Ahmedabad Demo)
                  </div>
                  <p className="text-sm text-darkBrown-muted leading-relaxed">
                    {restaurantConfig.contact.addressLine1}
                    <br />
                    {restaurantConfig.contact.addressLine2}
                    <br />
                    <span className="text-xs italic">
                      {restaurantConfig.contact.landmarkNote}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-spiceRed text-gold-light">
                  <Clock className="h-5 w-5" />
                </span>
                <div className="w-full">
                  <div className="text-sm font-semibold text-darkBrown mb-1">
                    Opening Hours
                  </div>
                  <div className="space-y-1 text-sm text-darkBrown-muted">
                    {restaurantConfig.hours.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-2"
                      >
                        <span>{row.label}</span>
                        <span className="font-medium text-darkBrown">
                          {row.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-spiceRed text-gold-light">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-darkBrown">
                    Phone / WhatsApp
                  </div>
                  <a
                    href={`tel:+${restaurantConfig.contact.whatsappNumber}`}
                    className="text-sm font-medium text-spiceRed hover:text-gold-hover"
                  >
                    {restaurantConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Table / Catering Enquiry Form */}
            <form
              onSubmit={handleWhatsAppEnquiry}
              className="mt-2 space-y-3 border-t border-outline pt-6"
            >
              <div className="text-sm font-semibold text-darkBrown">
                Quick WhatsApp Table / Order Enquiry
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Your Name"
                  aria-label="Your Name"
                  className="w-full rounded-xl border border-outline bg-white px-3.5 py-2.5 text-sm text-darkBrown placeholder:text-darkBrown-muted/60 focus:border-gold focus:outline-none"
                />
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  aria-label="Number of Guests"
                  className="w-full rounded-xl border border-outline bg-white px-3.5 py-2.5 text-sm text-darkBrown focus:border-gold focus:outline-none"
                >
                  <option>2 Guests</option>
                  <option>4 Guests</option>
                  <option>6 Guests</option>
                  <option>8+ Family Group</option>
                  <option>Takeaway / Parcel</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={visitTime}
                  onChange={(e) => setVisitTime(e.target.value)}
                  aria-label="Preferred Dining Time"
                  className="w-full rounded-xl border border-outline bg-white px-3.5 py-2.5 text-sm text-darkBrown focus:border-gold focus:outline-none"
                >
                  <option>Lunch (12:30 PM)</option>
                  <option>Lunch (2:00 PM)</option>
                  <option>Dinner (7:30 PM)</option>
                  <option>Dinner (8:00 PM)</option>
                  <option>Dinner (9:30 PM)</option>
                </select>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Dish / Thali note (optional)"
                  aria-label="Optional dining note"
                  className="w-full rounded-xl border border-outline bg-white px-3.5 py-2.5 text-sm text-darkBrown placeholder:text-darkBrown-muted/60 focus:border-gold focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-spiceRed px-6 py-3.5 text-sm font-semibold text-cream shadow-md transition-all hover:bg-spiceRed-hover"
              >
                <MessageCircle className="h-4 w-4 text-gold-light" />
                <span>Send WhatsApp Enquiry</span>
                <Send className="h-3.5 w-3.5 opacity-80" />
              </button>
            </form>
          </div>

          {/* Interactive Google Map Embed + Direct Link Card */}
          <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-2xl border border-outline bg-cream-light shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline px-6 py-4 bg-cream-warm/60">
              <div>
                <h3 className="font-display text-xl font-bold text-darkBrown">
                  Sindhu Bhavan Road, Bodakdev (Demo Map)
                </h3>
                <p className="text-xs text-darkBrown-muted">
                  Clearly marked demo coordinates in Ahmedabad, Gujarat
                </p>
              </div>
              <a
                href={restaurantConfig.contact.googleMapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-spiceRed/30 bg-white px-4 py-2 text-xs font-semibold text-spiceRed transition-colors hover:bg-spiceRed hover:text-cream"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="relative flex-1 min-h-[360px] lg:min-h-[480px] bg-cream-warm">
              <iframe
                title={`${restaurantConfig.brand.name} Ahmedabad Demo Location Map`}
                src={restaurantConfig.contact.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
