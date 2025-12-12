import logoImg from "@assets/IMG-20251213-WA0003_1765571796045.jpg";

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-background relative overflow-hidden">
      {/* Footer background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        <div className="flex items-center gap-3">
          <img 
            src={logoImg} 
            alt="EzuraArc Logo" 
            className="h-8 w-8 rounded-full object-cover border border-white/10" 
          />
          <div className="text-xl font-bold tracking-tighter text-white">
            Ezura<span className="text-primary">Arc</span>
          </div>
        </div>
        
        <div className="text-sm text-muted-foreground text-center md:text-right">
          <p>&copy; {new Date().getFullYear()} EzuraArc. All rights reserved.</p>
          <p className="mt-1">Where Dreams are Crafted to Reality</p>
        </div>
      </div>
    </footer>
  );
}
