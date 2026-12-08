export type Artwork = {
  id: string;
  title: string;
  subcategory: string;
  description: string;
  image: string;
  imageFit?: 'cover' | 'contain';
  placeholder: boolean;
  caseStudySlug?: string;
};

export type PortfolioCategory = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  subcategories: string[];
  cover: string;
  coverFit?: 'cover' | 'contain';
  artworks: Artwork[];
};

const placeholder = (art: Omit<Artwork, 'placeholder'>): Artwork => ({
  ...art,
  placeholder: true,
});

export const portfolioCategories: PortfolioCategory[] = [
  {
    slug: 'branding-logo-design',
    title: 'Branding & Logo Design',
    shortTitle: 'Branding',
    description: 'Identity explorations, wordmarks, logo systems and visual applications.',
    subcategories: ['Logo Design', 'Brand Identity', 'Stationery', 'Brand Applications'],
    cover: '/assets/placeholders/branding-ai-preview.webp',
    artworks: [
      placeholder({ id: 'brand-01', title: 'Identity System — Concept Preview', subcategory: 'Brand Identity', description: 'Temporary AI-generated identity presentation. Replace with an approved portfolio project.', image: '/assets/placeholders/branding-ai-preview.webp', caseStudySlug: 'identity-concept-preview' }),
      placeholder({ id: 'brand-02', title: 'Geometric Mark Exploration', subcategory: 'Logo Design', description: 'A temporary visual placeholder for a future logo project.', image: '/assets/placeholders/brand-logo.svg' }),
      placeholder({ id: 'brand-03', title: 'Stationery Direction', subcategory: 'Stationery', description: 'A temporary presentation image for stationery and brand applications.', image: '/assets/placeholders/brand-applications.svg' }),
    ],
  },
  {
    slug: 'social-media-design',
    title: 'Social Media Design',
    shortTitle: 'Social Media',
    description: 'Campaign graphics, grid systems, single posts, banners, carousels and stories.',
    subcategories: ['Grid Designs', 'Single Posts', 'Banners', 'Carousels', 'Stories'],
    cover: '/assets/placeholders/social-media.svg',
    artworks: [
      placeholder({ id: 'social-01', title: 'Campaign Grid — Preview 01', subcategory: 'Grid Designs', description: 'Temporary visual preview for a coordinated social media grid.', image: '/assets/placeholders/social-media.svg' }),
      placeholder({ id: 'social-02', title: 'Promotional Banner — Preview 02', subcategory: 'Banners', description: 'Temporary visual preview for a digital campaign banner.', image: '/assets/placeholders/social-media-02.svg' }),
      placeholder({ id: 'social-03', title: 'Carousel Story — Preview 03', subcategory: 'Carousels', description: 'Temporary visual preview for a multi-slide social campaign.', image: '/assets/placeholders/social-media-03.svg' }),
    ],
  },
  {
    slug: 'illustration',
    title: 'Illustration',
    shortTitle: 'Illustration',
    description: 'Illustrative artwork, icon studies and supporting visual assets.',
    subcategories: ['Digital Illustration', 'Vector Artwork', 'Icon Design'],
    cover: '/assets/placeholders/illustration.svg',
    artworks: [
      placeholder({ id: 'illus-01', title: 'Visual Character Study', subcategory: 'Digital Illustration', description: 'Temporary vector illustration preview for gallery layout testing.', image: '/assets/placeholders/illustration.svg' }),
      placeholder({ id: 'illus-02', title: 'Shape & Form Exploration', subcategory: 'Vector Artwork', description: 'Temporary abstract illustration preview.', image: '/assets/placeholders/illustration-02.svg' }),
      placeholder({ id: 'illus-03', title: 'Icon Collection Study', subcategory: 'Icon Design', description: 'Temporary placeholder for a future icon collection.', image: '/assets/placeholders/illustration-03.svg' }),
    ],
  },
  {
    slug: 'photo-manipulation',
    title: 'Photo Manipulation',
    shortTitle: 'Photo Manipulation',
    description: 'Compositing, retouching and creative image treatments.',
    subcategories: ['Photo Compositing', 'Retouching', 'Creative Manipulation'],
    cover: '/assets/placeholders/photo-manipulation.svg',
    artworks: [
      placeholder({ id: 'photo-01', title: 'Beyond the Frame', subcategory: 'Photo Compositing', description: 'Temporary visual concept for a future photo manipulation project.', image: '/assets/placeholders/photo-manipulation.svg' }),
      placeholder({ id: 'photo-02', title: 'Atmosphere Study', subcategory: 'Creative Manipulation', description: 'Temporary landscape composite for gallery layout testing.', image: '/assets/placeholders/photo-manipulation-02.svg' }),
      placeholder({ id: 'photo-03', title: 'Retouching Preview', subcategory: 'Retouching', description: 'Temporary placeholder for a retouching project.', image: '/assets/placeholders/photo-manipulation-03.svg' }),
    ],
  },
  {
    slug: 'ui-ux-projects',
    title: 'UI/UX Projects',
    shortTitle: 'UI/UX',
    description: 'Digital product interfaces, app screens and website concepts.',
    subcategories: ['App Screens', 'Website Design', 'User Flows'],
    cover: '/assets/placeholders/uiux.svg',
    artworks: [
      placeholder({ id: 'uiux-01', title: 'Digital Experience — Preview 01', subcategory: 'Website Design', description: 'Temporary AI-generated interface preview. Replace with a real case study.', image: '/assets/placeholders/uiux-ai-preview.webp', imageFit: 'contain' }),
      placeholder({ id: 'uiux-02', title: 'Product Dashboard — Preview 02', subcategory: 'App Screens', description: 'Temporary vector interface preview.', image: '/assets/placeholders/uiux-02.svg' }),
      placeholder({ id: 'uiux-03', title: 'User Flow — Preview 03', subcategory: 'User Flows', description: 'Temporary interface and flow placeholder.', image: '/assets/placeholders/uiux-03.svg' }),
    ],
  },
  {
    slug: 'print-editorial-design',
    title: 'Print / Editorial Design',
    shortTitle: 'Print & Editorial',
    description: 'Magazine layouts, brochures, posters, flyers and print communication.',
    subcategories: ['Magazines', 'Brochures', 'Posters', 'Flyers'],
    cover: '/assets/placeholders/print-editorial.svg',
    artworks: [
      placeholder({ id: 'print-01', title: 'Editorial Spread — Preview 01', subcategory: 'Magazines', description: 'Temporary editorial layout preview.', image: '/assets/placeholders/print-editorial.svg' }),
      placeholder({ id: 'print-02', title: 'Brochure Layout — Preview 02', subcategory: 'Brochures', description: 'Temporary brochure layout placeholder.', image: '/assets/placeholders/print-editorial-02.svg' }),
      placeholder({ id: 'print-03', title: 'Poster Composition — Preview 03', subcategory: 'Posters', description: 'Temporary poster composition preview.', image: '/assets/placeholders/print-editorial-03.svg' }),
    ],
  },
];

export const caseStudies = {
  'identity-concept-preview': {
    title: 'Identity System — Concept Preview',
    category: 'Branding & Logo Design',
    image: '/assets/placeholders/branding-ai-preview.webp',
    notice: 'Temporary AI-generated layout preview. This is not a completed client project or a claim of commissioned work.',
    brief: 'This sample page demonstrates how a selected branding project can be presented once real project details are added.',
    role: 'To be updated with your verified contribution.',
    process: ['Brief and objective', 'Research and visual direction', 'Logo and identity exploration', 'Final applications and mockups'],
    applications: ['Logo system', 'Typography and colour system', 'Stationery and brand collateral'],
  },
} as const;
