"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, Save, Eye, EyeOff, Loader2, Trash2 } from "lucide-react";
import type { Post, Category } from "@/lib/types/blog";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditPostPage({ params }: PageProps) {
  const { id } = use(params);
  const [post, setPost] = useState<Post | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [published, setPublished] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient();

      // Fetch post
      const { data: postData } = await supabase
        .from("posts")
        .select("*")
        .eq("id", id)
        .single();

      if (postData) {
        setPost(postData);
        setTitle(postData.title);
        setSlug(postData.slug);
        setExcerpt(postData.excerpt || "");
        setContent(postData.content);
        setCoverImage(postData.cover_image || "");
        setPublished(postData.published);

        // Fetch post categories
        const { data: postCategories } = await supabase
          .from("post_categories")
          .select("category_id")
          .eq("post_id", id);

        if (postCategories) {
          setSelectedCategories(postCategories.map((pc) => pc.category_id));
        }
      }

      // Fetch all categories
      const { data: categoriesData } = await supabase
        .from("categories")
        .select("*")
        .order("name");

      if (categoriesData) setCategories(categoriesData);

      setLoading(false);
    };

    fetchData();
  }, [id]);

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      alert("Título e conteúdo são obrigatórios");
      return;
    }

    setSaving(true);
    const supabase = createClient();

    const postData = {
      title: title.trim(),
      slug: slug.trim(),
      excerpt: excerpt.trim() || null,
      content: content.trim(),
      cover_image: coverImage.trim() || null,
      published,
      published_at: published && !post?.published_at ? new Date().toISOString() : post?.published_at,
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase
      .from("posts")
      .update(postData)
      .eq("id", id);

    if (error) {
      alert("Erro ao salvar o post");
      setSaving(false);
      return;
    }

    // Update categories
    await supabase.from("post_categories").delete().eq("post_id", id);

    if (selectedCategories.length > 0) {
      const categoryLinks = selectedCategories.map((categoryId) => ({
        post_id: id,
        category_id: categoryId,
      }));
      await supabase.from("post_categories").insert(categoryLinks);
    }

    router.push("/admin/posts");
  };

  const handleDelete = async () => {
    if (!confirm("Tem certeza que deseja excluir este post?")) return;

    setDeleting(true);
    const supabase = createClient();

    await supabase.from("post_categories").delete().eq("post_id", id);
    const { error } = await supabase.from("posts").delete().eq("id", id);

    if (error) {
      alert("Erro ao excluir o post");
      setDeleting(false);
      return;
    }

    router.push("/admin/posts");
  };

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((cid) => cid !== categoryId)
        : [...prev, categoryId]
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Post não encontrado</p>
        <Link href="/admin/posts" className="text-primary hover:underline mt-2">
          Voltar para posts
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/posts"
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-semibold">Editar Post</h1>
            <p className="text-muted-foreground mt-1">
              Atualize o conteúdo do artigo
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting || saving}
            className="flex items-center gap-2 px-4 py-2 border border-destructive text-destructive rounded-lg hover:bg-destructive hover:text-destructive-foreground transition-colors text-sm font-medium disabled:opacity-50"
          >
            {deleting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
            Excluir
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || deleting}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium disabled:opacity-50"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Salvar
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Status toggle */}
        <div className="flex items-center justify-between p-4 bg-card border border-border rounded-lg">
          <div>
            <p className="font-medium">Status</p>
            <p className="text-sm text-muted-foreground">
              {published ? "O post está visível no blog" : "O post está salvo como rascunho"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPublished(!published)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              published
                ? "bg-green-500/10 text-green-500"
                : "bg-yellow-500/10 text-yellow-500"
            }`}
          >
            {published ? (
              <>
                <Eye className="w-4 h-4" />
                Publicado
              </>
            ) : (
              <>
                <EyeOff className="w-4 h-4" />
                Rascunho
              </>
            )}
          </button>
        </div>

        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2">
            Título
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-lg"
          />
        </div>

        {/* Slug */}
        <div>
          <label htmlFor="slug" className="block text-sm font-medium mb-2">
            Slug (URL)
          </label>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-sm">/blog/</span>
            <input
              id="slug"
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-mono text-sm"
            />
          </div>
        </div>

        {/* Excerpt */}
        <div>
          <label htmlFor="excerpt" className="block text-sm font-medium mb-2">
            Resumo
          </label>
          <textarea
            id="excerpt"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            rows={2}
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
          />
        </div>

        {/* Cover image */}
        <div>
          <label htmlFor="coverImage" className="block text-sm font-medium mb-2">
            Imagem de capa (URL)
          </label>
          <input
            id="coverImage"
            type="url"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
          />
        </div>

        {/* Categories */}
        <div>
          <label className="block text-sm font-medium mb-2">Categorias</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => toggleCategory(category.id)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  selectedCategories.includes(category.id)
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div>
          <label htmlFor="content" className="block text-sm font-medium mb-2">
            Conteúdo (HTML)
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={20}
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-mono text-sm resize-none"
          />
        </div>
      </div>
    </div>
  );
}
