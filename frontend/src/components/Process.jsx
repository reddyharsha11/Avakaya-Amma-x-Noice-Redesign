import { motion } from 'framer-motion';

export default function Process() {
  const steps = [
    { num: "01", title: "HAND-PICKED", desc: "Sourced direct from Andhra farms." },
    { num: "02", title: "SUN-DRIED", desc: "Dried perfectly under the hot sun." },
    { num: "03", title: "SESAME OIL", mixed: "Mixed with cold-pressed oils." },
    { num: "04", title: "PACKED FRESH", desc: "Sealed tight to trap the aroma." }
  ];

  return (
    <section id="story" className="py-24 bg-[var(--color-bg-warm)] text-black relative border-b-4 border-black">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="font-heading text-6xl md:text-8xl font-black uppercase tracking-tighter"
          >
            HOW IT'S <span className="text-[var(--color-secondary)] stroke-text" style={{ WebkitTextStroke: '2px black' }}>MADE</span>
          </motion.h2>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white border-4 border-black p-8 rounded-[2rem] shadow-brutal flex flex-col items-center text-center relative"
              >
                <div className="absolute -top-6 bg-[var(--color-accent)] text-black font-black text-3xl px-4 py-2 border-4 border-black shadow-brutal rounded-xl transform -rotate-6">
                  {step.num}
                </div>
                
                <h3 className="font-heading text-3xl font-black mt-8 mb-4 uppercase leading-none">{step.title}</h3>
                <p className="font-heading font-bold text-black/70 uppercase leading-tight">{step.desc || step.mixed}</p>
              </motion.div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
