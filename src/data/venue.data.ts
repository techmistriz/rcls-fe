import type { VenueImage, VenueInfo } from "@/src/types";

export const venueImages: VenueImage[] = [
  { src: "/le_meridien.jpg", alt: "Le Meridien, New Delhi Venue" },
  { src: "/le-meridien.jpeg", alt: "Le Meridien, New Delhi" },
];

export const venueInfo: VenueInfo = {
  name: "Le Meridien, New Delhi",
  address: "Windsor Pl, Connaught Place, New Delhi - 110001",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Le+Meridien+New+Delhi,+Windsor+Place,+Connaught+Place,+New+Delhi&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Le+Meridien+New+Delhi,+Windsor+Place,+Connaught+Place,+New+Delhi",
};
