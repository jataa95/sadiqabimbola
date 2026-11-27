// Central place for the artist's details — edit here and the whole site updates.
// Anything marked PLACEHOLDER is waiting on real content from Abimbola.
export const artist = {
  name: "Sadiq Abimbola",
  fullName: "Sadiq Abimbola Rukayat",
  handle: "sadiq_abimbola_rukayat",
  role: "Painter",
  tagline: "Human experiences through an African lens",
  born: "4 April 2000",
  origin: "Kogi State, Nigeria",
  instagram: "https://www.instagram.com/sadiq_abimbola_rukayat/",
  // PLACEHOLDER: add a Facebook / X / LinkedIn URL if she has one.
  facebook: null,
  // PLACEHOLDER: add a contact email so "Ask about this work" opens an email
  // instead of Instagram.
  email: null,
  // PLACEHOLDER: the city she works from.
  studio: "To be confirmed",
};

export const education = [{ title: "BA Fine Arts (Painting)", place: "Ahmadu Bello University, Zaria" }];

export const memberships = ["Female Artists Association of Nigeria (FEAAN)"];

export const press = [
  {
    outlet: "OBADARABI",
    title: "Creative Spotlight",
    // PLACEHOLDER: paste the link to the feature.
    url: null,
  },
];

export const statement = [
  "I am a visual artist working primarily with acrylics in impasto style, using palette knife techniques to create textured, expressive works that explore human experiences through an African lens. Rooted in personal narratives and cultural heritage, my practice challenges stereotypes and highlights the depth, resilience, and beauty of African identity.",
  "My art is deeply inspired by lived experiences and cultural heritage. Through bold strokes and tactile surfaces, I explore themes of identity, womanhood, strength, and transformation. I am especially passionate about challenging stereotypes and reshaping perceptions of African culture. My creative process is both introspective and expressive, allowing me to bring unseen or overlooked stories to the forefront.",
  "Through my art, I aim to provoke thought, inspire connection, and contribute to a global appreciation of African culture. Ultimately, my goal is to ensure our stories are not only seen and heard, but valued — preserving our legacy and inspiring future generations.",
];

export const contactHref = (a = artist) => (a.email ? `mailto:${a.email}` : a.instagram);
