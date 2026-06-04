export default function Footer() {
  return (
    <footer className="bg-surface-dim border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-margin pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-16">
          <div className="md:col-span-5 space-y-6">
            <div className="text-xl font-black text-white uppercase italic flex items-center gap-2 font-headline-lg">
              <span className="w-6 h-6 bg-primary/20 border border-primary/40 rounded-sm flex items-center justify-center text-[10px] text-primary not-italic">CJ</span>
              CodeJunx Laboratory
            </div>
            <p className="text-on-surface-variant text-sm max-w-sm leading-relaxed">
              Precision-engineered software solutions for the modern enterprise. Architecting the future, one line of code at a time.
            </p>
          </div>
          <div className="md:col-span-7 flex flex-wrap gap-x-16 gap-y-10 justify-start md:justify-end">
            <div className="space-y-4">
              <h6 className="font-label-mono text-[10px] text-primary uppercase tracking-widest">Platform</h6>
              <nav className="flex flex-col gap-3">
                <a className="text-xs text-on-surface-variant hover:text-white transition-colors" href="#">Privacy Policy</a>
                <a className="text-xs text-on-surface-variant hover:text-white transition-colors" href="#">Terms of Service</a>
              </nav>
            </div>
            <div className="space-y-4">
              <h6 className="font-label-mono text-[10px] text-primary uppercase tracking-widest">Connect</h6>
              <nav className="flex flex-col gap-3">
                <a className="text-xs text-on-surface-variant hover:text-white transition-colors" href="#">Github</a>
                <a className="text-xs text-on-surface-variant hover:text-white transition-colors" href="#">LinkedIn</a>
                <a className="text-xs text-on-surface-variant hover:text-white transition-colors" href="#">Twitter</a>
              </nav>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <div className="font-space-grotesk text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
            &copy; 2024 CodeJunx Laboratory. All rights reserved.
          </div>
          <div className="flex items-center gap-4 px-4 py-2 bg-white/5 rounded-full border border-white/5">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] animate-pulse"></div>
            <span className="font-label-mono text-[10px] uppercase text-white/60 tracking-widest">System Status: Optimal</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
