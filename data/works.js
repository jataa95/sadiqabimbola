// The paintings. Entries marked `workingTitle: true` or with "TBC" values are
// placeholders — swap in the real titles, sizes and years when Abimbola confirms them.
// `lowRes: true` means we only have a small image (cropped from the exhibition
// catalogue); replace it with a proper photograph of the painting when available.
const d = (src, w, h, alt) => ({ src, width: w, height: h, alt });

const STORY_TBC = "More about this painting, in the artist's own words, coming soon.";

export const works = [
  {
    slug: "unwritten-chapters",
    index: 1,
    title: "Unwritten Chapters",
    medium: "Acrylic on canvas",
    size: "62 × 76 cm",
    year: "2025",
    theme: "Learning, becoming",
    exhibited: "Undiscovered Abuja 3.0",
    statement:
      "A girl reads with a pencil in hand. The next chapter isn't written yet — and she intends to write it herself.",
    story: [
      "A young girl in a green dress bends over an open book, its red cover alive with colour, a pencil ready between her fingers. Behind her, lavender and yellow are dragged across the canvas in thick ridges of paint.",
      // PLACEHOLDER: replace with Abimbola's own words about this painting.
      "Every surface carries the mark of the palette knife — the face built up in sculpted strokes of red, green and orange.",
    ],
    image: d("/works/unwritten-chapters.jpg", 1440, 1731, "Unwritten Chapters — a girl in a green dress reading a red book, painted in thick impasto on a lavender ground"),
    hero: d("/works/unwritten-chapters.jpg", 1440, 1731, "Unwritten Chapters"),
    details: [
      d("/details/uc-face.jpg", 500, 500, "Detail: the reader's face, sculpted in knife strokes"),
      d("/details/uc-book.jpg", 540, 480, "Detail: the red cover of the book"),
      d("/details/uc-hands.jpg", 520, 500, "Detail: a hand holding a pencil"),
      d("/details/uc-dress.jpg", 560, 401, "Detail: the green dress"),
    ],
  },
  {
    slug: "sisters-in-strength",
    index: 2,
    title: "Sisters in Strength",
    medium: "Acrylic on canvas",
    size: "62 × 76 cm",
    year: "2025",
    theme: "Sisterhood, womanhood",
    exhibited: "Undiscovered Abuja 3.0",
    lowRes: true,
    statement: "Two young women hold each other close — strength that is shared, not carried alone.",
    story: [
      "Two sisters embrace against a warm terracotta ground, one in turquoise, one in orange, both smiling straight out of the canvas.",
      STORY_TBC, // PLACEHOLDER
    ],
    image: d("/works/sisters-in-strength.jpg", 293, 359, "Sisters in Strength — two young women embracing, one in turquoise and one in orange"),
    hero: null,
    details: [],
  },
  {
    slug: "ireti",
    index: 3,
    title: "Ireti",
    medium: "Acrylic on canvas",
    size: "64 × 76 cm",
    year: "2025",
    theme: "Hope",
    exhibited: "Undiscovered Abuja 3.0",
    lowRes: true,
    statement: "Ireti — hope. A face turned to the light, eyes closed, smiling.",
    story: [
      "A close portrait of a young woman, eyes closed and smiling, her face broken into vivid planes of orange, green, pink and violet.",
      STORY_TBC, // PLACEHOLDER
    ],
    image: d("/works/ireti.jpg", 290, 354, "Ireti — a smiling young woman with closed eyes, her face painted in vivid multicoloured impasto"),
    hero: null,
    details: [],
  },
  {
    slug: "untitled-i",
    index: 4,
    title: "Untitled I",
    workingTitle: true, // PLACEHOLDER title
    medium: "Acrylic on canvas",
    size: "Size TBC",
    year: "2025",
    theme: "Kinship",
    statement: "Two children pause in the heat of the day — one in a sun hat, one looking past her shoulder.",
    story: [
      "Two young figures sit close together against a hazy ground of cream, green and ochre. Their skin is built from crimson, violet and green, the light catching in raised ridges of paint.",
      STORY_TBC, // PLACEHOLDER
    ],
    image: d("/works/untitled-i.jpg", 1440, 1800, "Two children painted in thick multicoloured impasto, one wearing a pale sun hat"),
    hero: d("/works/untitled-i.jpg", 1440, 1800, "Untitled I"),
    details: [
      d("/details/u1-face.jpg", 520, 520, "Detail: the child in the sun hat"),
      d("/details/u1-girl.jpg", 360, 360, "Detail: the second child's face"),
      d("/details/u1-dress.jpg", 510, 500, "Detail: a turquoise and green dress"),
      d("/details/u1-sleeve.jpg", 380, 480, "Detail: the red sleeve"),
    ],
  },
  {
    slug: "untitled-ii",
    index: 5,
    title: "Untitled II",
    workingTitle: true, // PLACEHOLDER title
    medium: "Acrylic on canvas",
    size: "Size TBC",
    year: "Year TBC",
    theme: "Community",
    statement: "A crowd in ochre and cobalt — arms raised, bodies close, a shared moment rendered in raised paint.",
    story: [
      "A limited palette of terracotta, cream and ultramarine builds a crowd of figures with raised arms. The paint stands proud of the canvas, almost sculptural.",
      STORY_TBC, // PLACEHOLDER
    ],
    image: d("/works/untitled-ii-angle.jpg", 1440, 1800, "A painting of a crowd in terracotta, cream and ultramarine, seen at an angle on a white wall"),
    hero: d("/works/untitled-ii.jpg", 1440, 1795, "Close view of the crowd painting's textured surface"),
    details: [
      d("/details/u2-face.jpg", 540, 540, "Detail: a face drawn in ultramarine"),
      d("/details/u2-crowd.jpg", 640, 540, "Detail: raised arms in the crowd"),
      d("/details/u2-cloth.jpg", 620, 645, "Detail: the deep blue cloth"),
    ],
  },
];

export const getWork = (slug) => works.find((w) => w.slug === slug);

// Thumbnail used in "More works" cards: a detail crop when we have one.
export const thumbOf = (w) => w.details[0] ?? w.image;
