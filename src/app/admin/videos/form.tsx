"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-browser";
type Category = {
  id: number;
  name: string;
};
export default function AddVideoPage() {
  const supabase = createClient();
  const [categories, setCategories] = useState<Category[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("bn");
  const [categoryId, setCategoryId] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    async function loadCategories() {
      const { data } = await supabase
        .from("categories")
        .select("id, name")
        .order("id");
      if (data) setCategories(data);
    }
    loadCategories();
  }, []);
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const { error } = await supabase.from("videos").insert({
      title,
      description,
      language,
      category_id: Number(categoryId),
      video_url: videoUrl,
      thumbnail_url: thumbnailUrl || null,
      published: true,
    });
    setLoading(false);
    if (error) {
      setMessage("ভিডিও যোগ হয়নি: " + error.message);
      return;
    }
    setMessage("ভিডিও সফলভাবে যোগ হয়েছে!");
    setTitle("");
    setDescription("");
    setVideoUrl("");
    setThumbnailUrl("");
  }
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <div className="rounded-2xl border-2 border-ink bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-3xl font-extrabold">Add New Video</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block font-bold">Video Title</label>
            <input required value={title} onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border-2 border-ink p-3" />
          </div>
          <div>
            <label className="mb-1 block font-bold">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border-2 border-ink p-3" rows={3} />
          </div>
          <div>
            <label className="mb-1 block font-bold">Language</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}
              className="w-full rounded-lg border-2 border-ink p-3">
              <option value="bn">Bengali</option>
              <option value="hi">Hindi</option>
              <option value="en">English</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block font-bold">Category</label>
            <select required value={categoryId} onChange={(e) => setCategoryId(e.target.value)}
              className="w-full rounded-lg border-2 border-ink p-3">
              <option value="">Select Category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block font-bold">YouTube Video URL</label>
            <input required type="url" value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full rounded-lg border-2 border-ink p-3" />
          </div>
          <div>
            <label className="mb-1 block font-bold">Thumbnail Image URL</label>
            <input type="url" value={thumbnailUrl} onChange={(e) => setThumbnailUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-lg border-2 border-ink p-3" />
          </div>
          {message && <p className="font-bold">{message}</p>}
          <button disabled={loading}
            className="w-full rounded-lg border-2 border-ink bg-sun p-3 font-bold">
            {loading ? "Adding Video..." : "Add Video"}
          </button>
        </form>
      </div>
    </main>
  );
}
