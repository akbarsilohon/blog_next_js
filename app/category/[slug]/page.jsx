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