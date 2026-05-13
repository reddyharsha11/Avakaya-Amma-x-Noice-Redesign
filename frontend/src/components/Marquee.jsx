export default function Marquee() {
  const items = [
    "100% NATURAL",
    "NO PRESERVATIVES",
    "ANDHRA PRADESH MADE",
    "PAN INDIA DELIVERY",
    "SPICY AS HELL",
    // Duplicate for smooth infinite scroll
    "100% NATURAL",
    "NO PRESERVATIVES",
    "ANDHRA PRADESH MADE",
    "PAN INDIA DELIVERY",
    "SPICY AS HELL"
  ];

  return (
    <div className="bg-[var(--color-primary)] text-black py-4 overflow-hidden relative border-b-4 border-black border-t-4">
      <div className="flex whitespace-nowrap animate-marquee">
        {items.map((item, index) => (
          <div key={index} className="flex items-center mx-6 font-heading font-black text-3xl md:text-5xl uppercase tracking-tighter">
            {item}
            <span className="mx-8 text-black opacity-30 text-4xl">★</span>
          </div>
        ))}
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: fit-content;
          animation: marquee 15s linear infinite;
        }
      `}</style>
    </div>
  );
}
