import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, ArrowLeft, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getBlogPostBySlug, type BlogPost } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      getBlogPostBySlug(slug).then((p) => { setPost(p ?? null); setLoading(false); });
    }
  }, [slug]);

  if (loading) return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <Skeleton className="h-8 w-64 mb-4" />
      <Skeleton className="h-[400px] rounded-xl mb-8" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-3/4 mb-2" />
      <Skeleton className="h-4 w-5/6" />
    </div>
  );

  if (!post) return (
    <div className="text-center py-32">
      <h2 className="text-2xl font-bold text-primary mb-4">Post Not Found</h2>
      <Link to="/blog"><Button>Back to Blog</Button></Link>
    </div>
  );

  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/blog" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="secondary">{post.category}</Badge>
              <span className="text-white/70 text-sm flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />{post.readTime} min read
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{post.title}</h1>
            <p className="text-white/70 text-sm">
              By {post.author} &middot; {formatDate(post.date)}
            </p>
          </motion.div>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <img src={post.image} alt={post.title} className="w-full h-64 md:h-96 object-cover rounded-xl mb-10" />

          <div className="prose prose-lg max-w-none">
            {post.content.split("\n").map((paragraph, i) => {
              const trimmed = paragraph.trim();
              if (!trimmed) return null;
              if (trimmed.startsWith("## ")) {
                return <h2 key={i} className="font-heading text-2xl font-bold text-primary mt-10 mb-4">{trimmed.replace("## ", "")}</h2>;
              }
              if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
                return <p key={i} className="font-semibold text-primary mt-6 mb-2">{trimmed.replace(/\*\*/g, "")}</p>;
              }
              if (trimmed.startsWith("- ")) {
                return <li key={i} className="text-text-light leading-relaxed ml-6 list-disc">{trimmed.replace("- ", "")}</li>;
              }
              if (/^\d+\.\s/.test(trimmed)) {
                return <li key={i} className="text-text-light leading-relaxed ml-6 list-decimal">{trimmed.replace(/^\d+\.\s/, "")}</li>;
              }
              return <p key={i} className="text-text-light leading-relaxed mb-4">{trimmed}</p>;
            })}
          </div>

          <div className="mt-10 pt-8 border-t border-warm-dark">
            <div className="flex items-center gap-2 flex-wrap">
              <Tag className="w-4 h-4 text-text-light" />
              {post.tags.map((tag) => (
                <Badge key={tag} variant="warm" className="text-xs">{tag}</Badge>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
