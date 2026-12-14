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