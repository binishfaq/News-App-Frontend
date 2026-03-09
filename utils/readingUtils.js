export const calculateReadingTime = (text) => {
    if (!text) return '1 min read';

    const words = text.split(/\s+/).length;
    const readingTime = Math.ceil(words / 200); // Average reading speed: 200 words per minute
    return `${readingTime} min read`;
};

export const formatReadingTime = (seconds) => {
    if (seconds < 60) {
        return `${seconds} sec`;
    } else if (seconds < 3600) {
        const minutes = Math.floor(seconds / 60);
        return `${minutes} min`;
    } else {
        const hours = (seconds / 3600).toFixed(1);
        return `${hours} hour${hours > 1 ? 's' : ''}`;
    }
};

export const getReadingStats = (articles) => {
    const stats = {
        totalArticles: articles.length,
        totalReadingTime: 0,
        averageReadingTime: 0,
        byCategory: {},
        byDay: {},
        readingStreak: 0
    };

    articles.forEach(article => {
        const words = article.content ? article.content.split(/\s+/).length : 0;
        const readingTime = Math.ceil(words / 200);

        stats.totalReadingTime += readingTime;

        // Category stats
        if (article.category) {
            stats.byCategory[article.category] = (stats.byCategory[article.category] || 0) + readingTime;
        }
    });

    stats.averageReadingTime = articles.length > 0 ?
        Math.ceil(stats.totalReadingTime / articles.length) :
        0;

    return stats;
};