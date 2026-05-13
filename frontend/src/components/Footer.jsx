export default function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="container mx-auto px-4 text-center">
        
        <div className="mb-12">
          <h2 className="font-heading text-6xl md:text-8xl font-black text-white uppercase tracking-tighter mb-4">
            AVAKAYA<span className="text-[var(--color-primary)]">AMMA</span>
          </h2>
          <p className="font-heading font-black tracking-[0.2em] text-xl text-[var(--color-accent)] uppercase">EST. 2010</p>
        </div>

        <div className="flex justify-center gap-6 mb-16">
          {/* Instagram SVG */}
          <a href="#" className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] hover:text-black hover:-translate-y-1 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          {/* Facebook SVG */}
          <a href="#" className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-black hover:-translate-y-1 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
          </a>
          {/* YouTube SVG */}
          <a href="#" className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center hover:bg-[#FF0000] hover:border-[#FF0000] hover:text-black hover:-translate-y-1 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
          </a>
        </div>

        <div className="border-t-4 border-white/20 pt-8 font-heading font-bold text-lg text-white/50 uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} AVAKAYA AMMA PICKLES. ALL RIGHTS RESERVED.</p>
          <p className="mt-4 text-sm text-[var(--color-primary)]">MADE WITH 🔥 IN ANDHRA PRADESH</p>
        </div>

      </div>
    </footer>
  );
}
