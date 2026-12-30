import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Phone,
  MessageCircle,
  ArrowRight,
  BookOpen,
  Clock,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { BLOG_POSTS, BLOG_TOPICS } from '../data/blogData';
import { BRAND } from '../data/credlogicData';
import { BlogCoverArt } from '../components/BlogCoverArt';
import { ClosingCtaBanner } from '../components/ClosingCtaBanner';

export function BlogPage() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('All');

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const topicMatch = topic === 'All' || post.category === topic;
      const textMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return topicMatch && textMatch;
    });
  }, [query, topic]);

  const showFeaturedBanner =
    filteredPosts.length > 0 && filteredPosts[0].featured && topic === 'All' && !query.trim();

  const featuredPost = showFeaturedBanner ? filteredPosts[0] : null;
  const gridPosts = showFeaturedBanner ? filteredPosts.slice(1) : filteredPosts;

  const resetFilters = () => {
    setQuery('');
    setTopic('All');
  };

  return (
    <>
      {/* Redesigned Dark Navy-to-Royal Blue Blog Masthead */}
      <section className="relative hero-gradient text-white pt-12 pb-20 sm:pt-16 sm:pb-24 overflow-hidden">
        {/* Decorative sweeping curved orange & blue ribbons */}
        <svg
          viewBox="0 0 600 280"
          fill="none"
          className="absolute -top-10 -left-16 w-[360px] sm:w-[480px] opacity-80 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M-30 200C40 110 160 35 330 42"
            stroke="#FF9E00"
            strokeWidth="18"
            strokeLinecap="round"
            strokeOpacity="0.22"
          />
          <path
            d="M-40 160C35 80 150 15 300 20"
            stroke="#38BDF8"
            strokeWidth="8"
            strokeLinecap="round"
            strokeOpacity="0.25"
          />
        </svg>
        <svg
          viewBox="0 0 560 280"
          fill="none"
          className="absolute -bottom-12 -right-16 w-[360px] sm:w-[480px] opacity-85 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M580 70C480 175 360 240 190 230"
            stroke="#FF9E00"
            strokeWidth="22"
            strokeLinecap="round"
            strokeOpacity="0.2"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FF9E00]">
                <BookOpen className="w-3.5 h-3.5" />
                <span>CredLogic Editorial • Track • Manage • Recover</span>
              </span>

              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06]">
                EMI Locker <span className="text-[#FF9E00]">Blog</span>
              </h1>

              <p className="text-base sm:text-lg text-[#CBD5E1] max-w-xl leading-relaxed">
                Simple guides on smartphone financing, EMI management, digital activation keys, and device recovery with CredLogic.
              </p>
            </div>

            {/* Glass Search Box */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 shadow-xl">
                <label
                  htmlFor="blog-search"
                  className="block text-xs font-bold uppercase tracking-wider text-[#FF9E00] mb-2"
                >
                  Search articles
                </label>
                <div className="relative">
                  <Search
                    className="w-5 h-5 text-[#0A4DA2] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="blog-search"
                    type="search"
                    autoComplete="off"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by keyword, topic, or device..."
                    className="w-full h-12 sm:h-13 bg-white text-[#0A0F1C] placeholder:text-slate-400 font-medium text-sm sm:text-base rounded-xl border-2 border-transparent pl-11 pr-4 focus:outline-none focus:border-[#FF9E00] transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Canvas */}
      <section className="bg-[#F8FAFC] pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Elevated Filter Dock overlapping hero */}
          <div className="-mt-8 relative z-20 rounded-2xl bg-white border border-slate-200 shadow-lg p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <fieldset className="flex-1">
              <legend className="sr-only">Choose a topic</legend>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
                  Topic:
                </span>
                {BLOG_TOPICS.map((cat) => {
                  const active = topic === cat;
                  return (
                    <label key={cat} className="cursor-pointer">
                      <input
                        type="radio"
                        name="blog-topic"
                        value={cat}
                        checked={active}
                        onChange={() => setTopic(cat)}
                        className="sr-only"
                      />
                      <span
                        className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold border transition-all duration-150 ${
                          active
                            ? 'bg-[#FF9E00] text-[#0A0F1C] border-[#FF9E00] shadow-xs'
                            : 'bg-[#F8FAFC] text-[#0A0F1C] border-slate-200 hover:border-[#0A4DA2] hover:text-[#0A4DA2]'
                        }`}
                      >
                        {cat}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex items-center gap-3 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100">
              <p
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#030D2E]/5 text-xs font-bold text-[#030D2E]"
                role="status"
              >
                <span className="w-2 h-2 rounded-full bg-[#0A4DA2]" />
                {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
              </p>
              {(topic !== 'All' || query.trim()) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0A4DA2] hover:text-[#030D2E] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Empty State or Articles */}
          {filteredPosts.length === 0 ? (
            <div className="mt-10 rounded-3xl bg-white border border-slate-200 p-12 sm:p-16 text-center space-y-4 shadow-xs">
              <div className="w-14 h-14 rounded-2xl bg-[#0A4DA2]/10 text-[#0A4DA2] flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h2 className="font-heading font-extrabold text-2xl text-[#0A0F1C]">
                No article found
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
                Try another word or see all topics.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] text-[#0A0F1C] font-bold text-sm px-6 py-3 transition-colors"
              >
                <span>Show all articles</span>
              </button>
            </div>
          ) : (
            <div className="mt-10 space-y-10">
              {/* Featured Top Article Spotlight Card */}
              {featuredPost && (
                <article className="group rounded-3xl bg-white border border-slate-200 shadow-md hover:shadow-xl hover:border-[#0A4DA2]/40 transition-all duration-200 overflow-hidden p-4 sm:p-6 lg:p-7">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                    <div className="lg:col-span-6">
                      <Link to={`/blog/${featuredPost.slug}`} className="block overflow-hidden rounded-[22px]">
                        <div className="transition-transform duration-300 group-hover:scale-[1.02]">
                          <BlogCoverArt
                            artType={featuredPost.artType}
                            coverTheme={featuredPost.coverTheme}
                            featured
                          />
                        </div>
                      </Link>
                    </div>

                    <div className="lg:col-span-6 space-y-4 lg:pr-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF9E00] text-[#0A0F1C] text-xs font-bold">
                          <Sparkles className="w-3.5 h-3.5" />
                          Featured Guide
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#0A4DA2]/10 text-[#0A4DA2] text-xs font-bold">
                          {featuredPost.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                          <Clock className="w-3.5 h-3.5" />
                          {featuredPost.readTime}
                        </span>
                      </div>

                      <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#0A0F1C] leading-tight">
                        <Link
                          to={`/blog/${featuredPost.slug}`}
                          className="hover:text-[#0A4DA2] transition-colors"
                        >
                          {featuredPost.title}
                        </Link>
                      </h2>

                      <p className="text-base text-slate-600 leading-relaxed">
                        {featuredPost.excerpt}
                      </p>

                      <div className="pt-2">
                        <Link
                          to={`/blog/${featuredPost.slug}`}
                          className="inline-flex items-center gap-2 rounded-full bg-[#030D2E] hover:bg-[#0A4DA2] text-white font-bold text-sm px-6 py-3 transition-colors"
                        >
                          <span>Read Full Guide</span>
                          <ArrowRight className="w-4 h-4 text-[#FF9E00] transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              {/* 3-Column Redesigned Article Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {gridPosts.map((post) => {
                  const isLive = post.status === 'live';
                  return (
                    <article
                      key={post.slug}
                      className="group rounded-3xl bg-white border border-slate-200 p-4 flex flex-col justify-between shadow-xs hover:shadow-xl hover:-translate-y-1 hover:border-[#0A4DA2]/40 transition-all duration-200"
                    >
                      <div>
                        <div className="overflow-hidden rounded-2xl">
                          {isLive ? (
                            <Link to={`/blog/${post.slug}`} className="block">
                              <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                                <BlogCoverArt
                                  artType={post.artType}
                                  coverTheme={post.coverTheme}
                                />
                              </div>
                            </Link>
                          ) : (
                            <BlogCoverArt
                              artType={post.artType}
                              coverTheme={post.coverTheme}
                            />
                          )}
                        </div>

                        <div className="pt-4 px-1.5 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="px-2.5 py-1 rounded-full bg-[#0A4DA2]/10 text-[#0A4DA2] text-[11px] font-bold uppercase tracking-wider">
                              {post.category}
                            </span>

                            {isLive ? (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                                <Clock className="w-3.5 h-3.5 text-[#FF9E00]" />
                                {post.readTime}
                              </span>
                            ) : (
                              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-[11px] font-semibold">
                                Coming soon
                              </span>
                            )}
                          </div>

                          <h3 className="font-heading font-extrabold text-xl text-[#0A0F1C] leading-snug">
                            {isLive ? (
                              <Link
                                to={`/blog/${post.slug}`}
                                className="hover:text-[#0A4DA2] transition-colors"
                              >
                                {post.title}
                              </Link>
                            ) : (
                              <span>{post.title}</span>
                            )}
                          </h3>

                          <p className="text-sm text-slate-600 leading-relaxed">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 pt-3.5 mx-1.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                        {isLive ? (
                          <Link
                            to={`/blog/${post.slug}`}
                            className="w-full flex items-center justify-between text-[#0A4DA2] hover:text-[#030D2E] transition-colors"
                          >
                            <span>Read Article</span>
                            <ArrowRight className="w-4 h-4 text-[#FF9E00] transition-transform duration-200 group-hover:translate-x-1" />
                          </Link>
                        ) : (
                          <span className="text-slate-400 font-semibold">
                            Publishing shortly
                          </span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Redesigned "Have a question?" Band */}
      <section className="bg-white py-14 sm:py-16 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200 p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0A4DA2]">
                <span className="w-2 h-2 rounded-full bg-[#FF9E00]" />
                Direct Partner Support
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0A0F1C]">
                Have a question?
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Ask us about CredLogic EMI locker keys, distributor onboarding, or your own white-label app.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] text-[#0A0F1C] font-bold text-sm px-6 py-3.5 shadow-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call us</span>
              </a>

              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#030D2E] hover:bg-[#0A4DA2] text-white font-bold text-sm px-6 py-3.5 shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#FF9E00]" />
                <span>WhatsApp us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBanner />
    </>
  );
}
