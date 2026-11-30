"use client";

import Link from "next/link";
import Image from "next/image";
import { BLOG_POSTS } from "@/data/blog";
import { BookOpen, ArrowRight, Clock } from "lucide-react";

export function BlogPreview() {
  const previewPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="border-t border-gray-200/80 bg-[#F4F7F5] py-20 transition-colors duration-300 lg:py-28 dark:border-white/10 dark:bg-[#121614]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-white px-3.5 py-1 text-xs font-semibold text-[#1B5E20] shadow-sm dark:border-emerald-500/20 dark:bg-white/5 dark:text-[#4AB426]">
              <BookOpen className="h-3.5 w-3.5" />
              Educação & Prevenção
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
              Dicas de Saúde Bucal
            </h2>
            <p className="mt-2 text-base text-gray-600 dark:text-gray-300">
              Orientações didáticas preparadas pelos nossos especialistas para manter seu sorriso sempre protegido.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1B5E20] hover:underline dark:text-[#4AB426]"
          >
            <span>Ver todos os artigos</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Grade de Posts */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {previewPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#181C1A]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-gray-900 transition-colors group-hover:text-[#1B5E20] dark:text-white dark:group-hover:text-[#4AB426]">
                  {post.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-gray-600 line-clamp-2 dark:text-gray-300">
                  {post.subtitle}
                </p>

                <div className="mt-auto pt-5">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B5E20] group-hover:text-[#4AB426] dark:text-[#4AB426]"
                  >
                    <span>Ler artigo completo</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
