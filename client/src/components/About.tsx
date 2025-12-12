import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          <div>
            <span className="text-primary font-medium tracking-wide uppercase text-sm mb-4 block">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              Crafting Digital Excellence for Visionaries
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              At EzuraArc, we believe that every great reality starts with a dream. Our mission is to provide the technological foundation and creative spark needed to bring those dreams to life.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We are a team of passionate developers, designers, and strategists committed to pushing the boundaries of what's possible on the web. Whether it's a simple portfolio or a complex digital ecosystem, we approach every project with craftsmanship and care.
            </p>

            <div className="space-y-4">
              {[
                "Client-Centric Approach",
                "Cutting-Edge Technology",
                "Design-Driven Development",
                "Scalable Solutions"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-secondary w-5 h-5" />
                  <span className="text-white font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden glass-card p-1">
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-gray-800 to-black relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-60 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="text-4xl font-bold text-white mb-2">100+</div>
                  <div className="text-muted-foreground">Projects Delivered Successfully</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
