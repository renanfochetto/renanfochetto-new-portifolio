"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Plus, Edit, Trash2, Loader2, X, Check } from "lucide-react";
import type { Category } from "@/lib/types/blog";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [newCategory, setNewCategory] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchCategories = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("categories")
      .select("*")
      .order("name");
    if (data) setCategories(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const generateSlug = (name: string): string => {
    return name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleCreate = async () => {
    if (!newCategory.trim()) return;

    setSaving(true);
    const supabase = createClient();

    const { data, error } = await supabase
      .from("categories")
      .insert({
        name: newCategory.trim(),
        slug: generateSlug(newCategory),
      })
      .select()
      .single();

    if (!error && data) {
      setCategories([...categories, data].sort((a, b) =>
        a.name.localeCompare(b.name)
      ));
      setNewCategory("");
    }
    setSaving(false);
  };

  const handleUpdate = async () => {
    if (!editingId || !editingName.trim()) return;

    setSaving(true);
    const supabase = createClient();

    const { error } = await supabase
      .from("categories")
      .update({
        name: editingName.trim(),
        slug: generateSlug(editingName),
      })
      .eq("id", editingId);

    if (!error) {
      setCategories(
        categories
          .map((c) =>
            c.id === editingId
              ? { ...c, name: editingName.trim(), slug: generateSlug(editingName) }
              : c
          )
          .sort((a, b) => a.name.localeCompare(b.name))
      );
      setEditingId(null);
      setEditingName("");
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir esta categoria?")) return;

    setDeleting(id);
    const supabase = createClient();

    // Remove category from posts first
    await supabase.from("post_categories").delete().eq("category_id", id);

    const { error } = await supabase.from("categories").delete().eq("id", id);

    if (!error) {
      setCategories(categories.filter((c) => c.id !== id));
    }
    setDeleting(null);
  };

  const startEdit = (category: Category) => {
    setEditingId(category.id);
    setEditingName(category.name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingName("");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">Categorias</h1>
        <p className="text-muted-foreground mt-1">
          Organize seus posts por categorias
        </p>
      </div>

      {/* Create new category */}
      <div className="flex gap-2 mb-8">
        <input
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          placeholder="Nova categoria..."
          className="flex-1 px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
        />
        <button
          type="button"
          onClick={handleCreate}
          disabled={saving || !newCategory.trim()}
          className="flex items-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
          Adicionar
        </button>
      </div>

      {/* Categories list */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      ) : categories.length === 0 ? (
        <div className="text-center py-12 bg-card border border-border rounded-xl">
          <p className="text-muted-foreground">Nenhuma categoria criada ainda</p>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-xl divide-y divide-border">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex items-center justify-between p-4"
            >
              {editingId === category.id ? (
                <div className="flex items-center gap-2 flex-1 mr-4">
                  <input
                    type="text"
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleUpdate();
                      if (e.key === "Escape") cancelEdit();
                    }}
                    className="flex-1 px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary outline-none transition-colors"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleUpdate}
                    disabled={saving}
                    className="p-2 text-green-500 hover:bg-green-500/10 rounded-lg transition-colors"
                  >
                    {saving ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Check className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <p className="font-medium">{category.name}</p>
                    <p className="text-sm text-muted-foreground font-mono">
                      /{category.slug}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => startEdit(category)}
                      className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(category.id)}
                      disabled={deleting === category.id}
                      className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors disabled:opacity-50"
                    >
                      {deleting === category.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
