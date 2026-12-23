import { KonfigurasiSitus } from '@/libs/Option';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import {BlogPostClient, BlogPostClientSkeleton} from '@/components/BlogPostsClient';
import {getPostsByCategory} from '@/libs/Posts';
import '@/style/home.css';

export default function CategoryPage({ params }){
    return (
        <Suspense fallback={<BlogPostClientSkeleton jumlah={10}/>}>
            <CategoryMainPage params={params} />
        </Suspense>
    );
}

async function CategoryMainPage({ params }) {
    const resolvedParams = await params;
    const slug = decodeURIComponent(resolvedParams.slug);
    const initialPosts = getPostsByCategory(slug, 10, 0);
    if (!initialPosts || initialPosts.length === 0) {
        notFound();
    }

    return (
        <BlogPostClient initialPosts={initialPosts} category={slug} />
    );
}


export async function generateMetadata({ params }){
    const resolvedParams = await params;
    const slug = decodeURIComponent(resolvedParams.slug);
    const config = KonfigurasiSitus();
    const categoryPosts = getPostsByCategory(slug, 1, 0);

    if (categoryPosts.length === 0){
        return {
            title: `404 - Kategori Tidak Ditemukan ${config.separator} ${config.namaSitus}`,
            description: `Kategori yang kamu cari tidak ditemukan di ${config.namaSitus}.`,
            robots: {
                index: false,
                follow: false,
            }
        }
    }

    const formattedCategory = slug
        ? slug.charAt(0).toUpperCase() + slug.slice(1)
        : 'Kategori';

    const categoryName = formattedCategory
        .replace(/-/g, ' ')
        .replace(/\b\w/g, l => l.toUpperCase());

    const description = `Artikel tutorial ${categoryName} bahasa Indonesia dengan bahasa dan penjelasan yang mudah dipahami - by ${config.namaSitus}`;

    return {
        title: `${categoryName} ${config.separator} ${config.namaSitus}`,
        description,
        alternates: {
            canonical: `${config.baseUrl}/category/${slug}`,
        },
        openGraph: {
            title: `${categoryName} ${config.separator} ${config.namaSitus}`,
            description,
            images: [`${config.baseUrl}/seo/${slug}.jpg`],
        },
    }
}