import { Metadata } from "next";
import { KonfigurasiSitus } from '@/libs/Option';
import { Hero } from '@/components/home/Hero';
import { HomeRecentPosts, HomeRecentPostSkeleton } from '@/components/home/RecentPosts';
import { Suspense } from 'react';
import {checkPostsExists, getPostsLimit } from '@/libs/Posts';
import '@/style/home.css';

const config = KonfigurasiSitus();

export default function Home(){
  const hasPosts = checkPostsExists();
  const posts = getPostsLimit(6);
  return (
    <>
      <Hero config={config} />
      { hasPosts && (
        <Suspense fallback={<HomeRecentPostSkeleton jumlah={6} />}>
          <HomeRecentPosts posts={posts} />
        </Suspense>
      )}
    </>
  );
}

export const metadata: Metadata = {
  title: `${config.namaSitus} ${config.separator} ${config.tagLine}`,
  description: config.homeDeskripsi,
  alternates: {
    canonical: `${config.baseUrl}`,
  },
  openGraph: {
    title: `${config.namaSitus} ${config.separator} ${config.tagLine}`,
    description: config.homeDeskripsi,
    images: [`${config.baseUrl}/${config.ogImage}`],
  }
}