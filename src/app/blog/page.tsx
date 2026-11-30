import Link from "next/link";
import Image from "next/image";
import { BLOG_POSTS } from "@/data/blog";
import { BookOpen, Clock, ArrowRight, Sparkles } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Dicas de Saúde Bucal | OdontoCompany Lapa/PR",
  description:
    "Artigos educativos e dicas práticas de prevenção, implantes, aparelhos e clareamento preparados pela equipe da OdontoCompany Lapa.",
};

export default function BlogPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-[#1B5E20] dark:border-emerald-500/20 dark:bg-emerald-950/40 dark:text-[#4AB426]">
            <BookOpen className="h-3.5 w-3.5" />
            Central de Saúde e Sorriso
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            Blog OdontoCompany Lapa
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg dark:text-gray-300">
            Informações claras e embasadas para você cuidar da sua saúde bucal,
            tirar dúvidas sobre procedimentos e sorrir com total confiança.
          </p>
        </div>

        {/* Grade de Todos os Artigos */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-white/10 dark:bg-[#181C1A]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <span className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  {post.category}
                </span>
                {post.isCarousel && (
                  <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-[#1B5E20]/90 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-md">
                    <Sparkles className="h-3 w-3 text-[#4AB426]" />
                    Carrossel 6 Lâminas
                  </span>
                )}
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

                <h2 className="mt-3 text-lg font-bold text-gray-900 group-hover:text-[#1B5E20] dark:text-white dark:group-hover:text-[#4AB426]">
                  {post.title}
                </h2>

                <p className="mt-2 text-xs leading-relaxed text-gray-600 line-clamp-3 dark:text-gray-300">
                  {post.subtitle}
                </p>

                <div className="mt-auto pt-6">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B5E20] group-hover:text-[#4AB426] dark:text-[#4AB426]"
                  >
                    <span>Ler artigo na íntegra</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
