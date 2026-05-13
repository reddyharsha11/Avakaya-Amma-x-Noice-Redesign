import { motion } from 'framer-motion';

export default function Testimonials() {
  const reviews = [
    { name: "PRIYA R.", city: "HYDERABAD", text: "Reminds me of my grandmother's avakaya. The authentic spice is just amazing!" },
    { name: "RAHUL S.", city: "BENGALURU", text: "Best Gongura chicken pickle I've ever tasted outside of Andhra." },
    { name: "KAVYA T.", city: "VIJAYAWADA", text: "The lemon pickle has that perfect tangy hit. Freakin' delicious!" }
  ];

  return (
    <section className="py-24 bg-[var(--color-primary)] text-white relative border-b-4 border-black overflow-hidden">
      
      {/* Background Text Pattern */}
      <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none overflow-hidden">
        <h2 className="font-heading text-[300px] font-black leading-none uppercase text-black whitespace-nowrap">YUM YUM</h2>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="font-heading text-6xl md:text-8xl text-black font-black uppercase tracking-tighter"
          >
            PEOPLE <span className="text-white stroke-text" style={{ WebkitTextStroke: '2px black' }}>LOVE US</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-[var(--color-accent)] p-8 rounded-[2rem] border-4 border-black shadow-brutal relative"
            >
              {/* Quote Icon */}
              <div className="text-8xl text-black absolute top-0 left-4 font-serif leading-none opacity-20">"</div>
              
              <p className="font-heading font-black text-black text-2xl uppercase mb-8 relative z-10 pt-6">"{review.text}"</p>
              
              <div className="flex flex-col border-t-4 border-black pt-4">
                <span className="font-heading font-black text-xl text-black">{review.name}</span>
                <span className="font-heading font-bold text-sm text-black/70">{review.city}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
