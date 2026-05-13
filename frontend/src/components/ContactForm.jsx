import { useState } from 'react';
import axios from 'axios';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    pickle: 'Avakaya (Raw Mango)',
    quantity: '500g',
    message: ''
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const submitData = new URLSearchParams(new FormData(e.target)).toString();
    try {
      await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: submitData,
      });
      setStatus('HECK YES! WE GOT IT.');
      setFormData({ name: '', phone: '', city: '', pickle: 'Avakaya (Raw Mango)', quantity: '500g', message: '' });
    } catch (error) {
      setStatus('OOPS. SOMETHING BROKE. TRY WHATSAPP.');
    }
  };

  const handleWhatsApp = () => {
    const text = `Hi Avakaya Amma! I want to order:\nPickle: ${formData.pickle}\nQuantity: ${formData.quantity}\nName: ${formData.name}\nCity: ${formData.city}`;
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-[var(--color-bg-warm)] border-b-4 border-black">
      <div className="container mx-auto px-4">
        
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
          
          {/* Text Side */}
          <div className="md:w-1/2 flex flex-col justify-center">
            <h2 className="font-heading text-6xl md:text-8xl font-black uppercase tracking-tighter text-black leading-[0.9] mb-8">
              DON'T BE <span className="text-[var(--color-secondary)] stroke-text" style={{ WebkitTextStroke: '2px black' }}>SHY.</span><br/>SAY HI!
            </h2>
            <div className="space-y-4">
              <div className="bg-[var(--color-accent)] border-4 border-black p-4 rounded-2xl shadow-brutal inline-block">
                <span className="font-heading font-black text-2xl uppercase">📞 +91 99999 99999</span>
              </div>
              <br/>
              <div className="bg-white border-4 border-black p-4 rounded-2xl shadow-brutal inline-block">
                <span className="font-heading font-black text-2xl uppercase">📧 HELLO@AVAKAYAAMMA.IN</span>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div id="order" className="md:w-1/2 bg-[var(--color-secondary)] border-4 border-black p-8 md:p-12 rounded-[2rem] shadow-brutal">
            <h3 className="font-heading text-4xl font-black text-white mb-8 uppercase stroke-text" style={{ WebkitTextStroke: '1px black', textShadow: '3px 3px 0px black' }}>
              GRAB YOUR JAR
            </h3>
            
            <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit} className="space-y-6">
              <input type="hidden" name="form-name" value="contact" />
              <p style={{ display: 'none' }}>
                <label>
                  Don't fill this out: <input name="bot-field" />
                </label>
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input 
                  type="text" name="name" placeholder="NAME" required
                  value={formData.name} onChange={handleChange}
                  className="w-full bg-white border-4 border-black p-4 rounded-xl font-heading font-black text-lg uppercase placeholder:text-black/30 focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)] shadow-brutal"
                />
                <input 
                  type="text" name="phone" placeholder="PHONE" required
                  value={formData.phone} onChange={handleChange}
                  className="w-full bg-white border-4 border-black p-4 rounded-xl font-heading font-black text-lg uppercase placeholder:text-black/30 focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)] shadow-brutal"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input 
                  type="text" name="city" placeholder="CITY" required
                  value={formData.city} onChange={handleChange}
                  className="w-full bg-white border-4 border-black p-4 rounded-xl font-heading font-black text-lg uppercase placeholder:text-black/30 focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)] shadow-brutal"
                />
                <div className="flex gap-2">
                  <select 
                    name="pickle" 
                    value={formData.pickle} onChange={handleChange}
                    className="w-2/3 bg-white border-4 border-black p-4 rounded-xl font-heading font-black text-sm uppercase focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)] shadow-brutal"
                  >
                    <option>RAW MANGO</option>
                    <option>GONGURA CHICKEN</option>
                    <option>LEMON PICKLE</option>
                    <option>TOMATO PICKLE</option>
                  </select>
                  <select 
                    name="quantity" 
                    value={formData.quantity} onChange={handleChange}
                    className="w-1/3 bg-white border-4 border-black p-4 rounded-xl font-heading font-black text-sm uppercase focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)] shadow-brutal"
                  >
                    <option>250G</option>
                    <option>500G</option>
                    <option>1KG</option>
                  </select>
                </div>
              </div>

              <textarea 
                name="message" placeholder="NOTES?" rows="3"
                value={formData.message} onChange={handleChange}
                className="w-full bg-white border-4 border-black p-4 rounded-xl font-heading font-black text-lg uppercase placeholder:text-black/30 focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)] shadow-brutal"
              ></textarea>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button 
                  type="submit"
                  className="flex-1 bg-[var(--color-primary)] text-white border-4 border-black p-4 rounded-xl font-heading font-black text-2xl uppercase hover:-translate-y-1 shadow-brutal transition-transform"
                >
                  SUBMIT
                </button>
                <button 
                  type="button"
                  onClick={handleWhatsApp}
                  className="flex-1 bg-[#25D366] text-black border-4 border-black p-4 rounded-xl font-heading font-black text-2xl uppercase hover:-translate-y-1 shadow-brutal transition-transform flex justify-center items-center gap-2"
                >
                  WHATSAPP ⚡
                </button>
              </div>
              
              {status && <p className="text-center font-heading font-black text-[var(--color-accent)] text-2xl mt-4 uppercase stroke-text" style={{ WebkitTextStroke: '1px black' }}>{status}</p>}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
