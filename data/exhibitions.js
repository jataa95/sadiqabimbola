// Exhibitions. Add new shows at the top. Fields marked PLACEHOLDER need confirming.
export const exhibitions = [
  {
    title: "Undiscovered Abuja 3.0",
    kind: "Group exhibition",
    venue: "Thought Pyramid Art Centre",
    city: "Abuja",
    address: "18 Libreville Crescent, Wuse II, Abuja",
    year: "2025", // PLACEHOLDER: confirm the year of the show
    works: ["Sisters in Strength", "Ireti", "Unwritten Chapters"],
    images: {
      poster: { src: "/exhibitions/undiscovered-abuja-poster.jpg", width: 1080, height: 873, alt: "Undiscovered Abuja 3.0 — A Group Art Exhibition poster" },
      room: { src: "/exhibitions/undiscovered-abuja-viewers.jpg", width: 1080, height: 1440, alt: "Visitors looking at Sisters in Strength and Unwritten Chapters on the gallery wall" },
    },
  },
  // PLACEHOLDER: the bio mentions "numerous exhibitions across Nigeria" — add them here
  // ({ title, kind, venue, city, year }).
  { title: "Exhibition title", kind: "Group exhibition", venue: "Venue to be added", city: "City", year: "Year", placeholder: true },
  { title: "Exhibition title", kind: "Group exhibition", venue: "Venue to be added", city: "City", year: "Year", placeholder: true },
];

export const process = [
  {
    title: "A lived story",
    text: "Every painting begins with a real experience — her own, or one she has witnessed: sisterhood, girlhood, quiet strength, a moment of joy.",
  },
  {
    title: "Drawing it out",
    text: "The composition is drawn directly onto the canvas, finding the gestures, the faces and the colour that will carry the story.",
  },
  {
    title: "The palette knife",
    text: "Acrylic is laid on thick with the knife — layer over layer, ridge over ridge — until skin, cloth and light stand up off the surface.",
  },
  {
    title: "Seen, heard, valued",
    text: "The finished, signed work goes out to exhibitions, collectors and commissions — so these stories are not only seen, but kept.",
  },
];
