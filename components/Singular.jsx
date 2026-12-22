import Link from "next/link";
import {urlize, myCustomDate} from '@/components/Herpers';
import Image from "next/image";
import PostModernContent from '@/components/TheContent';
import SharePost from '@/components/SharePost';

export function SingularPage({config, post, related = null }){
    return (
        <>
            <article id={`content-${post.slug}`} className="content_main">
                <div className="breadcrumbs">
                    <Link href="/" className="breadc_link" aria-label="go to home">
                        <svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 512 512">
                            <path d="M240 6.1c9.1-8.2 22.9-8.2 32 0l232 208c9.9 8.8 10.7 24 1.8 33.9s-24 10.7-33.9 1.8l-8-7.2 0 205.3c0 35.3-28.7 64-64 64l-288 0c-35.3 0-64-28.7-64-64l0-205.3-8 7.2c-9.9 8.8-25 8-33.9-1.8s-8-25 1.8-33.9L240 6.1zm16 50.1L96 199.7 96 448c0 8.8 7.2 16 16 16l48 0 0-104c0-39.8 32.2-72 72-72l48 0c39.8 0 72 32.2 72 72l0 104 48 0c8.8 0 16-7.2 16-16l0-248.3-160-143.4zM208 464l96 0 0-104c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24l0 104z"/>
                        </svg> Home
                    </Link>
                    <span className="breadc_sparator">
                        <svg xmlns="http://www.w3.org/2000/svg" height="14" width="7" viewBox="0 0 256 512">
                            <path d="M247.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L179.2 256 41.9 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160z"/>
                        </svg>
                    </span>
                    { post.type == 'post' ? (
                        <>
                            <Link href="/blog" className="breadc_link" aria-label="lihat blog">
                                Blog
                            </Link>
                            <span className="breadc_sparator">
                                <svg xmlns="http://www.w3.org/2000/svg" height="14" width="7" viewBox="0 0 256 512">
                                    <path d="M247.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L179.2 256 41.9 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160z"/>
                                </svg>
                            </span>
                            <Link href={`/category/${urlize(post.category)}`} className="breadc_link" aria-label={`Lihat kategori ${post.category}`}>
                                {post.category}
                            </Link>
                        </>
                    ) : (
                        <span className="breadc_text">
                            {post.title}
                        </span>
                    )}
                </div>

                <div className="singular_header">
                    <h2 className="singular_title">{post.title}</h2>
                    { post.type == 'post' && (
                        <div className="singular_avatar_box">
                            <Image src={config.avatar} alt={config.author} className="singular_avatar" width={100} height={100} loading="eager"/>
                            <div className="singular_avatar_body">
                                <Link href="/" className="avatar_link">
                                    <svg xmlns="http://www.w3.org/2000/svg" height="16px" width="16px" viewBox="0 0 448 512">
                                        <path d="M144 128a80 80 0 1 1 160 0 80 80 0 1 1 -160 0zm208 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0zM48 480c0-70.7 57.3-128 128-128l96 0c70.7 0 128 57.3 128 128l0 8c0 13.3 10.7 24 24 24s24-10.7 24-24l0-8c0-97.2-78.8-176-176-176l-96 0C78.8 304 0 382.8 0 480l0 8c0 13.3 10.7 24 24 24s24-10.7 24-24l0-8z"/>
                                    </svg>
                                    {config.author}
                                </Link>
                                <time dateTime={post.date} className="avatar_date">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" height="16px" width="16px">
                                        <path d="M4.5,18q-0.62,0-1.06-0.45T3,16.5V5.5Q3,4.9 3.44,4.45T4.5,4H6V2H7.5V4h5V2H14V4h1.5q0.62,0 1.06,0.45T17,5.5v11q0,0.6-0.44,1.05T15.5,18H4.5Zm0-1.5h11V9H4.5v7.5Zm0-9h11v-2H4.5v2Zm0,0v-2v2ZM10,12q-0.32,0-0.54-0.21T9.25,11.25t0.21-0.54T10,10.5t0.54,0.21t0.22,0.53t-0.21,0.54T10,12ZM6.22,11.79Q6,11.57 6,11.25t0.21-0.54T6.75,10.5t0.54,0.21T7.5,11.25T7.29,11.78T6.75,12T6.22,11.79ZM13.25,12q-0.32,0-0.54-0.21T12.5,11.25t0.21-0.54t0.53-0.22t0.54,0.21T14,11.25t-0.21,0.54T13.25,12ZM10,15q-0.32,0-0.54-0.21T9.25,14.25t0.21-0.54T10,13.5t0.54,0.21t0.22,0.53t-0.21,0.54T10,15ZM6.22,14.79Q6,14.57 6,14.25t0.21-0.54T6.75,13.5t0.54,0.21T7.5,14.25T7.29,14.78T6.75,15T6.22,14.79ZM13.25,15q-0.32,0-0.54-0.21T12.5,14.25t0.21-0.54t0.53-0.22t0.54,0.21T14,14.25t-0.21,0.54T13.25,15Z"/>
                                    </svg> {myCustomDate(post.date)}
                                </time>
                            </div>
                        </div>
                    )}

                    { post.thumbnail && (
                        <div className="singular_thumbnail_cover">
                            <Image src={post.thumbnail} alt={post.title} className="singular_thumb" width={800} height={400} loading="eager" />
                        </div>
                    )}
                </div>

                <PostModernContent content={post.rawContent} />
            </article>

            {post.type == 'post' && (
                <>
                    <SharePost title={post.title} />
                    {related.length > 0 && (
                        <div className="relatedContainer">
                            <span className="related_section">Baca Juga</span>
                            <div className="relatedLoop">
                                {related.map((rel, index) => (
                                    <Link key={rel.slug} href={`/${rel.slug}`} aria-label={`Baca juga: ${rel.title}`} className="relatedItem">
                                        <div className="relatedThumb_cover">
                                            <Image 
                                                src={rel.thumbnail}
                                                alt={rel.title}
                                                className="relatedThumb"
                                                width={400}
                                                height={200}
                                            />
                                        </div>
                                        <h3 className="relatedTitle">{rel.title}</h3>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </>
            )}
        </>
    );
}

export function SingularPageSkeleton(){
    return (
        <div className="content_main">
            <div className="breadcrumbs">
                <span className="myskeleton ske_bread_item"></span>
                <span className="myskeleton ske_bread_spara"></span>
                <span className="myskeleton ske_bread_item"></span>
                <span className="myskeleton ske_bread_spara"></span>
                <span className="myskeleton ske_bread_item"></span>
            </div>
            <div className="singular_header">
                <span className="myskeleton skele_singularheading"></span>
                <span className="myskeleton skele_singularheading_sp"></span>

                <div className="singular_avatar_box">
                    <div className="myskeleton singular_avatar"></div>
                    <div className="singular_avatar_body">
                        <span className="myskeleton singuh20w60 singh"></span>
                        <span className="myskeleton singuh20w60"></span>
                    </div>
                </div>

                <div className="myskeleton singular_thumbnail_cover"></div>
            </div>

            <div className="singularsss_body">
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw40percen"></span>
            </div>

            <div className="singularsss_body">
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw40percen"></span>
            </div>

            <div className="singularsss_body">
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw40percen"></span>
            </div>

            <div className="singularsss_body">
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw40percen"></span>
            </div>

            <div className="singularsss_body">
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw100percen"></span>
                <span className="myskeleton pw40percen"></span>
            </div>
        </div>
    );
}

export function SidebarNewPosts({recentPosts}){
    return (
        <div className="sideRecent">
            <span className="sideRecentSection">Terbaru</span>
            <div className="sideRecentLoop">
                {recentPosts.map((item, index) => (
                    <Link key={index} href={`/${item.slug}`} aria-label={`Update terbaru: ${item.title}`} className="sideReItem">
                        <div className="sideReCover">
                            <Image src={item.thumbnail} alt={item.title} width={200} height={200} className="sideReThumb"/>
                        </div>
                        <div className="sideReBody">
                            <time dateTime={item.date} className="sideReDate">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" height="20px" width="20px">
                                    <path d="M6.22,11.29Q6,11.07 6,10.75t0.21-0.54T6.75,10t0.54,0.21T7.5,10.75T7.29,11.28T6.75,11.5T6.22,11.29Zm3.25,0q-0.22-0.21-0.22-0.53t0.21-0.54T10,10t0.54,0.21t0.22,0.53t-0.21,0.54T10,11.5T9.47,11.29Zm3.25,0q-0.22-0.21-0.22-0.53t0.21-0.54T13.25,10t0.54,0.21T14,10.75t-0.21,0.54T13.25,11.5t-0.54-0.21ZM4.5,18q-0.62,0-1.06-0.45T3,16.5V5.5Q3,4.9 3.44,4.45T4.5,4H6V2H7.5V4h5V2H14V4h1.5q0.62,0 1.06,0.45T17,5.5v11q0,0.6-0.44,1.05T15.5,18H4.5Zm0-1.5h11V9H4.5v7.5Zm0-9h11v-2H4.5v2Zm0,0v-2v2Z"/>
                                </svg> {myCustomDate(item.date)}
                            </time>
                            <h4 className="sideReTitle">{item.title}</h4>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export function SidebarNewPostsSkeleton({jumlah=5}){
    return (
        <div className="sideRecent">
            <span className="myskeleton siw60h25"></span>
            <div className="sideRecentLoop">
                {Array.from({ length: jumlah }, (_, index) => (
                    <div key={index} className="sideReItem">
                        <div className="myskeleton sideReCover"></div>
                        <div className="sideReBody">
                            <span className="myskeleton sideDatesk"></span>
                            <span className="myskeleton sideSkTiro"></span>
                            <span className="myskeleton inisebelahaja"></span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}