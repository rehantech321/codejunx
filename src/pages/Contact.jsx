import { Link } from 'react-router-dom'
import { MapPin, AtSign, Users, Share2, MessageSquare, Rocket, ChevronDown, Activity } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Contact() {
  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-xl relative">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full" />

        <div className="mb-xl text-center md:text-left">
          <h1 className="font-headline-xl text-5xl md:text-6xl text-white mb-sm leading-tight">
            Let's Build Something <span className="text-primary italic text-glow">Extraordinary</span> Together
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Ready to transform your architectural vision into a technical masterpiece? Our engineers are standing by.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-lg rounded-2xl border-white/10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
              <form className="space-y-md relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div className="space-y-xs">
                    <label className="font-label-mono text-[10px] text-primary/70 uppercase tracking-widest">Full Name</label>
                    <input className="w-full rounded-xl p-sm text-on-surface input-glow transition-all" placeholder="John Doe" type="text" />
                  </div>
                  <div className="space-y-xs">
                    <label className="font-label-mono text-[10px] text-primary/70 uppercase tracking-widest">Company</label>
                    <input className="w-full rounded-xl p-sm text-on-surface input-glow transition-all" placeholder="Nexus Corp" type="text" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div className="space-y-xs">
                    <label className="font-label-mono text-[10px] text-primary/70 uppercase tracking-widest">Email Address</label>
                    <input className="w-full rounded-xl p-sm text-on-surface input-glow transition-all" placeholder="john@nexus.com" type="email" />
                  </div>
                  <div className="space-y-xs">
                    <label className="font-label-mono text-[10px] text-primary/70 uppercase tracking-widest">Project Type</label>
                    <div className="relative">
                      <select className="w-full rounded-xl p-sm text-on-surface input-glow transition-all appearance-none pr-10">
                        <option>Enterprise Software</option>
                        <option>Fintech Platform</option>
                        <option>AI/ML Integration</option>
                        <option>Blockchain Solutions</option>
                        <option>Other Architectural Inquiry</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-primary/50 pointer-events-none" size={18} />
                    </div>
                  </div>
                </div>
                <div className="space-y-xs">
                  <label className="font-label-mono text-[10px] text-primary/70 uppercase tracking-widest">Message</label>
                  <textarea className="w-full rounded-xl p-sm text-on-surface input-glow transition-all resize-none" placeholder="Describe the project scope and technical requirements..." rows={6} />
                </div>
                <button className="group w-full md:w-auto bg-primary text-on-primary font-bold px-12 py-4 rounded-xl hover:shadow-[0_0_30px_rgba(76,215,246,0.4)] transition-all active:scale-95 flex items-center justify-center gap-2 overflow-hidden relative" type="submit">
                  <span className="relative z-10">Initialize Project</span>
                  <Rocket className="relative z-10 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={18} />
                </button>
              </form>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-5 space-y-gutter">
            {/* Location */}
            <div className="glass-panel rounded-2xl overflow-hidden group">
              <div className="h-64 relative">
                <div className="absolute inset-0 bg-surface-container" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 bg-primary rounded-full animate-ping opacity-20" />
                  <div className="absolute w-4 h-4 bg-primary rounded-full border-2 border-white shadow-[0_0_15px_rgba(76,215,246,1)]" />
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                  <MapPin className="text-primary text-sm" size={14} />
                  <span className="font-label-mono text-white text-[10px] tracking-widest">LABORATORY HQ</span>
                </div>
              </div>
              <div className="p-md space-y-sm">
                <div>
                  <h3 className="font-headline-md text-2xl text-white">San Francisco</h3>
                  <p className="text-on-surface-variant font-body-md mt-1">780 Cybernetic Drive, Level 4<br />Innovation District, CA 94103</p>
                </div>
                <div className="flex items-center gap-sm pt-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                    <AtSign className="text-primary" size={18} />
                  </div>
                  <span className="font-body-md text-white font-medium">ops@codejunx.lab</span>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="glass-panel p-md rounded-2xl">
              <h3 className="font-label-mono text-[10px] text-primary/70 uppercase tracking-widest mb-md">Secure Channels</h3>
              <div className="grid grid-cols-2 gap-sm">
                {[
                  { icon: Users, label: 'LinkedIn' },
                  { icon: Share2, label: 'Twitter' },
                  { icon: MessageSquare, label: 'Discord' },
                ].map((s) => (
                  <a key={s.label} className="flex items-center gap-sm p-sm bg-surface-container-high/30 hover:bg-surface-container-highest/50 border border-white/5 rounded-xl transition-all glass-panel-hover group" href="#">
                    <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <s.icon className="text-on-surface-variant group-hover:text-primary text-sm" size={16} />
                    </div>
                    <span className="font-body-md font-medium text-on-surface-variant group-hover:text-white">{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Status Card */}
            <div className="bg-primary/5 border border-primary/20 p-md rounded-2xl flex items-center gap-md backdrop-blur-sm">
              <div className="relative">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse shadow-[0_0_12px_rgba(76,215,246,0.6)]" />
                <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-30" />
              </div>
              <div>
                <p className="font-label-mono text-[9px] text-primary/70 uppercase tracking-[0.2em] font-bold">System Status</p>
                <p className="font-body-md text-white font-semibold">Ready for New Deployments</p>
              </div>
              <Activity className="ml-auto text-primary/30" size={20} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
