/**
 * Web version of `public/packages.pdf`. The wording and photos come from that file,
 * so when the PDF changes, update this list and the photos in `public/brochure/` too.
 */
export type BrochurePhoto = {
  /** File in `public/brochure/`, without the extension */
  file: string;
  width: number;
  height: number;
  alt: string;
};

export type BrochureCard = BrochurePhoto & {
  label?: string;
  text?: string;
  note?: string;
};

export type BrochureRow = {
  title?: string;
  /** Wording shared by every photo in the row */
  text?: string;
  cards: BrochureCard[];
};

export type BrochurePackage = {
  id: string;
  price: string;
  groups: { title: string; intro?: string; rows: BrochureRow[] }[];
};

export const PACKAGES_PDF_URL = "/packages.pdf";

export const BROCHURE_PACKAGES: BrochurePackage[] = [
  {
    id: "60",
    price: "Rs 60,000",
    groups: [
      {
        title: "Ceremony",
        rows: [
          {
            title: "Stage alternatives",
            text: "Stage decoration options will be created based on requests, tailored for those who prefer a mandap or a backdrop.",
            cards: [
              { file: "60-stage-1", width: 414, height: 335, alt: "White draped mandap with blush flowers on a lawn" },
              { file: "60-stage-2", width: 410, height: 282, alt: "Golden draped backdrop with a greenery garland and sofa" },
            ],
          },
          {
            cards: [
              {
                file: "60-bridal-corner", width: 429, height: 410, alt: "White draped arch with floral arrangements",
                label: "Bridal corner",
                text: "A beautiful bridal corner featuring an elegant white draped arch with lush floral arrangements, creating a serene and intimate space for the bride’s special moments.",
              },
              {
                file: "60-entrance", width: 400, height: 400, alt: "White flowers on tall gold metal stands",
                label: "Entrance",
                text: "Two sets of floral arrangements on metal stands at the entrance.",
              },
              {
                file: "60-aisle", width: 286, height: 354, alt: "Aisle chairs tied with white fabric ribbons",
                label: "Aisle deco",
                text: "The aisle is decorated with soft white fabric ribbons tied in elegant bows, with delicate floral accents adding a touch of charm and romance.",
              },
            ],
          },
        ],
      },
      {
        title: "Wedding reception",
        rows: [
          {
            cards: [
              {
                file: "60-cake-table", width: 400, height: 600, alt: "Cake table with white flowers and candles",
                label: "Cake table",
                text: "A beautiful cake table with white flowers, greenery, and candles, creating a serene, elegant setting.",
              },
              {
                file: "60-main-table", width: 356, height: 534, alt: "Main table edged with a white floral garland",
                label: "Main table",
                text: "Main family table adorned with lush white flowers, greenery, and candles, creating a sophisticated atmosphere.",
              },
              {
                file: "60-guest-tables", width: 368, height: 552, alt: "Low centerpiece of white roses in a gold bowl",
                label: "Guest tables",
                text: "Elegant low table centerpiece featuring a beautiful floral arrangement with soft roses and greenery, complemented by three floating candles for a warm atmosphere.",
                note: "20 tables only",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "80",
    price: "Rs 80,000",
    groups: [
      {
        title: "Ceremony",
        intro: "We offer three options for the mandap decor, and we will customize the design upon request according to your requirements.",
        rows: [
          {
            title: "Stage alternatives",
            cards: [
              {
                file: "80-stage-1", width: 410, height: 410, alt: "Mandap covered in pink roses with soft drapes",
                text: "A stunning mandap adorned with lush pink and rose-colored flowers, complemented by soft flowing drapes, creating a vibrant and romantic focal point.",
              },
              {
                file: "80-stage-2", width: 448, height: 299, alt: "Couple under a wooden mandap with a pink floral canopy",
                text: "A beautiful mandap featuring a canopy of lush pink flowers and greenery, complemented by flowing white drapes, creating a romantic and elegant atmosphere for the ceremony.",
              },
              {
                file: "80-stage-3", width: 540, height: 360, alt: "Floral backdrop framing a white couch by candlelight",
                text: "A stunning floral backdrop with cascading pink roses and greenery frames a luxurious white couch, surrounded by elegant floral arrangements. Soft lighting from chandeliers and candles enhances the romantic atmosphere, perfect for a memorable celebration.",
              },
            ],
          },
          {
            cards: [
              {
                file: "80-bridal-corner-1", width: 368, height: 368, alt: "Bride seated under a pink and red floral arch",
                label: "Bridal corner",
                text: "A vibrant setup for a Sangeet ceremony, featuring a floral arch with marigolds, colorful tassels, and a lively backdrop.",
              },
              {
                file: "80-bridal-corner-2", width: 400, height: 385, alt: "Red and orange floral arch with floor cushions",
                label: "Bridal corner",
                text: "The bright yellow and pink decor creates a festive, joyful atmosphere, perfect for celebration.",
              },
              {
                file: "80-entrance", width: 320, height: 320, alt: "White flowers on tall gold metal stands",
                label: "Entrance",
                text: "Two sets of floral arrangements on metal stands at the entrance.",
              },
              {
                file: "80-aisle", width: 294, height: 442, alt: "White floral arrangement on a gold stand beside aisle chairs",
                label: "Aisle deco",
                text: "Six floral arrangements in elegant gold stands, placed along the aisle to create a beautiful and cohesive look.",
              },
            ],
          },
        ],
      },
      {
        title: "Wedding reception",
        rows: [
          {
            cards: [
              {
                file: "80-main-table", width: 360, height: 480, alt: "Long white main table with flowers and greenery",
                label: "Main table",
                text: "A beautifully draped white main table, adorned with lush white flowers and greenery, creating a clean and elegant look.",
              },
              {
                file: "80-cake-table", width: 286, height: 384, alt: "Tiered cake on a table draped with greenery",
                label: "Cake table",
                text: "A beautiful cake table with white flowers, greenery, and candles, creating a serene, elegant setting.",
              },
              {
                file: "80-guest-tables", width: 320, height: 480, alt: "Reception tables with white floral centerpieces",
                label: "Guest tables",
                text: "10 high and 10 low centerpieces alternated for a balanced and elegant arrangement. This elegant reception setup features beautifully arranged white floral centerpieces on each table.",
                note: "20 tables only",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "100",
    price: "Rs 100,000",
    groups: [
      {
        title: "Mehendi and Haldi",
        rows: [
          {
            title: "Mehendi lounge",
            text: "A vibrant Mehendi lounge setup featuring a floral backdrop, rustic bench, colorful cushions, plush seating, warm rugs, and low wooden tables, blending tradition and style beautifully, offering a relaxed yet festive atmosphere.",
            cards: [
              { file: "100-mehendi-1", width: 339, height: 423, alt: "Mehendi lounge with a floral backdrop and pink cushions" },
              { file: "100-mehendi-2", width: 237, height: 417, alt: "Low wooden table with orange cushions and rugs" },
            ],
          },
          {
            title: "Haldi",
            text: "A vibrant Haldi setup featuring a bright yellow backdrop with floral accents and cascading fabric, paired with a colorful purple and yellow seating area, creating a cheerful and lively atmosphere.",
            cards: [
              { file: "100-haldi", width: 560, height: 374, alt: "Yellow draped Haldi stage with purple seating" },
            ],
          },
        ],
      },
      {
        title: "Ceremony",
        intro: "We offer 7 options for the mandap decor, and we will customize the design upon request according to your requirements.",
        rows: [
          {
            title: "Wooden alternatives",
            cards: [
              {
                file: "100-wooden-1", width: 410, height: 410, alt: "Wooden mandap with orange, yellow and purple flowers",
                text: "A stunning alternative wooden structure, adorned with vibrant floral arrangements in shades of yellow, orange, and purple. The elegant design creates a luxurious and romantic atmosphere, perfect for a memorable celebration.",
              },
              {
                file: "100-wooden-2", width: 352, height: 303, alt: "Mandap with soft pink drapes and vibrant flowers",
                text: "A wooden alternative mandap featuring soft pink drapes, accented with vibrant floral arrangements, creating an elegant and romantic atmosphere for the ceremony. The design offers a sophisticated and fresh look, perfect for your wedding.",
              },
              {
                file: "100-wooden-3", width: 515, height: 343, alt: "Beach mandap in soft pinks and creams with white drapes",
                text: "A stunning wooden alternative mandap with elegant floral arrangements in soft pinks and creams, complemented by flowing white drapes. Lush floral accents at the base enhance the romantic and sophisticated atmosphere, creating a perfect setting for an unforgettable occasion.",
              },
            ],
          },
          {
            title: "Wooden boards",
            cards: [
              {
                file: "100-boards-1", width: 600, height: 414, alt: "Personalized backdrop with a floral arch and sofa",
                text: "A beautiful setup featuring wooden boards with a personalized design, highlighted by elegant floral arrangements in soft tones. The backdrop includes a stunning floral arch framing the names, complemented by soft lighting and a luxurious sofa, creating a sophisticated and inviting atmosphere for the celebration.",
              },
              {
                file: "100-boards-2", width: 609, height: 404, alt: "Three wooden panels with cascading florals and a white loveseat",
                text: "This wooden board backdrop features three vertical panels with golden trims, adorned with cascading florals and crystal strands. A white and gold tufted loveseat sits at the center, flanked by elegant side tables with candles and florals, creating a sophisticated and romantic ambiance.",
              },
            ],
          },
          {
            title: "Metal structure",
            cards: [
              {
                file: "100-metal-1", width: 368, height: 360, alt: "Tall metal canopy with cascading white florals",
                text: "A grand metal structure with tall vertical rods, creating an open and airy canopy adorned with cascading florals and crystal strands. The setup exudes luxury and elegance, perfect for upscale events.",
              },
              {
                file: "100-metal-2", width: 368, height: 368, alt: "Metal arch backdrop with warm lighting and a sofa",
                text: "A modern metal frame backdrop with soft arches, accented with warm lighting and floral arrangements. The sleek design and neutral tones offer a sophisticated yet minimalistic aesthetic.",
              },
            ],
          },
          {
            cards: [
              {
                file: "100-entrance", width: 401, height: 601, alt: "Pastel roses on tall white stands",
                label: "Entrance",
                text: "Elegant floral arrangements on tall white support, featuring soft pastel roses and lush greenery, creating a grand and inviting entryway.",
              },
              {
                file: "100-aisle-1", width: 360, height: 461, alt: "Indoor aisle lined with flowers and gold decor",
                label: "Aisle deco",
                text: "Lined with lush floral arrangements and gold-accented decor, creating a romantic and elegant pathway for the bride’s entrance.",
              },
              {
                file: "100-aisle-2", width: 360, height: 540, alt: "Roses and greenery along white aisle chairs",
                label: "Aisle deco",
                text: "Floral arrangements featuring a mix of roses and greenery placed along the chairs, adding a touch of elegance and romance to the ceremony setup.",
              },
            ],
          },
        ],
      },
      {
        title: "Wedding reception",
        rows: [
          {
            cards: [
              {
                file: "100-main-table", width: 419, height: 512, alt: "Main table covered in white flowers and greenery",
                label: "Main table",
                text: "A beautifully draped white main table, adorned with lush white flowers and greenery, creating a clean and elegant look.",
              },
              {
                file: "100-cake-table", width: 288, height: 466, alt: "Tiered cake outdoors with flowers and candles",
                label: "Cake table",
                text: "A beautiful cake table with white flowers, greenery, and candles, creating a serene, elegant setting.",
              },
              {
                file: "100-guest-tables-1", width: 320, height: 480, alt: "Low centerpiece of white roses",
                label: "Guest tables",
                text: "10 high and 10 low centerpieces alternated for a balanced and elegant arrangement.",
              },
              {
                file: "100-guest-tables-2", width: 320, height: 480, alt: "Tall white floral centerpiece on a round table",
                label: "Guest tables",
                text: "This elegant reception setup features beautifully arranged white floral centerpieces on each table.",
                note: "20 tables only",
              },
            ],
          },
        ],
      },
    ],
  },
];
