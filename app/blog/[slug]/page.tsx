import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Tag, Clock } from "lucide-react";
import type { Metadata } from "next";
import type { Category } from "@/lib/types/blog";

// Strip <script> tags server-side to avoid React warning
function sanitizeHtml(html: string): string {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "");
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getPost(slug: string) {
  const supabase = await createClient();

  const { data: post, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (error || !post) {
    return null;
  }

  // Get categories
  const { data: postCategories } = await supabase
    .from("post_categories")
    .select("category_id")
    .eq("post_id", post.id);

  let categories: Category[] = [];
  if (postCategories && postCategories.length > 0) {
    const categoryIds = postCategories.map((pc: { category_id: string }) => pc.category_id);
    const { data } = await supabase
      .from("categories")
      .select("*")
      .in("id", categoryIds);
    categories = data || [];
  }

  return { ...post, categories };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Post não encontrado - Renan Fochetto",
    };
  }

  return {
    title: `${post.title} - Renan Fochetto`,
    description: post.excerpt || `Leia o artigo ${post.title}`,
  };
}

function estimateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const readingTime = estimateReadingTime(post.content);

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-4xl mx-auto px-6 md:px-12 py-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao blog
          </Link>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-6 md:px-12 py-12">
        {/* Post header */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {post.published_at
                ? new Date(post.published_at).toLocaleDateString("pt-BR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : "Rascunho"}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {readingTime} min de leitura
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight mb-6">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-xl text-muted-foreground leading-relaxed">
              {post.excerpt}
            </p>
          )}

          {post.categories && post.categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-6">
              <Tag className="w-4 h-4 text-muted-foreground" />
              {post.categories.map((category: Category) => (
                <span
                  key={category.id}
                  className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full"
                >
                  {category.name}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Cover image */}
        {post.cover_image && (
          <div className="mb-12 rounded-2xl overflow-hidden border border-border">
            <img
              src={post.cover_image || "/placeholder.svg"}
              alt={post.title}
              className="w-full h-auto"
            />
          </div>
        )}

        {/* Post content */}
        <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-code:bg-secondary prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-pre:bg-secondary prose-pre:border prose-pre:border-border">
          <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content) }} />
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-border">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Ver todos os artigos
          </Link>
        </footer>
      </article>
    </main>
  );
}
