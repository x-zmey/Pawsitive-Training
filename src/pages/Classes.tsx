import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, Users, Calendar, ArrowRight, ArrowLeft, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollReveal } from "@/components/ScrollReveal";
import { getClasses, getClassBySlug, type DogClass } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";

export function ClassesList() {
  const [classes, setClasses] = useState<DogClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    getClasses().then((c) => { setClasses(c); setLoading(false); });
  }, []);

  const categories = ["all", "puppy", "pet", "competition", "specialty"];
  const filtered = filter === "all" ? classes : classes.filter((c) => c.category === filter);

  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center text-white">
            <Badge variant="secondary" className="mb-4">Our Programs</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Training Classes</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              From puppy basics to competition excellence, find the perfect class for you and your dog.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${
                  filter === cat
                    ? "bg-primary text-white"
                    : "bg-warm text-text-light hover:bg-warm-dark"
                }`}
              >
                {cat === "all" ? "All Classes" : cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Skeleton key={i} className="h-[420px] rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((cls, i) => (
                <ScrollReveal key={cls.id} delay={i * 0.08}>
                  <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                    <div className="relative overflow-hidden h-48">
                      <img src={cls.image} alt={cls.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <Badge className="absolute top-3 left-3" variant={cls.category === "competition" ? "secondary" : "default"}>
                        {cls.category}
                      </Badge>
                      <Badge className="absolute top-3 right-3" variant="warm">{cls.level}</Badge>
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <h3 className="font-heading text-xl font-semibold mb-2">{cls.title}</h3>
                      <p className="text-text-light text-sm mb-4 flex-1">{cls.description}</p>
                      <div className="flex items-center gap-4 text-sm text-text-light mb-4">
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{cls.duration}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{cls.sessions} sessions</span>
                        <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{cls.enrolled}/{cls.maxDogs}</span>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-warm-dark">
                        <span className="text-2xl font-bold text-primary">{formatCurrency(cls.price)}</span>
                        <Link to={`/classes/${cls.slug}`}>
                          <Button size="sm">View Details <ArrowRight className="w-3.5 h-3.5 ml-1" /></Button>
                        </Link>
                      </div>
                    </CardContent>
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

export function ClassDetail() {
  const { slug } = useParams();
  const [cls, setCls] = useState<DogClass | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      getClassBySlug(slug).then((c) => { setCls(c ?? null); setLoading(false); });
    }
  }, [slug]);

  if (loading) return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <Skeleton className="h-8 w-48 mb-4" />
      <Skeleton className="h-[400px] rounded-xl mb-8" />
      <Skeleton className="h-6 w-full mb-2" />
      <Skeleton className="h-6 w-3/4" />
    </div>
  );

  if (!cls) return (
    <div className="text-center py-32">
      <h2 className="text-2xl font-bold text-primary mb-4">Class Not Found</h2>
      <Link to="/classes"><Button>Back to Classes</Button></Link>
    </div>
  );

  return (
    <>
      <section className="bg-gradient-to-br from-primary-dark to-primary py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/classes" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Classes
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary">{cls.category}</Badge>
              <Badge variant="warm">{cls.level}</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{cls.title}</h1>
            <p className="text-white/80">{cls.schedule}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <img src={cls.image} alt={cls.title} className="w-full h-72 md:h-96 object-cover rounded-xl mb-8" />
              <h2 className="font-heading text-2xl font-bold text-primary mb-4">About This Class</h2>
              <p className="text-text-light leading-relaxed mb-8">{cls.longDescription}</p>

              <h3 className="font-heading text-xl font-semibold mb-4">What You'll Learn</h3>
              <ul className="space-y-3 mb-8">
                {cls.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-success shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold text-primary">{formatCurrency(cls.price)}</span>
                    <p className="text-text-light text-sm mt-1">{cls.sessions} sessions &middot; {cls.duration} each</p>
                  </div>
                  <div className="space-y-3 mb-6 text-sm">
                    <div className="flex justify-between py-2 border-b border-warm-dark">
                      <span className="text-text-light">Schedule</span>
                      <span className="font-medium">{cls.schedule}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-warm-dark">
                      <span className="text-text-light">Max Dogs</span>
                      <span className="font-medium">{cls.maxDogs}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-warm-dark">
                      <span className="text-text-light">Enrolled</span>
                      <span className="font-medium">{cls.enrolled} / {cls.maxDogs}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-text-light">Spots Left</span>
                      <span className="font-medium text-success">{cls.maxDogs - cls.enrolled}</span>
                    </div>
                  </div>
                  <Link to={`/schedule?class=${cls.id}`}>
                    <Button className="w-full" size="lg">
                      Book This Class
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
