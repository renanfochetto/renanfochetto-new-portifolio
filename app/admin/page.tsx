"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { FileText, FolderOpen, Eye, Plus } from "lucide-react";

interface Stats {
  totalPosts: number;
  publishedPosts: number;
  draftPosts: number;
  totalCategories: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats>({
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
    totalCategories: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const supabase = createClient();

      const [postsResult, categoriesResult] = await Promise.all([
        supabase.from("posts").select("id, published"),
        supabase.from("categories").select("id"),
      ]);

      const posts = postsResult.data || [];
      const categories = categoriesResult.data || [];

      setStats({
        totalPosts: posts.length,
        publishedPosts: posts.filter((p) => p.published).length,
        draftPosts: posts.filter((p) => !p.published).length,
        totalCategories: categories.length,
      });
      setLoading(false);
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      label: "Total de Posts",
      value: stats.totalPosts,
      icon: FileText,
      href: "/admin/posts",
    },
    {
      label: "Publicados",
      value: stats.publishedPosts,
      icon: Eye,
      color: "text-green-500",
    },
    {
      label: "Rascunhos",
      value: stats.draftPosts,
      icon: FileText,
      color: "text-yellow-500",
    },
    {
      label: "Categorias",
      value: stats.totalCategories,
      icon: FolderOpen,
      href: "/admin/categories",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Visão geral do seu blog
          </p>
        </div>
        <Link
          href="/admin/posts/new"
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Novo Post
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="p-6 bg-card border border-border rounded-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon
                className={`w-5 h-5 ${stat.color || "text-muted-foreground"}`}
              />
              {stat.href && (
                <Link
                  href={stat.href}
                  className="text-xs text-primary hover:underline"
                >
                  Ver todos
                </Link>
              )}
            </div>
            <p className="text-3xl font-semibold">
              {loading ? "-" : stat.value}
            </p>
            <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="text-lg font-medium mb-4">Ações Rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/admin/posts/new"
            className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <div className="p-2 bg-primary/10 rounded-lg">
              <Plus className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">Criar Post</p>
              <p className="text-sm text-muted-foreground">
                Escreva um novo artigo
              </p>
            </div>
          </Link>
          <Link
            href="/admin/posts"
            className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <div className="p-2 bg-primary/10 rounded-lg">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">Gerenciar Posts</p>
              <p className="text-sm text-muted-foreground">
                Edite ou exclua posts
              </p>
            </div>
          </Link>
          <Link
            href="/blog"
            target="_blank"
            className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <div className="p-2 bg-primary/10 rounded-lg">
              <Eye className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">Ver Blog</p>
              <p className="text-sm text-muted-foreground">
                Visualize o blog público
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
