import { createClient } from '@sanity/client';

// Placeholder project id. While this value is unchanged every room falls back to
// its hardcoded data instead of fetching a CMS. Replace with a real Sanity
// project id to switch the site over to CMS-driven content.
export const SANITY_PROJECT_ID = 'not-configured';
import { createImageUrlBuilder } from '@sanity/image-url';

export const sanityClient = createClient({
    projectId: SANITY_PROJECT_ID, // Set this once a Sanity project exists; until then the hardcoded fallbacks are used
    dataset: 'production',
    useCdn: true, // `false` dla środowiska dev, `true` dla produkcji żeby było szybciej
    apiVersion: '2024-03-01', // aktualna data API
});

const builder = createImageUrlBuilder(sanityClient);

// Funkcja pomocnicza do generowania adresów URL obrazków z Sanity
export const urlFor = (source) => builder.image(source);

// Funkcja pomocnicza do zamiany domeny Sanity na proxy w Cloudflare
export const getProxyUrl = (imageBuilder) => {
    if (!imageBuilder) return null;
    const url = imageBuilder.url();
    if (url && typeof window !== 'undefined') {
        return url.replace('https://cdn.sanity.io', '/sanity-cdn');
    }
    return url;
};
