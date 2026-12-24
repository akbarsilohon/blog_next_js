import { KonfigurasiSitus } from '@/libs/Option';
import { getPostsLimit, getPosts, getPostsByCategory } from '@/libs/Posts';
import { urlize } from '@/components/Herpers';
import { getPages } from '@/libs/Pages';

export default function sitemap() {
    const config = KonfigurasiSitus();
    const baseUrl = config.baseUrl.replace(/\/+$/, '');

    const onePost = getPostsLimit(1);
    const homeLastMod = onePost[0]?.updatedAt || onePost[0]?.date || new Date();
    const homeImage = config.ogImage ? [`${baseUrl}${config.ogImage}`] : [];

    const homeUrl = [{
        url: baseUrl,
        lastModified: homeLastMod,
        changeFrequency: 'daily',
        priority: 1.0,
        images: homeImage,
    }];

    const posts = getPosts();
    const postsUrl = [...posts]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .map(post => ({
            url: `${baseUrl}/${post.slug}`,
            lastModified: post.updatedAt || post.date || new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: post.thumbnail
                ? [`${baseUrl}${post.thumbnail}`]
                : homeImage,
    }));

    const categories = [
        ...new Set(
            posts
                .filter(post => post.category)
                .map(post => urlize(post.category))
        ),
    ];

    const categoryUrls = categories.map(category => {
        const latestPostInCategory = getPostsByCategory(category, 1);
        const categoryLastMod =
            latestPostInCategory[0]?.date ||
            new Date();

        return {
            url: `${baseUrl}/category/${category}`,
            lastModified: categoryLastMod,
            changeFrequency: 'weekly',
            priority: 0.6,
        };
    });

    const pages = getPages();
    const pagesUrl = [...pages]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .map(page => ({
            url: `${baseUrl}/${page.slug}`,
            lastModified: page.updatedAt || page.date || new Date(),
            changeFrequency: 'monthly',
            priority: 0.5,
    }));

    return [
        ...homeUrl,
        ...postsUrl,
        ...categoryUrls,
        ...pagesUrl,
    ];
}