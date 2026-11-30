import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blog";
import { getWhatsAppLink } from "@/data/clinic";
import { BlogCarouselReader } from "@/components/BlogCarouselReader";
import {
  ChevronRight,
  Clock,
  CalendarCheck,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";
import type { Metadata } from "next";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Artigo Não Encontrado | OdontoCompany Lapa" };
  }

  return {
    title: `${post.title} | Blog OdontoCompany Lapa`,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.subtitle,
      images: [{ url: post.coverImage }],
    },
  };
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const whatsappMsg = getWhatsAppLink(
    `Olá! Li o artigo "${post.title}" no blog da OdontoCompany e gostaria de agendar uma avaliação.`
  );

  return (
    <div className="pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
          <Link href="/" className="hover:text-[#1B5E20] dark:hover:text-[#4AB426]">
            Início
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/blog" className="hover:text-[#1B5E20] dark:hover:text-[#4AB426]">
            Blog
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gray-900 font-semibold truncate dark:text-white">
            {post.category}
          </span>
        </nav>

        {/* Cabeçalho do Artigo */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#1B5E20] dark:bg-emerald-950/60 dark:text-[#4AB426]">
              {post.category}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {post.date}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">•</span>
            <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
              <Clock className="h-3 w-3" />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl dark:text-white">
            {post.title}
          </h1>

          <p className="mt-4 text-lg text-gray-600 leading-relaxed dark:text-gray-300">
            {post.subtitle}
          </p>

          <div className="mt-6 flex items-center justify-between border-y border-gray-200/80 py-4 dark:border-white/10">
            <div className="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-300">
              <CheckCircle className="h-4 w-4 text-[#4AB426]" />
              <span>Conteúdo revisado pela equipe clínica da OdontoCompany Lapa</span>
            </div>
          </div>
        </header>

        {/* Leitor de Carrossel (Se o post tiver lâminas) */}
        {post.isCarousel && post.slides ? (
          <BlogCarouselReader slides={post.slides} />
        ) : (
          /* Imagem de Capa Padrão */
          <div className="my-8 relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-gray-200/80 shadow-xl dark:border-white/10">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 850px"
            />
          </div>
        )}

        {/* Conteúdo do Artigo */}
        <article className="prose prose-lg dark:prose-invert max-w-none mt-8 space-y-5 text-base leading-relaxed text-gray-700 dark:text-gray-300">
          {post.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </article>

        {/* Box de Ação & Agendamento */}
        <div className="mt-14 rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-[#1B5E20] to-[#25732c] p-8 text-white shadow-xl sm:p-10">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-100">
                <ShieldCheck className="h-3.5 w-3.5 text-[#4AB426]" />
                Atendimento OdontoCompany Lapa
              </span>
              <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                Gostou das orientações? Venha cuidar do seu sorriso!
              </h3>
              <p className="mt-1 text-xs text-emerald-100 sm:text-sm">
                Agende sua avaliação no Terminal Rodoviário José Ribas com a equipe do Dr. Nathan.
              </p>
            </div>

            <a
              href={whatsappMsg}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-accessible whitespace-nowrap bg-white text-[#1B5E20] hover:bg-emerald-50 px-7 py-3.5 text-sm font-bold shadow-lg"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Agendar Minha Consulta</span>
            </a>
          </div>
        </div>

        {/* Rodapé do Artigo com Links para outros posts */}
        <div className="mt-12 flex justify-between border-t border-gray-200/80 pt-6 text-sm dark:border-white/10">
          <Link
            href="/blog"
            className="font-bold text-[#1B5E20] hover:underline dark:text-[#4AB426]"
          >
            ← Voltar para o Blog
          </Link>
          <Link
            href="/tratamentos"
            className="font-bold text-[#1B5E20] hover:underline dark:text-[#4AB426]"
          >
            Ver Tratamentos Disponíveis →
          </Link>
        </div>
      </div>
    </div>
  );
}
