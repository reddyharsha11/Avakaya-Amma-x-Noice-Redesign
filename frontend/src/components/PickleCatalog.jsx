import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { ShoppingBag } from 'lucide-react';

export default function PickleCatalog() {
  const [pickles, setPickles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => {
        setPickles(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching pickles:", err);
        setPickles([]); 
        setLoading(false);
      });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="pickles" className="py-24 bg-[var(--color-secondary)] relative border-b-4 border-black overflow-hidden">
      
      {/* Wavy Top SVG */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,121.32,198.71,115.54,238.45,112.15,280.4,104.5,321.39,56.44Z" fill="#FFF8E7"></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 mt-10 relative z-10">
        
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="font-heading text-6xl md:text-8xl text-white font-black uppercase tracking-tighter stroke-text"
            style={{ WebkitTextStroke: '2px black', textShadow: '4px 4px 0px black' }}
          >
            THE STUFF
          </motion.h2>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-20 w-20 border-t-8 border-b-8 border-white"></div>
          </div>
        ) : (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
          >
            {pickles.map((pickle, idx) => {
              const bgColors = ['bg-[#FFD600]', 'bg-[#FF5E14]', 'bg-[#00D150]', 'bg-[#FF90E8]', 'bg-[#00E5FF]', 'bg-white'];
              const bgColor = bgColors[idx % bgColors.length];

              return (
                <motion.div 
                  key={pickle.id}
                  variants={cardVariants}
                  className={`${bgColor} rounded-[32px] border-4 border-black shadow-brutal p-6 relative group flex flex-col mt-16`}
                >
                  
                  {/* Pop-out Image */}
                  <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full border-4 border-black overflow-hidden shadow-brutal bg-white group-hover:scale-110 transition-transform duration-300 z-20">
                    <img 
                      src={pickle.image} 
                      alt={pickle.nameEn} 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="pt-28 flex flex-col flex-grow text-center">
                    <h3 className="font-heading text-4xl font-black text-black uppercase leading-tight mb-2">{pickle.nameEn}</h3>
                    <p className="font-heading text-black/80 font-bold uppercase tracking-widest text-sm mb-6">{pickle.description}</p>
                    
                    <div className="mb-6 flex-grow">
                      <div className="flex justify-center gap-2 mb-4">
                        {Array.from({length: pickle.spicyLevel}).map((_, i) => <span key={i} className="text-2xl">🌶️</span>)}
                      </div>
                      <div className="flex justify-center gap-2">
                        {Object.keys(pickle.prices).map((weight) => (
                          <button key={weight} className="py-2 px-3 border-2 border-black rounded-lg text-sm font-black uppercase bg-white/50 hover:bg-black hover:text-white transition-colors">
                            {weight}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-auto border-t-4 border-black pt-4">
                      <div className="text-4xl font-black text-black">
                        ₹{pickle.prices['250g']}
                      </div>
                      <button className="bg-black text-white p-3 rounded-xl hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] transition-all">
                        <ShoppingBag size={24} strokeWidth={2.5} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
