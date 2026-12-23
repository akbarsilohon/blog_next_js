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


export async function generateMetadata({ params }){
    const { slug } = await params;
    const post = getPostBySlug(slug);
    const config = KonfigurasiSitus();

    if (post) {
        const ogImage = post.thumbnail || config.ogImage || '';

        return {
            title: `${post.title} ${config.separator} ${config.namaSitus}`,
            description: post.description,
            alternates: {
                canonical: `${config.baseUrl}/${post.slug}`,
            },
            openGraph: {
                title: `${post.title} ${config.separator} ${config.namaSitus}`,
                description: post.description,
                url: `${config.baseUrl}/${post.slug}`,
                type: 'article',
                publishedTime: post.date,
                modifiedTime: post.updatedAt || post.date,
                images: ogImage ? [ogImage] : [],
            },
        }
    }

    const page = getPageBySlug(slug);
    if (page) {
        const ogImage = config.ogImage || '';
        
        return {
            title: `${page.title} ${config.separator} ${config.namaSitus}`,
            description: page.description,
            alternates: {
                canonical: `${config.baseUrl}/${page.slug}`,
            },
            openGraph: {
                title: `${page.title} ${config.separator} ${config.namaSitus}`,
                description: page.description,
                url: `${config.baseUrl}/${page.slug}`,
                type: 'website',
                images: ogImage ? [ogImage] : [],
            },
        }
    }

    return {
        title: 'Halaman Tidak Ditemukan',
        description: 'Konten yang kamu cari tidak ditemukan.',
        robots: {
            index: false,
            follow: false,
        },
    };
}