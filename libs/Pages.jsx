import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { getContentIndex } from './Content';

const contentsDirectory = path.join(process.cwd(), 'contents');

function getAllPages() {
    const index = getContentIndex();

    return index.pages || [];
}

function sortPagesByDate(pages) {
    return [...pages].sort((a, b) => {
        return new Date(b.date).getTime() -
               new Date(a.date).getTime();
    });
}

export function checkPagesExists() {
    return getAllPages().length > 0;
}

export function getPages() {
    return sortPagesByDate(getAllPages());
}

export function getPagesLimit(limitCount = 10) {
    const pages = getPages();

    return pages.slice(0, Math.max(0, limitCount));
}

export function getPageBySlug(slug) {
    const pages = getAllPages();
    const page = pages.find((item) => item.slug === slug);

    if (!page) return null;

    const filePath = path.join(contentsDirectory, page.filePath);

    if (!fs.existsSync(filePath)) {
        return null;
    }

    const fileContent = fs.readFileSync(filePath, 'utf8');
    const { content } = matter(fileContent);

    return {
        ...page,
        rawContent: content,
    };
}