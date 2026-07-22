import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollReveal } from "@/components/ScrollReveal";
import { getBlogPosts, type BlogPost } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export function BlogList() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlogPosts().then((p) => { setPosts(p); setLoading(false); });
  }, []);

  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center text-white">
            <Badge variant="secondary" className="mb-4">Blog</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Training Tips & Insights</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Expert advice on dog training, behavior, and building the best relationship with your four-legged companion.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="space-y-8">
              <Skeleton className="h-[400px] rounded-xl" />
              <div className="grid md:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => <Skeleton key={i} className="h-[350px] rounded-xl" />)}
              </div>
            </div>
          ) : (
            <>
              {/* Featured Post */}
              {featured && (
                <ScrollReveal>
                  <Link to={`/blog/${featured.slug}`}>
                    <Card className="overflow-hidden mb-12 group hover:shadow-xl transition-all">
                      <div className="grid md:grid-cols-2">
                        <div className="h-64 md:h-auto overflow-hidden">
                          <img
                            src={featured.image}
                            alt={featured.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <CardContent className="p-8 flex flex-col justify-center">
                          <div className="flex items-center gap-2 mb-3">
                            <Badge variant="accent">{featured.category}</Badge>
                            <span className="text-text-light text-sm flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />{featured.readTime} min read
                            </span>
                          </div>
                          <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                            {featured.title}
                          </h2>
                          <p className="text-text-light leading-relaxed mb-4">{featured.excerpt}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-text-light">{featured.author} &middot; {formatDate(featured.date)}</span>
                            <span className="text-primary font-medium text-sm flex items-center gap-1 group-hover:text-secondary transition-colors">
                              Read More <ArrowRight className="w-4 h-4" />
                            </span>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  </Link>
                </ScrollReveal>
              )}

              {/* Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {rest.map((post, i) => (
                  <ScrollReveal key={post.id} delay={i * 0.08}>
                    <Link to={`/blog/${post.slug}`}>
                      <Card className="overflow-hidden h-full group hover:shadow-lg transition-all flex flex-col">
                        <div className="h-48 overflow-hidden">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <CardContent className="p-6 flex-1 flex flex-col">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="accent" className="text-xs">{post.category}</Badge>
                            <span className="text-text-light text-xs flex items-center gap-1">
                              <Clock className="w-3 h-3" />{post.readTime} min
                            </span>
                          </div>
                          <h3 className="font-heading text-lg font-semibold mb-2 group-hover:text-secondary transition-colors flex-1">
                            {post.title}
                          </h3>
                          <p className="text-text-light text-sm line-clamp-2 mb-3">{post.excerpt}</p>
                          <span className="text-xs text-text-light">{formatDate(post.date)}</span>
                        </CardContent>
                      </Card>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
