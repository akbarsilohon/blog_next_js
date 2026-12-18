'use client';

import { useState } from "react";
import Link from "next/link";
import { urlize, myCustomDate, myCustomExcerpt } from '@/components/Herpers';
import Image from "next/image";
import { loadMorePostsAction } from "@/libs/actions";

export function BlogPostClient({ initialPosts = [], category = null }){
    const [posts, setPosts] = useState(
        Array.isArray(initialPosts) ? initialPosts : []
    );

    const [page, setPage] = useState(0);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const handleLoadMore = async () => {
        if (loading || !hasMore) return;

        setLoading(true);

        try {
            const nextPage = page + 1;

            const result = await loadMorePostsAction(
                nextPage,
                category
            );

            const newPosts = result.posts;

            if (newPosts.length > 0) {
                setPosts(prev => [...prev, ...newPosts]);
                setPage(nextPage);
            }

            setHasMore(result.hasMore);

        } catch (error) {
            console.error("Gagal memuat pos tambahan:", error);
        } finally {
            setLoading(false);
        }
    };

    const formattedCategory = category
        ? category.replace(/-/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase())
        : 'Blog Posts';

    return (
        <section className="blog_section">
            <div className="section_header">
                <span className="section_title">{ formattedCategory }</span>
            </div>

            <div className="section_loop">
                { posts.map(( post) => (
                    <article key={post.title} className="article_card" aria-label={post.title}>
                        <Link href={`/${post.slug}`} className="card_cover" aria-label={`baca ${post.title}`}>
                            <Image
                                src={post.thumbnail}
                                alt={post.title}
                                className="card_image"
                                width={400}
                                height={400}
                                loading="lazy"
                            />
                        </Link>
                        <div className="card_body">
                            <div className="post_list_metas">
                                <Link href={`/category/${urlize(post.category)}`} aria-label={`lihat kategori ${post.category}`} className="post_list_meta_cat">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px">
                                        <path d="M4,20q-0.82,0-1.41-0.59T2,18V6Q2,5.18 2.59,4.59T4,4h6l2,2h8q0.83,0 1.41,0.59Q22,7.18 22,8V18q0,0.82-0.59,1.41T20,20H4Zm0-2H20V8H11.18l-2-2H4V18Zm0,0V6V8V18Z"/>
                                    </svg>
                                    {post.category}
                                </Link>
                                <span className="post_list_meta_sparator">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px">
                                        <path d="M12.6,12L8,7.4L9.4,6l6,6l-6,6L8,16.6L12.6,12Z"/>
                                    </svg>
                                </span>
                                <time dateTime={post.date} className="post_list_meta_date">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px">
                                        <path d="M5,22q-0.83,0-1.41-0.59T3,20V6Q3,5.18 3.59,4.59T5,4H6V2H8V4h8V2h2V4h1q0.83,0 1.41,0.59Q21,5.18 21,6V20q0,0.82-0.59,1.41T19,22H5Zm0-2H19V10H5V20ZM5,8H19V6H5V8ZM5,8V6V8Zm7,6q-0.42,0-0.71-0.29Q11,13.43 11,13t0.29-0.71T12,12t0.71,0.29T13,13t-0.29,0.71T12,14ZM7.29,13.71Q7,13.43 7,13t0.29-0.71T8,12t0.71,0.29T9,13T8.71,13.71T8,14q-0.42,0-0.71-0.29ZM16,14q-0.42,0-0.71-0.29Q15,13.43 15,13t0.29-0.71T16,12q0.43,0 0.71,0.29T17,13t-0.29,0.71T16,14Zm-4,4q-0.42,0-0.71-0.29Q11,17.43 11,17t0.29-0.71T12,16t0.71,0.29T13,17t-0.29,0.71T12,18ZM7.29,17.71Q7,17.43 7,17t0.29-0.71T8,16t0.71,0.29T9,17T8.71,17.71T8,18q-0.42,0-0.71-0.29ZM16,18q-0.42,0-0.71-0.29Q15,17.43 15,17t0.29-0.71T16,16q0.43,0 0.71,0.29T17,17t-0.29,0.71T16,18Z"/>
                                    </svg>
                                    {myCustomDate(post.date)}
                                </time>
                            </div>
                            <Link href={`/${post.slug}`} className="card_title" aria-label={`buka artikel ${post.title}`}>
                                <h2>{post.title}</h2>
                            </Link>
                            <p className="post_list_excerpt">
                                {myCustomExcerpt(post.description, 20)}
                            </p>
                        </div>
                    </article>
                ))}
            </div>

            { hasMore && (
                <span className="section_goto" onClick={handleLoadMore} aria-busy={loading}>
                    {loading ? 'Memuat..' : 'Muat Lainnya'}
                </span>
            )}
        </section>
    );
}

export function BlogPostClientSkeleton({jumlah = 10}){
    return (
        <section className="blog_section" aria-label="Memuat artikel">
            <div className="section_header">
                <span className="section_title">Blog Posts</span>
            </div>

            <div className="section_loop" aria-hidden="true">
                {Array.from({length: jumlah}).map((_, index) => (
                    <article className="article_card skeleton_card" key={index}>
                        <div className="skeleton_cover skeleton_shimmer"></div>

                        <div className="card_body">
                            <div className="skeleton_meta">
                                <span className="skeleton_line skeleton_category skeleton_shimmer"></span>
                                <span className="skeleton_line skeleton_date skeleton_shimmer"></span>
                            </div>

                            <div className="skeleton_line skeleton_title skeleton_shimmer"></div>
                            <div className="skeleton_line skeleton_title skeleton_title_short skeleton_shimmer"></div>

                            <div className="skeleton_line skeleton_excerpt skeleton_shimmer"></div>
                            <div className="skeleton_line skeleton_excerpt skeleton_shimmer"></div>
                            <div className="skeleton_line skeleton_excerpt skeleton_excerpt_short skeleton_shimmer"></div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}