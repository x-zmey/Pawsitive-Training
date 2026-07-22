import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollReveal } from "@/components/ScrollReveal";
import { getSuccessStories, type SuccessStory } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export function SuccessStories() {
  const [stories, setStories] = useState<SuccessStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    getSuccessStories().then((s) => { setStories(s); setLoading(false); });
  }, []);

  const filtered = filter === "all" ? stories : stories.filter((s) => s.category === filter);

  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center text-white">
            <Badge variant="secondary" className="mb-4">Success Stories</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Tails of Transformation</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Real dogs, real families, real results. Every story here is proof that fear-free training works.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 justify-center mb-10">
            {["all", "pet", "competition"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${
                  filter === cat ? "bg-primary text-white" : "bg-warm text-text-light hover:bg-warm-dark"
                }`}
              >
                {cat === "all" ? "All Stories" : cat === "pet" ? "Pet Training" : "Competition"}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-[300px] rounded-xl" />)}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {filtered.map((story, i) => (
                <ScrollReveal key={story.id} delay={i * 0.08}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                    <div className="grid sm:grid-cols-5 h-full">
                      <div className="sm:col-span-2 h-48 sm:h-full">
                        <img src={story.image} alt={story.dogName} className="w-full h-full object-cover" />
                      </div>
                      <CardContent className="sm:col-span-3 p-6 flex flex-col">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant={story.category === "competition" ? "secondary" : "default"}>
                            {story.category}
                          </Badge>
                          <div className="flex gap-0.5 ml-auto">
                            {[...Array(story.rating)].map((_, j) => (
                              <Star key={j} className="w-3.5 h-3.5 fill-secondary text-secondary" />
                            ))}
                          </div>
                        </div>
                        <h3 className="font-heading text-lg font-semibold mb-1">{story.title}</h3>
                        <p className="text-sm text-secondary font-medium mb-2">
                          {story.dogName} ({story.breed}) &middot; {story.ownerName}
                        </p>
                        <p className="text-text-light text-sm leading-relaxed flex-1">{story.story}</p>
                        <p className="text-xs text-text-light mt-3">{formatDate(story.date)}</p>
                      </CardContent>
                    </div>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
