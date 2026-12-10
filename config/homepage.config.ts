/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["ereader","review","comparison"],
    guides: ["reading","guide","ebook"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Read More, Spend Less',
    heroFallbackDescription: 'E-reader reviews, reading guides and ebook deals.',
    heroCtaText: 'Read More',

    featuredEyebrow: 'Chapter One',
    featuredTitle: 'Featured Reads',

    destinationsEyebrow: 'Compared',
    destinationsTitle: 'E-Reader Reviews',
    destinationsSubtitle: 'Kindle, Kobo and e-ink, side by side',

    guidesEyebrow: 'Read',
    guidesTitle: 'Reading Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Reading Posts',

    emptyStateTitle: 'Turning The Page',
    emptyStateDescription: 'New reading guides are at the press.',

    newsletterTitle: 'The Weekly Chapter',
    newsletterDescription: 'Reading tips and ebook deals, weekly',
  },
};
