import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { SingularPage, SingularPageSkeleton, SidebarNewPosts, SidebarNewPostsSkeleton } from '@/components/Singular';
import { getPostBySlug, getRelatedPostsByCategory, getPostsLimit } from '@/libs/Posts';
import { getPageBySlug } from '@/libs/Pages';

import {KonfigurasiSitus} from '@/libs/Option';
import '@/style/singular.css';

export default function SingleContent({ params }){
    const recentPosts = getPostsLimit(5);
    return (
        <div className="singular_use_sidebar">
            <div className="main_singular">
                <Suspense fallback={<SingularPageSkeleton />}>
                    <RenderPageByTypeContent params={params} />
                </Suspense>
            </div>
            <div className="singular_sidebar">
                <Suspense fallback={<SidebarNewPostsSkeleton jumlah={5} />}>
                    <SidebarNewPosts recentPosts={recentPosts}/>
                </Suspense>
            </div>
        </div>
    );
}

async function RenderPageByTypeContent({ params }){
    const { slug } = await params;
    const config = KonfigurasiSitus();
    const post = getPostBySlug(slug);

    if (post) {
        const relatedPosts = getRelatedPostsByCategory( post.category, 6, post.slug);
        return (
            <SingularPage
                config={config}
                post={post}
                related={relatedPosts}
            />
        );
    }

    const page = getPageBySlug(slug);
    if (page) {
        return (
            <SingularPage
                config={config}
                post={page}
            />
        );
    }

    notFound();
}