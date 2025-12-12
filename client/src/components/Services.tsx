import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Globe, Briefcase, Smartphone, Cpu, RefreshCw, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description: "Custom, high-performance websites built with modern technologies to tell your brand's story.",
  },
  {
    icon: Briefcase,
    title: "Portfolios",
    description: "Stunning personal and professional portfolios designed to showcase your work and attract opportunities.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications that provide seamless user experiences on the go.",
  },
  {
    icon: Cpu,
    title: "Digital Solutions",
    description: "End-to-end digital transformation strategies tailored to optimize your business operations.",
  },
  {
    icon: RefreshCw,
    title: "Upgrades & Maintenance",
    description: "Keep your digital presence fresh and secure with our continuous improvement and support services.",
  },
];

export function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="services" className="py-32 relative bg-background">
      <div className="container mx-auto px-6">
        <div className="mb-20 max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Expertise</h2>
          <p className="text-muted-foreground text-lg">
            We offer a comprehensive suite of digital services designed to turn your ambitious ideas into tangible, high-impact realities.
          </p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group glass-card p-8 rounded-2xl relative overflow-hidden hover:bg-white/5 transition-colors cursor-default"
            >
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary">
                <ArrowUpRight className="w-5 h-5" />
              </div>
              
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
