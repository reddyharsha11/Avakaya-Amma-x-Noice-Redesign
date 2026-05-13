import { Leaf, ShieldCheck, Truck, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Features() {
  const features = [
    {
      icon: <Leaf size={48} strokeWidth={2.5} className="text-black" />,
      title: "NO NASTIES",
      desc: "Zero preservatives. Just pure, natural goodness."
    },
    {
      icon: <ShieldCheck size={48} strokeWidth={2.5} className="text-black" />,
      title: "AMMA'S RECIPE",
      desc: "Passed down generations. 100% authentic."
    },
    {
      icon: <Truck size={48} strokeWidth={2.5} className="text-black" />,
      title: "PAN INDIA",
      desc: "Delivered fresh to your doorstep everywhere."
    },
    {
      icon: <Flame size={48} strokeWidth={2.5} className="text-black" />,
      title: "SPICE KICK",
      desc: "Real Guntur chillies for that freakin' fire."
    }
  ];

  return (
    <section className="py-24 bg-[var(--color-primary)] border-b-4 border-black relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-8 bg-[var(--color-bg-warm)] rounded-2xl border-4 border-black shadow-brutal hover:shadow-brutal-hover transition-all"
            >
              <div className="mb-6 bg-[var(--color-accent)] w-24 h-24 rounded-full border-4 border-black flex items-center justify-center shadow-brutal">
                {feature.icon}
              </div>
              <h4 className="font-heading font-black text-black text-2xl uppercase mb-3">{feature.title}</h4>
              <p className="font-heading font-bold text-black/70 text-lg uppercase leading-tight">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
