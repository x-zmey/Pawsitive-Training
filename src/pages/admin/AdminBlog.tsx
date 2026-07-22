import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { getBlogPosts, createBlogPost, deleteBlogPost, type BlogPost } from "@/lib/api";
import { formatDate, slugify } from "@/lib/utils";
import { toast } from "sonner";

export function AdminBlog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchPosts = async () => {
    const p = await getBlogPosts();
    setPosts(p);
    setLoading(false);
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !excerpt || !content || !category) {
      toast.error("Please fill in all fields");
      return;
    }
    setSubmitting(true);
    try {
      await createBlogPost({
        title,
        slug: slugify(title),
        excerpt,
        content,
        author: "Dr. Emily Hartwell",
        date: new Date().toISOString().split("T")[0],
        image: "https://images.unsplash.com/photo-1544568100-847a948585b9?w=800&h=600&fit=crop",
        category,
        tags: category.toLowerCase().split(" "),
        readTime: Math.ceil(content.split(" ").length / 200),
      });
      toast.success("Blog post created!");
      setShowForm(false);
      setTitle("");
      setExcerpt("");
      setContent("");
      setCategory("");
      fetchPosts();
    } catch {
      toast.error("Failed to create post");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteBlogPost(id);
    toast.success("Post deleted");
    fetchPosts();
  };

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-primary">Blog Posts</h1>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus className="w-4 h-4 mr-1.5" />
            New Post
          </Button>
        </div>
      </motion.div>

      {showForm && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Pencil className="w-4 h-4" /> New Blog Post
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Title</label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post title..." />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Category</label>
                <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g., Training Tips" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Excerpt</label>
                <Textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} placeholder="Brief summary..." rows={2} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Content</label>
                <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Full article content..." rows={8} />
              </div>
              <div className="flex gap-3">
                <Button type="submit" disabled={submitting}>{submitting ? "Creating..." : "Publish Post"}</Button>
                <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-20 rounded-xl" />)}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            {posts.map((post) => (
              <div key={post.id} className="flex items-center gap-4 p-4 border-b border-warm-dark last:border-0 hover:bg-warm/50">
                <img src={post.image} alt={post.title} className="w-16 h-12 rounded-lg object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm truncate">{post.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="accent" className="text-xs">{post.category}</Badge>
                    <span className="text-xs text-text-light">{formatDate(post.date)}</span>
                  </div>
                </div>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(post.id)}>
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
