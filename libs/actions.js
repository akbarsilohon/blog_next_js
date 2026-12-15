'use server';

import {
    getPostsByPage,
    getPostsByCategory
} from '@/libs/Posts';

export async function loadMorePostsAction(pageNumber, category = null) {
    const limit = 10;
    const offset = pageNumber * limit;

    const posts = category
        ? getPostsByCategory(category, limit + 1, offset)
        : getPostsByPage(limit + 1, offset);

    return {
        posts: posts.slice(0, limit),
        hasMore: posts.length > limit
    };
}