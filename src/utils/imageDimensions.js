const IMAGE_DIMENSIONS = {
    '/about_beach.webp': { width: 1200, height: 1600 },
    '/about_secondary.webp': { width: 2890, height: 4096 },
    '/about_third.avif': { width: 1200, height: 1600 },
    '/careplus-booking.webp': { width: 787, height: 490 },
    '/careplus-directory.webp': { width: 787, height: 490 },
    '/careplus-final-ui.webp': { width: 998, height: 594 },
    '/careplus-homepage.webp': { width: 787, height: 490 },
    '/careplus-low-fidelity-wireframe.webp': { width: 1154, height: 458 },
    '/careplus-responsive.webp': { width: 1210, height: 837 },
    '/flowpay-budget-management.webp': { width: 1094, height: 730 },
    '/flowpay-dashboard-ui.webp': { width: 949, height: 915 },
    '/flowpay-final-ui.webp': { width: 695, height: 501 },
    '/flowpay-low-fidelity-wireframe.webp': { width: 1222, height: 458 },
    '/flowpay-themes.webp': { width: 1200, height: 617 },
    '/flowpay-transaction-management.webp': { width: 1030, height: 732 },
    '/synapse-ai-conversational-search.webp': { width: 282, height: 611 },
    '/synapse-ai-music-discovery.webp': { width: 282, height: 611 },
    '/synapse-ai-playlist-generation.webp': { width: 282, height: 611 },
    '/synapse-ai-smart-recommendations.webp': { width: 282, height: 611 },
    '/synapse-collaborative-1.webp': { width: 216, height: 467 },
    '/synapse-collaborative-2.webp': { width: 216, height: 467 },
    '/synapse-collaborative-3.webp': { width: 216, height: 467 },
    '/synapse-collaborative-4.webp': { width: 216, height: 467 },
    '/synapse-collaborative-listening.webp': { width: 955, height: 467 },
    '/synapse-final-ui.webp': { width: 1203, height: 794 },
    '/synapse-home-screens-1.webp': { width: 202, height: 436 },
    '/synapse-home-screens-2.webp': { width: 201, height: 436 },
    '/synapse-home-screens-3.webp': { width: 201, height: 436 },
    '/synapse-home-screens.webp': { width: 681, height: 436 },
    '/synapse-low-fidelity-wireframe.avif': { width: 1280, height: 832 },
    '/synapse-onboarding-screens.avif': { width: 794, height: 405 },
    '/synapse-splash.webp': { width: 349, height: 756 },
    '/youtube-final-ui-mock.avif': { width: 588, height: 331 },
    '/youtube-low-fidelity-wireframe.webp': { width: 1222, height: 832 },
    '/yt_design_comments_redesign.webp': { width: 790, height: 444 },
    '/yt_design_search.webp': { width: 1200, height: 916 },
    '/yt_dm_mockup_1.webp': { width: 402, height: 516 },
    '/yt_dm_mockup_2.webp': { width: 448, height: 516 },
    '/yt_existing_comments.webp': { width: 588, height: 331 },
    '/yt_existing_home.webp': { width: 591, height: 333 },
    '/yt_test1_a.webp': { width: 590, height: 410 },
    '/yt_test1_b.webp': { width: 590, height: 410 },
    '/yt_test2_a.avif': { width: 590, height: 333 },
    '/yt_test2_b.webp': { width: 588, height: 331 }
};

export function getImageDimensions(src) {
    if (!src) return { width: 800, height: 600 };
    const cleanSrc = src.startsWith('/') ? src : '/' + src;
    const match = IMAGE_DIMENSIONS[cleanSrc];
    return match || { width: 800, height: 600 };
}
