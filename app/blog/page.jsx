import { Suspense } from 'react';
import { BlogPostClient, BlogPostClientSkeleton } from '@/components/BlogPostsClient';
import { getPostsByPage } from '@/libs/Posts';
import '@/style/home.css';

export default function BlogPage(){
    const initialPosts = getPostsByPage(10, 0);
    return (
        <Suspense fallback={<BlogPostClientSkeleton jumlah={10} />}>
            <BlogPostClient initialPosts={initialPosts} />
        </Suspense>
    );
}