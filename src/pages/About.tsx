import { motion } from "framer-motion";
import { Award, BookOpen, Heart, GraduationCap, Shield, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Link } from "react-router-dom";

export function About() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-dark to-primary py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <Badge variant="secondary" className="mb-4">About Us</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Meet Dr. Emily Hartwell</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              CPDT-KA, KPA CTP, Fear Free Certified Professional
            </p>
          </motion.div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=700&fit=crop"
                  alt="Dr. Emily Hartwell with a dog"
                  className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-secondary text-white rounded-xl p-5 shadow-xl">
                  <p className="text-3xl font-bold">15+</p>
                  <p className="text-sm">Years of Experience</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div>
                <Badge variant="accent" className="mb-4">My Story</Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                  A Lifelong Passion for Dogs
                </h2>
                <div className="space-y-4 text-text-light leading-relaxed">
                  <p>
                    My journey into dog training began with a fearful rescue Labrador named Max.
                    Traditional trainers told me he needed a "firm hand," but something about that
                    approach never sat right with me. I went searching for a better way and discovered
                    the science of positive reinforcement.
                  </p>
                  <p>
                    After earning my doctorate in Animal Behavior from Oregon State University, I
                    became one of the first trainers in the Pacific Northwest to achieve both CPDT-KA
                    and Karen Pryor Academy certifications. I founded Pawsitive Training in 2011
                    with a simple mission: prove that kindness and science produce better results than
                    force and fear.
                  </p>
                  <p>
                    Fifteen years later, I've trained over 500 dogs, helped dozens earn AKC obedience
                    and rally titles, and watched countless families fall in love with their dogs all
                    over again. Max, by the way, went on to earn his CDX and became a certified
                    therapy dog. He's retired now, but he still comes to class as the unofficial
                    greeter.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 md:py-24 bg-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Badge variant="accent" className="mb-4">Credentials</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Education & Certifications
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: GraduationCap,
                title: "Doctorate in Animal Behavior",
                subtitle: "Oregon State University",
                desc: "Specialized in canine cognition and learning theory with a focus on fear responses in domestic dogs.",
              },
              {
                icon: Award,
                title: "CPDT-KA Certified",
                subtitle: "Certification Council for Professional Dog Trainers",
                desc: "The gold standard in professional dog training certification, requiring 300+ hours of training experience.",
              },
              {
                icon: BookOpen,
                title: "Karen Pryor Academy Graduate",
                subtitle: "Certified Training Partner",
                desc: "Completed the rigorous KPA Professional program in applied animal behavior and clicker training.",
              },
              {
                icon: Shield,
                title: "Fear Free Certified",
                subtitle: "Fear Free Pets",
                desc: "Trained in reducing fear, anxiety, and stress in pets during training and handling.",
              },
              {
                icon: Users,
                title: "AKC Evaluator",
                subtitle: "American Kennel Club",
                desc: "Certified to administer the AKC Canine Good Citizen and AKC Trick Dog evaluations.",
              },
              {
                icon: Heart,
                title: "IAABC Member",
                subtitle: "International Association of Animal Behavior Consultants",
                desc: "Active member contributing to the advancement of science-based animal behavior practices.",
              },
            ].map((cred, i) => (
              <ScrollReveal key={cred.title} delay={i * 0.1}>
                <Card className="h-full hover:shadow-lg transition-shadow group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/10 transition-colors">
                      <cred.icon className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold mb-1">{cred.title}</h3>
                    <p className="text-secondary text-sm font-medium mb-2">{cred.subtitle}</p>
                    <p className="text-text-light text-sm">{cred.desc}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div>
                <Badge variant="accent" className="mb-4">Philosophy</Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                  Training Built on Trust
                </h2>
                <div className="space-y-4 text-text-light leading-relaxed">
                  <p>
                    I believe every dog deserves to feel safe during training. Fear and pain have no
                    place in the learning process. When dogs feel secure, they learn faster, retain
                    behaviors longer, and develop a genuine enthusiasm for working with their humans.
                  </p>
                  <p>My training philosophy rests on four pillars:</p>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  {[
                    { title: "Science First", desc: "Every technique grounded in behavioral science" },
                    { title: "Individual Focus", desc: "Customized approach for every dog" },
                    { title: "Family Involvement", desc: "The whole family learns together" },
                    { title: "Lifelong Learning", desc: "Training doesn't end when class does" },
                  ].map((pillar) => (
                    <div key={pillar.title} className="p-4 rounded-xl bg-warm">
                      <h4 className="font-heading font-semibold text-primary mb-1">{pillar.title}</h4>
                      <p className="text-text-light text-sm">{pillar.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <img
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&h=500&fit=crop"
                alt="Dogs playing together"
                className="rounded-2xl shadow-xl w-full h-[450px] object-cover"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-secondary to-secondary-light">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Work Together</h2>
            <p className="text-white/90 text-lg mb-8">
              Ready to start your dog's training journey? I'd love to meet you and your pup.
            </p>
            <Link to="/schedule">
              <Button size="xl" className="bg-white text-secondary hover:bg-white/90">
                Schedule a Consultation
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
