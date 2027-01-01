import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { DeskSpot, Envelope, PaperPlane } from '../components/common/Illustrations';
import SectionHeading from '../components/common/SectionHeading';
import SlantDivider from '../components/common/SlantDivider';
import BlogCard from '../components/ui/BlogCard';
import Button from '../components/ui/Button';
import MarqueeTicker from '../components/ui/MarqueeTicker';
import useScrollTopOnArrival from '../hooks/useScrollTopOnArrival';
import { BLOG_PAGE } from '../content/blog-page';
import { blogPosts } from '../utils/blogs';
import { personalInfo } from '../utils/constants';
import { scrollToElement } from '../utils/helpers';

// Every topic used by any post, for the ticker
const TOPICS = [...new Set(blogPosts.flatMap(post => post.topics))];

const BlogIndexPage = () => {
  useScrollTopOnArrival('blog');

  useEffect(() => {
    const previousTitle = 'Nishad Kindre - Full Stack Developer';
    document.title = BLOG_PAGE.pageTitle;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <Layout>
      {/* Hero, with the blog's own reading-desk artwork faded like the home page */}
      <section className="relative overflow-hidden bg-nb-white px-6 lg:px-20 pt-10 md:pt-12 pb-20 sm:pb-28 lg:pb-20">
        <img
          src="/blog-hero-banner.webp"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="hero-art absolute bottom-0 left-0 w-full h-[60%] lg:h-full opacity-[0.16] object-cover object-[75%_bottom] lg:object-right-bottom pointer-events-none select-none"
        />
        <div
          className="absolute top-0 right-0 w-72 h-72 pointer-events-none select-none hidden xl:block stripe-bg opacity-20"
          style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto animate-slide-up motion-reduce:animate-none">
          <PaperPlane className="hidden md:block absolute right-0 top-6 w-44 lg:w-56 h-auto" />

          <span className="speech-bubble inline-block mb-8 font-mono text-sm font-medium text-nb-black border-[3px] border-nb-black shadow-brutal-sm px-4 py-1.5 bg-white">
            Hi!👋, welcome to
          </span>

          <h1 className="font-display font-black text-nb-black text-clamp-4xl md:text-clamp-5xl leading-[1.05] mb-4">
            Nishad&apos;s{' '}
            <span className="relative inline-block">
              <span className="relative z-10">Blog.</span>
              <span className="absolute bottom-1 left-0 w-full h-4 bg-nb-yellow" aria-hidden="true" />
            </span>
          </h1>

          <p className="font-sans text-nb-muted text-lg leading-relaxed mb-10 max-w-xl border-l-4 border-nb-black pl-5">
            {BLOG_PAGE.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => scrollToElement('posts')} size="lg">
              Start reading ↓
            </Button>
            <Link to="/" className="btn-brutal-outline bg-nb-white px-8 py-4 text-base">
              View my portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* {TOPICS.length > 0 && <MarqueeTicker items={TOPICS} />} */}

      <section id="posts" className="relative scroll-mt-16 py-16 md:py-20 px-6 lg:px-20 bg-nb-gray halftone">
        <SlantDivider position="top" />
        <SlantDivider position="bottom" />
        <div className="max-w-5xl mx-auto">
          <SectionHeading number="01" title="All Posts" tone="green" />

          {blogPosts.length ? (
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map(post => (
                <li key={post.slug}>
                  <BlogCard post={post} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-mono text-sm text-nb-muted">The first post is on its way.</p>
          )}
        </div>
      </section>

      {/* Who is writing, for readers who arrive here first */}
      <section className="py-24 px-6 lg:px-20 bg-nb-white">
        <div className="relative max-w-5xl mx-auto border-[3px] border-nb-black bg-nb-yellow shadow-brutal-xl p-8 md:p-12">
          <Envelope className="hidden sm:block absolute -top-12 right-6 w-32 h-auto rotate-6" />

          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 text-center md:text-left">
            <img
              src="/nishad-v2.png"
              alt={personalInfo.name}
              loading="lazy"
              className="w-40 h-40 shrink-0 object-cover border-[3px] border-nb-black shadow-brutal bg-nb-gray -rotate-3"
            />

            <div className="flex-1">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-nb-black mb-2">Written by</p>
              <h2 className="font-display font-black text-nb-black text-clamp-2xl mb-3">{personalInfo.name}</h2>
              <p className="text-nb-black/80 leading-relaxed mb-6 max-w-md">
                Full Stack Developer from {personalInfo.location}. When I&apos;m not writing code, I write about the things that make me stop and think.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link to="/" className="btn-brutal-outline bg-nb-white">
                  View my portfolio
                </Link>
                <Button pow href={`mailto:${personalInfo.email}`} variant="outline" className="speech-bubble speech-bubble-solid bg-nb-black text-nb-white hover:bg-nb-black/80 shadow-none">
                  Say Hello ✉︎
                </Button>
              </div>
            </div>

            <DeskSpot className="hidden lg:block w-60 h-auto shrink-0 self-end" />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BlogIndexPage;
