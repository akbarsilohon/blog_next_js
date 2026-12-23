import { Suspense } from 'react';
import { KonfigurasiSitus } from '@/libs/Option';
import { BlogPostClient, BlogPostClientSkeleton } from '@/components/BlogPostsClient';
import { getPostsByPage } from '@/libs/Posts';
import '@/style/home.css';

const config = KonfigurasiSitus();

export default function BlogPage(){
    const initialPosts = getPostsByPage(10, 0);
    return (
        <Suspense fallback={<BlogPostClientSkeleton jumlah={10} />}>
            <BlogPostClient initialPosts={initialPosts} />
        </Suspense>
    );
}

export const metadata = {
    title: `Daftar Artikel Blog ${config.separator} ${config.namaSitus}`,
    description: config.homeDeskripsi,
    alternates: {
        canonical: `${config.baseUrl}/blog`,
    },
    keywords: [
        "tutorial koding",
        "koding pemula",
        "artikel koding",
        "koding indonesia",
    ],
    openGraph: {
        title: `Daftar Artikel Blog ${config.separator} ${config.namaSitus}`,
        description: config.homeDeskripsi,
        images: [`${config.baseUrl}${config.ogImage}`],
    }
}