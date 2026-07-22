import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, Heart, Award, Shield, Star, Users, Trophy, ChevronLeft, ChevronRight, CheckCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/ScrollReveal";
import { getClasses, getTestimonials, type DogClass, type Testimonial } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

export function Home() {
  const [classes, setClasses] = useState<DogClass[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);

  useEffect(() => {
    Promise.all([getClasses(), getTestimonials()]).then(([c, t]) => {
      setClasses(c);
      setTestimonials(t);
      setLoading(false);
    });
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-light min-h-[90vh] flex items-center">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1920&h=1080&fit=crop"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 to-primary/70" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Badge variant="secondary" className="mb-6 text-sm px-4 py-1.5">
                <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                Fear-Free Certified Trainer
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Train with{" "}
                <span className="text-secondary">Kindness,</span>
                <br />
                Achieve with{" "}
                <span className="text-accent">Confidence</span>
              </h1>
              <p className="text-lg text-white/80 mb-8 max-w-lg leading-relaxed">
                Science-based, fear-free dog training for family pets and competition champions.
                Building the bond between you and your best friend since 2011.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/schedule">
                  <Button size="xl" variant="secondary" className="w-full sm:w-auto">
                    Book Your First Class
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/classes">
                  <Button size="xl" variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 hover:text-white">
                    Explore Programs
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="hidden lg:block"
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=700&fit=crop"
                  alt="Happy dog during training session"
                  className="rounded-2xl shadow-2xl object-cover w-full h-[500px]"
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-success" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">500+</p>
                      <p className="text-text-light text-sm">Dogs Trained</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-xl">
                  <div className="flex items-center gap-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-sm font-medium mt-1">4.9 / 5 Rating</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-warm-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "15+", label: "Years Experience", icon: Award },
              { number: "500+", label: "Dogs Trained", icon: Heart },
              { number: "50+", label: "Competition Titles", icon: Trophy },
              { number: "100%", label: "Fear-Free Methods", icon: Shield },
            ].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <stat.icon className="w-8 h-8 text-secondary mx-auto mb-2" />
                  <p className="text-2xl md:text-3xl font-bold text-primary font-heading">{stat.number}</p>
                  <p className="text-sm text-text-light mt-1">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features / Why Choose Us */}
      <section className="py-16 md:py-24 bg-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Badge variant="accent" className="mb-4">Our Approach</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Why Fear-Free Training?
              </h2>
              <p className="text-text-light leading-relaxed">
                Modern science proves that dogs learn best when they feel safe. Our methods build
                trust, strengthen your bond, and produce reliable results that last a lifetime.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Builds Trust & Bond",
                description: "When your dog feels safe, they actively want to work with you. Positive reinforcement creates a partnership based on mutual respect, not fear.",
              },
              {
                icon: Shield,
                title: "Science-Backed Methods",
                description: "Our techniques are grounded in behavioral science and learning theory. No dominance myths, no outdated methods — just what actually works.",
              },
              {
                icon: Award,
                title: "Proven in Competition",
                description: "Our students consistently earn high scores in AKC obedience, rally, and scent work trials. Joyful dogs make precise, enthusiastic competitors.",
              },
            ].map((feature, i) => (
              <ScrollReveal key={feature.title} delay={i * 0.15}>
                <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-transparent bg-white group">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-secondary/10 transition-colors">
                      <feature.icon className="w-7 h-7 text-primary group-hover:text-secondary transition-colors" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-text-light leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Badge variant="accent" className="mb-4">Getting Started</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                How It Works
              </h2>
              <p className="text-text-light">
                Getting started is easy. In just four steps, you and your dog will be on the path to a better relationship.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Choose Your Class", desc: "Browse our programs and find the perfect fit for your dog's age, needs, and your goals." },
              { step: "02", title: "Book Online", desc: "Reserve your spot with our easy scheduling system. Choose your preferred date and time." },
              { step: "03", title: "Meet & Greet", desc: "We'll do a quick evaluation to understand your dog's personality and customize the approach." },
              { step: "04", title: "Start Training", desc: "Watch your dog transform with fear-free methods that build confidence and lasting skills." },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 0.12}>
                <div className="text-center group">
                  <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mx-auto mb-5 group-hover:bg-secondary transition-colors duration-300">
                    {item.step}
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-text-light text-sm leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Classes */}
      <section className="py-16 md:py-24 bg-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
              <div>
                <Badge variant="accent" className="mb-4">Programs</Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-primary">Popular Classes</h2>
              </div>
              <Link to="/classes">
                <Button variant="outline">
                  View All Classes <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[400px] rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {classes.slice(0, 3).map((cls, i) => (
                <ScrollReveal key={cls.id} delay={i * 0.1}>
                  <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                    <div className="relative overflow-hidden h-52">
                      <img
                        src={cls.image}
                        alt={cls.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <Badge className="absolute top-3 left-3" variant={cls.category === "competition" ? "secondary" : "default"}>
                        {cls.category}
                      </Badge>
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <h3 className="font-heading text-xl font-semibold mb-2">{cls.title}</h3>
                      <p className="text-text-light text-sm mb-4 flex-1">{cls.description}</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-bold text-primary">{formatCurrency(cls.price)}</span>
                          <span className="text-text-light text-sm ml-1">/ {cls.sessions} sessions</span>
                        </div>
                        <Link to={`/classes/${cls.slug}`}>
                          <Button size="sm">Details</Button>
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

      {/* Testimonials Carousel */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Badge variant="accent" className="mb-4">Testimonials</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                What Our Clients Say
              </h2>
              <p className="text-text-light">
                Real stories from real dog owners who've experienced the Pawsitive difference.
              </p>
            </div>
          </ScrollReveal>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[250px] rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="relative">
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex gap-6">
                  {testimonials.map((t) => (
                    <div key={t.id} className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0">
                      <Card className="h-full bg-warm border-transparent">
                        <CardContent className="p-6">
                          <div className="flex gap-1 mb-4">
                            {[...Array(t.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                            ))}
                          </div>
                          <p className="text-text leading-relaxed mb-5 italic">"{t.text}"</p>
                          <div className="flex items-center gap-3">
                            <img
                              src={t.image}
                              alt={t.dogName}
                              className="w-11 h-11 rounded-full object-cover"
                            />
                            <div>
                              <p className="font-semibold text-sm">{t.name}</p>
                              <p className="text-text-light text-xs">Owner of {t.dogName}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center gap-3 mt-8">
                <button
                  onClick={() => emblaApi?.scrollPrev()}
                  className="w-10 h-10 rounded-full border border-warm-dark flex items-center justify-center hover:bg-warm transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => emblaApi?.scrollNext()}
                  className="w-10 h-10 rounded-full border border-warm-dark flex items-center justify-center hover:bg-warm transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 md:py-24 bg-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Badge variant="accent" className="mb-4">Pricing</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Transparent Pricing
              </h2>
              <p className="text-text-light">
                Invest in your dog's future. Every class includes personalized attention, take-home materials, and ongoing email support.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Group Classes",
                price: "175",
                period: "from",
                description: "Small-group instruction with personalized feedback",
                features: ["6-12 session programs", "Max 8 dogs per class", "Take-home guides", "Email support", "Progress reports"],
                popular: false,
              },
              {
                title: "Private Training",
                price: "125",
                period: "per session",
                description: "One-on-one attention for your specific goals",
                features: ["Customized curriculum", "In-home or facility", "Flexible scheduling", "Video homework reviews", "Behavior modification"],
                popular: true,
              },
              {
                title: "Competition Package",
                price: "295",
                period: "from",
                description: "Structured programs for competitive obedience",
                features: ["10-12 session courses", "Ring simulation", "Match preparation", "Video analysis", "Trial day support"],
                popular: false,
              },
            ].map((plan, i) => (
              <ScrollReveal key={plan.title} delay={i * 0.1}>
                <Card className={`h-full relative ${plan.popular ? "border-2 border-secondary shadow-lg scale-[1.02]" : ""}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge variant="secondary" className="px-4">Most Popular</Badge>
                    </div>
                  )}
                  <CardContent className="p-8">
                    <h3 className="font-heading text-xl font-semibold mb-2">{plan.title}</h3>
                    <p className="text-text-light text-sm mb-5">{plan.description}</p>
                    <div className="mb-6">
                      <span className="text-text-light text-sm">{plan.period} </span>
                      <span className="text-4xl font-bold text-primary">${plan.price}</span>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-sm">
                          <CheckCircle className="w-4 h-4 text-success shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link to="/schedule">
                      <Button className="w-full" variant={plan.popular ? "secondary" : "default"}>
                        Get Started
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <Badge variant="accent" className="mb-4">FAQ</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Frequently Asked Questions
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {[
              { q: "What does 'fear-free' training mean?", a: "Fear-free training means we never use pain, intimidation, or fear as training tools. Instead, we use positive reinforcement — rewarding behaviors we want to see more of. This approach is backed by decades of behavioral science and produces dogs who are confident, happy, and eager to learn." },
              { q: "What age can my puppy start training?", a: "Puppies can start as early as 8 weeks old! Our Puppy Foundations class is designed for puppies 8-16 weeks and focuses on socialization and basic manners during the critical developmental window." },
              { q: "Do you train all breeds?", a: "Absolutely! We welcome all breeds, sizes, and mixes. Every dog can learn with positive methods, and we tailor our approach to each dog's individual temperament and learning style." },
              { q: "What if my dog is reactive or aggressive?", a: "We have specific programs for reactive dogs, and we also offer private sessions for dogs with more serious behavior concerns. We never judge — we're here to help, and we've seen tremendous transformations." },
              { q: "How long does it take to see results?", a: "Most owners see noticeable improvement within the first few sessions. However, lasting change requires consistency at home. We provide detailed homework and support between classes to keep progress on track." },
              { q: "Do you offer competition training?", a: "Yes! We offer classes for AKC obedience, rally, and scent work at all levels from Novice through Utility. Our competition students consistently earn titles and high scores using 100% positive methods." },
            ].map((faq, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <FAQItem question={faq.q} answer={faq.a} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary-dark to-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1920&h=600&fit=crop"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your Training Journey?
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
              Book a class today and discover how fear-free training can transform your
              relationship with your dog. Your first consultation is always free.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/schedule">
                <Button size="xl" variant="secondary">
                  Book a Free Consultation
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="xl" variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:text-white">
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-warm-dark rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-warm/50 transition-colors"
      >
        <span className="font-medium pr-4">{question}</span>
        <Users className={`w-5 h-5 text-primary shrink-0 transition-transform ${open ? "rotate-45" : ""}`} />
      </button>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="px-5 pb-5"
        >
          <p className="text-text-light leading-relaxed">{answer}</p>
        </motion.div>
      )}
    </div>
  );
}
