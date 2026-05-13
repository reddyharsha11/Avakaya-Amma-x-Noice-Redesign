import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section 
      ref={ref}
      id="home" 
      className="relative min-h-[90vh] bg-[var(--color-bg-warm)] overflow-hidden flex flex-col justify-center border-b-4 border-black"
    >
      <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
        
        <motion.div style={{ y: textY }} className="relative z-0 mt-10 md:mt-0">
          <h1 className="font-heading text-7xl md:text-[150px] font-black uppercase leading-[0.85] tracking-tighter text-black flex flex-col items-center">
            <span>FREAKIN'</span>
            <span className="text-[var(--color-primary)] stroke-text" style={{ WebkitTextStroke: '3px #111' }}>FRESH</span>
            <span>PICKLES</span>
          </h1>
          <p className="font-heading font-bold text-xl md:text-3xl mt-6 uppercase tracking-wide bg-black text-white inline-block px-4 py-2 -rotate-2">
            100% Authentic Andhra Recipes
          </p>
        </motion.div>

        {/* Hero Image / Illustration */}
        <motion.div 
          style={{ y: imageY }}
          className="relative z-10 -mt-10 md:-mt-32 max-w-[600px] mx-auto pointer-events-none"
        >
          {/* We use a placeholder since we don't have a specific jar image, but we style it boldly */}
          <div className="relative">
            <div className="absolute inset-0 bg-[var(--color-accent)] rounded-full blur-[100px] opacity-50"></div>
            <img 
              src="https://images.unsplash.com/photo-1627308595229-7830f5c95936?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Fresh Pickles" 
              className="relative z-10 w-full h-auto object-cover rounded-[40px] border-4 border-black shadow-brutal rotate-3"
              style={{ clipPath: 'polygon(5% 0%, 100% 5%, 95% 100%, 0% 95%)' }}
            />
            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 bg-[var(--color-accent)] border-4 border-black rounded-full w-32 h-32 flex items-center justify-center shadow-brutal z-20"
            >
              <span className="font-heading font-black text-2xl text-center leading-none uppercase -rotate-12">No<br/>BS</span>
            </motion.div>
            <motion.div 
              animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute -bottom-5 -left-10 bg-[var(--color-secondary)] text-white border-4 border-black rounded-full w-28 h-28 flex items-center justify-center shadow-brutal z-20"
            >
              <span className="font-heading font-black text-xl text-center leading-none uppercase rotate-12">100%<br/>Veg</span>
            </motion.div>
          </div>
        </motion.div>

        <div className="relative z-20 mt-16 pb-16 flex flex-col sm:flex-row gap-6 justify-center items-center w-full">
          <a 
            href="#pickles"
            className="w-full sm:w-auto bg-[var(--color-primary)] text-white border-4 border-black px-12 py-5 rounded-full font-heading font-black text-2xl uppercase hover:-translate-y-2 shadow-brutal transition-all text-center"
          >
            Shop Now
          </a>
          <a 
            href="#story"
            className="w-full sm:w-auto bg-[var(--color-accent)] text-black border-4 border-black px-12 py-5 rounded-full font-heading font-black text-2xl uppercase hover:-translate-y-2 shadow-brutal transition-all text-center"
          >
            Our Story
          </a>
        </div>

      </div>
    </section>
  );
}
