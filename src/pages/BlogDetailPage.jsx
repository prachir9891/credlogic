import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, BookOpen } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import { BlogCoverArt } from '../components/BlogCoverArt';
import { ClosingCtaBanner } from '../components/ClosingCtaBanner';

export function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug && p.status === 'live');

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <>
      <section className="hero-gradient text-white py-12 sm:py-16 relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF9E00] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to EMI Locker Blog</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF9E00] text-[#0A0F1C]">
              <BookOpen className="w-3.5 h-3.5" />
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#CBD5E1]">
              <Clock className="w-3.5 h-3.5 text-[#FF9E00]" />
              {post.readTime} • {post.publishedAt}
            </span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">{post.excerpt}</p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-3xl bg-white border border-slate-200 p-4 sm:p-6 shadow-md">
            <BlogCoverArt
              artType={post.artType}
              coverTheme={post.coverTheme}
              featured
            />
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 space-y-8 shadow-xs">
            {post.sections?.map((sec, idx) => (
              <div key={sec.heading} className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-[#0A4DA2]/10 text-[#0A4DA2] font-heading font-extrabold text-xs flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                  <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[#0A0F1C]">
                    {sec.heading}
                  </h2>
                </div>
                <p className="text-base text-slate-600 leading-relaxed pl-10">{sec.body}</p>
              </div>
            ))}

            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0A4DA2] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Blog Guides</span>
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] text-[#0A0F1C] font-bold text-sm px-6 py-3 transition-colors"
              >
                <span>Book a Live Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBanner />
    </>
  );
}
