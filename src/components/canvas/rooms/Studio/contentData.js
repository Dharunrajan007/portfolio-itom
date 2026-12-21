/**
 * Studio Content Data — Achievements Wall
 *
 * Each item is rendered on one monitor in the Studio tower: internships,
 * education, freelance engagements and challenges.
 *
 * Categories here play the role the social platforms played in the template:
 * they pick the device shape and the accent colour of the monitor.
 */

export const PLATFORM_CONFIG = {
    internship: {
        color: '#2F80ED',
        accentColor: '#1B5FC1',
        icon: '💼',
        label: 'Internship',
        shape: 'monitor',
    },
    freelance: {
        color: '#E2793B',
        accentColor: '#B85B24',
        icon: '🧾',
        label: 'Freelance',
        shape: 'monitor',
    },
    education: {
        color: '#27AE60',
        accentColor: '#1B8049',
        icon: '🎓',
        label: 'Education',
        shape: 'monitor',
    },
    challenge: {
        color: '#7B61FF',
        accentColor: '#5A43D6',
        icon: '🏅',
        label: 'Challenge',
        shape: 'monitor',
    },
};

const RAW_CONTENT_DATA = [
    // ============ Internships ============
    {
        id: 'int-powermove',
        platform: 'internship',
        title: 'Data Analyst & Web Development Intern — Power Move Solution',
        description: 'Analyzed business and operational datasets to surface trends and actionable insights, cleaned and interpreted structured data with Excel and SQL, and prepared KPI reports and dashboards. Also worked across frontend development, backend and API integration, debugging and testing.',
        frontTexture: '/textures/studio/monitorfront_powermove.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_powermove_painted.webp',
        thumbnail: null,
        url: 'https://www.linkedin.com/in/dharun-rajan-m-960532331',
        date: '2026-01-31',
        location: 'Bengaluru',
        period: 'Dec 2025 – Jan 2026',
    },
    {
        id: 'int-kwontum',
        platform: 'internship',
        title: 'Application Developer Intern — Kwontum',
        description: 'Built responsive website features for the Kwontum EV mobility platform: booking workflows, driver onboarding interfaces, fleet-related screens and map/location functionality, with responsive layouts tested across desktop and mobile.',
        frontTexture: '/textures/studio/monitorfront_kwontum.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_kwontum_painted.webp',
        thumbnail: null,
        url: 'https://www.linkedin.com/in/dharun-rajan-m-960532331',
        date: '2025-07-31',
        location: 'Bengaluru',
        period: 'Jun 2025 – Jul 2025',
    },
    {
        id: 'int-greendrive',
        platform: 'internship',
        title: 'Data Analyst Intern — Green Drive Mobility',
        description: 'Analyzed EV ride and driver-performance data across trips, earnings, utilization, ratings and cancellations. Identified demand patterns and high/low performing zones, and built Excel dashboards communicating operational KPIs and fleet utilization.',
        frontTexture: '/textures/studio/monitorfront_greendrive.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_greendrive_painted.webp',
        thumbnail: null,
        url: 'https://www.linkedin.com/in/dharun-rajan-m-960532331',
        date: '2025-07-30',
        location: 'Bengaluru',
        period: 'Jun 2025 – Jul 2025',
    },

    // ============ Freelance ============
    {
        id: 'free-cargo-brand',
        platform: 'freelance',
        title: 'Brand & Website Development — Cargo & Trade Solutions',
        description: 'Designed and built the business website for a global sourcing, procurement and logistics company: responsive UI/UX, site content and brand messaging for a B2B audience, plus performance, accessibility, SEO, WhatsApp contact and a Book a Call lead-generation flow.',
        frontTexture: '/textures/studio/monitorfront_cargobrand.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_cargobrand_painted.webp',
        thumbnail: null,
        url: 'https://cargotradesolutions.com',
        date: '2026-03-01',
    },
    {
        id: 'free-cargo-social',
        platform: 'freelance',
        title: 'Social Media Marketing — Cargo & Trade Solutions',
        description: 'Planned LinkedIn, Instagram and Facebook content for B2B sourcing, procurement and international trade, targeting Asia, China, India, West Asia/Middle East, Africa and East Africa. Produced reels, carousels, infographics and region-focused campaign concepts.',
        frontTexture: '/textures/studio/monitorfront_cargosocial.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_cargosocial_painted.webp',
        thumbnail: null,
        url: 'https://www.linkedin.com/in/dharun-rajan-m-960532331',
        date: '2026-02-01',
    },

    // ============ Education ============
    {
        id: 'edu-btech',
        platform: 'education',
        title: 'B.Tech — Artificial Intelligence & Data Science',
        description: 'Mahendra Institutions. Expected 2028, current GPA 8.49. Coursework across machine learning, data analysis, statistics and software engineering, applied through internships and personal projects.',
        frontTexture: '/textures/studio/monitorfront_btech.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_btech_painted.webp',
        thumbnail: null,
        url: 'https://www.linkedin.com/in/dharun-rajan-m-960532331',
        date: '2028-05-01',
    },
    {
        id: 'edu-hsc',
        platform: 'education',
        title: 'Higher Secondary (12th)',
        description: 'Thaai Matric Higher Secondary School.',
        frontTexture: '/textures/studio/monitorfront_hsc.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_hsc_painted.webp',
        thumbnail: null,
        url: 'https://www.linkedin.com/in/dharun-rajan-m-960532331',
        date: '2024-05-01',
    },

    // ============ Challenges ============
    {
        id: 'ch-hackerrank-python',
        platform: 'challenge',
        title: '25 Days of Python — HackerRank',
        description: 'A 25-day Python problem-solving challenge on HackerRank, with every solution committed to GitHub as I worked through it.',
        frontTexture: '/textures/studio/monitorfront_hackerrank.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_hackerrank_painted.webp',
        thumbnail: null,
        url: 'https://github.com/Dharunrajan007/25-days-Python-challenge-Hacker-rank-',
        date: '2025-09-02',
    },
];

const FALLBACK_TEXTURE = '/textures/studio/monitorfront_powermove.webp';
const FALLBACK_PAINTED_TEXTURE = '/textures/studio/monitorfront_powermove_painted.webp';

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => ({
    ...item,
    frontTexture: item.frontTexture || FALLBACK_TEXTURE,
    paintedFrontTexture: item.paintedFrontTexture || FALLBACK_PAINTED_TEXTURE,
}));

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
