import links from "@/config/links";
import type { Event, Organization, PostalAddress } from "schema-dts";

export const address = {
  "@type": "PostalAddress",

  streetAddress: "Rued Langgaards Vej 7",
  postalCode: "2300",
  addressLocality: "København S",
  addressCountry: "DK",
} satisfies PostalAddress;

export const organization = {
  "@type": "Organization",

  parentOrganization: {
    "@type": "Organization",
    name: "Student Council of IT University of Copenhagen",
    taxID: "32481809",
    memberOf: {
      "@type": "CollegeOrUniversity",
      name: "IT-University of Copenhagen",
      address,
    },
  },

  name: "ITU LAN",
  description:
    "ITU LAN is an biannual LAN event hosted at the IT University of Copenhagen.",
  url: "https://itulan.dk",
  email: "info@itulan.dk",
  logo: "https://itulan.dk/logo.png",
} satisfies Organization;

export const event = {
  "@type": "SocialEvent",

  name: "ITULAN Fall",
  description: organization.description,

  startDate: "2026-10-23T16:00:00+02:00", // ensure is correct!!
  endDate: "2026-10-25T12:00:00+02:00",

  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: organization.parentOrganization.name,
    address,
  },
  image: ["https://itulan.dk/logo.png"],
  offers: [
    {
      "@type": "Offer",
      name: "Seating Ticket",
      url: links.ticketUrl,
      price: "70",
      priceCurrency: "DKK",
      availability: "https://schema.org/OnlineOnly",
    },
    {
      "@type": "Offer",
      name: "Roaming Ticket",
      url: links.ticketUrl,
      price: "35",
      priceCurrency: "DKK",
      availability: "https://schema.org/OnlineOnly",
    },
  ],
  inLanguage: [
    {
      "@type": "Language",
      name: "Danish",
    },
    {
      "@type": "Language",
      name: "English",
    },
  ],
  organizer: organization,
} satisfies Event;
