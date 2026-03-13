import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import type { Post, Category } from "@/lib/types/blog";

export const metadata = {
  title: "Blog - Renan Fochetto",
  description: "Artigos sobre desenvolvimento front-end, React, TypeScript e mais.",
};

async function getPosts() {
  const supabase = await createClient();
  
  const { data: posts, error } = await supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Error fetching posts:", error);
    return [];
  }

  // Get categories for each post
  const postsWithCategories = await Promise.all(
    (posts || []).map(async (post: Post) => {
      const { data: postCategories } = await supabase
        .from("post_categories")
        .select("category_id")
        .eq("post_id", post.id);

      if (postCategories && postCategories.length > 0) {
        const categoryIds = postCategories.map((pc: { category_id: string }) => pc.category_id);
        const { data: categories } = await supabase
          .from("categories")
          .select("*")
          .in("id", categoryIds);

        return { ...post, categories: categories || [] };
      }

      return { ...post, categories: [] };
    })
  );

  return postsWithCategories;
}

async function getCategories() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("name");

  if (error) {
    console.error("Error fetching categories:", error);
    return [];
  }

  return data || [];
}

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao portfólio
          </Link>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-sm font-mono text-primary mb-2">{"// Tech Blog"}</p>
              <h1 className="text-4xl md:text-5xl font-semibold">Blog</h1>
              <p className="text-muted-foreground mt-2 max-w-xl">
                Compartilhando conhecimento sobre desenvolvimento front-end, boas práticas e tecnologias modernas.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main content */}
          <div className="flex-1">
            {posts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">
                  Nenhum artigo publicado ainda.
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Em breve novos conteúdos por aqui!
                </p>
              </div>
            ) : (
              <div className="space-y-8">
                {posts.map((post: Post & { categories: Category[] }) => (
                  <article key={post.id} className="group">
                    <Link href={`/blog/${post.slug}`}>
                      <div className="p-6 md:p-8 rounded-2xl border border-border bg-card/50 hover:bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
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
                          {post.categories && post.categories.length > 0 && (
                            <span className="flex items-center gap-1.5">
                              <Tag className="w-4 h-4" />
                              {post.categories.map((cat: Category) => cat.name).join(", ")}
                            </span>
                          )}
                        </div>
                        <h2 className="text-xl md:text-2xl font-medium group-hover:text-primary transition-colors mb-3">
                          {post.title}
                        </h2>
                        {post.excerpt && (
                          <p className="text-muted-foreground leading-relaxed">
                            {post.excerpt}
                          </p>
                        )}
                        <div className="mt-4 flex items-center gap-2 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                          Ler artigo
                          <ArrowLeft className="w-4 h-4 rotate-180" />
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:w-72">
            <div className="sticky top-24">
              <h3 className="text-sm font-mono text-primary mb-4">{"// Categorias"}</h3>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {categories.map((category: Category) => (
                  <span
                    key={category.id}
                    className="px-3 py-1.5 text-sm bg-secondary/50 text-muted-foreground rounded-lg hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
                  >
                    {category.name}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
