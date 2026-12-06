import fs from 'fs';
import path from 'path';

const indexPath = path.join(
    process.cwd(),
    'content-index',
    'content-index.json'
);

export function getContentIndex() {
    if (!fs.existsSync(indexPath)) {
        return {
            posts: [],
            pages: [],
        };
    }

    try {
        const fileContent = fs.readFileSync(indexPath, 'utf8');

        return JSON.parse(fileContent);
    } catch (error) {
        console.error('Gagal membaca content index:', error);

        return {
            posts: [],
            pages: [],
        };
    }
}

export function getContents(type) {
    const index = getContentIndex();

    if (type === 'post') {
        return index.posts || [];
    }

    if (type === 'page') {
        return index.pages || [];
    }

    return [];
}

export function getContentBySlug(slug, type = null) {
    const index = getContentIndex();

    const contents = type
        ? getContents(type)
        : [...(index.posts || []), ...(index.pages || [])];

    return contents.find((item) => item.slug === slug) || null;
}