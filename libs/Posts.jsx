import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';

import { getContentIndex } from './Content';

const contentsDirectory = path.join(process.cwd(), 'contents');

const renderer = new marked.Renderer();

renderer.image = function ({ href, title, text }) {
    return `
        <img
            src="${href}"
            alt="${text || ''}"
            title="${title || ''}"
            loading="lazy"
            class="postImage"
        />
    `;
};

marked.use({ renderer });

function urlize(str) {
    if (!str) return '';

    return String(str)
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s\_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function getAllPosts() {
    const index = getContentIndex();

    return index.posts || [];
}

function sortPostsByDate(posts) {
    return [...posts].sort((a, b) => {
        return new Date(b.date).getTime() -
               new Date(a.date).getTime();
    });
}

export function checkPostsExists() {
    return getAllPosts().length > 0;
}

export function getPosts() {
    return sortPostsByDate(getAllPosts());
}

export function getPostsLimit(limitCount = 10) {
    const posts = getPosts();

    return posts.slice(0, Math.max(0, limitCount));
}

export function getPostsByCategory(categorySlug, limit = 3, offset = 0) {
    const allPosts = getPosts();

    const filtered = allPosts.filter((post) => {
        if (!post.category) return false;

        const postCatSlug = urlize(post.category);

        return postCatSlug === categorySlug.toLowerCase();
    });

    return filtered.slice(offset, offset + limit);
}

export function getPostBySlug(slug) {
    const posts = getAllPosts();
    const post = posts.find((item) => item.slug === slug);

    if (!post) return null;

    const filePath = path.join(contentsDirectory, post.filePath);

    if (!fs.existsSync(filePath)) {
        return null;
    }

    const fileContent = fs.readFileSync(filePath, 'utf8');
    const { content } = matter(fileContent);

    return {
        ...post,
        rawContent: content,
    };
}

export function getPostsByPage(limitCount = 10, offset = 0) {
    const posts = getPosts();

    return posts.slice(offset, offset + limitCount);
}

export function getRelatedPostsByCategory(
    category,
    limit = 3,
    skippedSlug = null
) {
    if (!category) return [];

    const allPosts = getPosts();

    const filteredPosts = allPosts.filter((post) => {
        const matchCategory = post.category &&
            post.category.toLowerCase().trim() === category.toLowerCase().trim();

        const isNotCurrentPost = skippedSlug
            ? post.slug !== skippedSlug
            : true;

        return matchCategory && isNotCurrentPost;
    });

    return filteredPosts.slice(0, limit);
}