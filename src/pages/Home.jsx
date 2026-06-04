import { Link } from 'react-router-dom'
import { Globe, Brain, Smartphone, Cloud, ArrowRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <div className="fixed inset-0 grid-bg pointer-events-none z-0" />
      <Navbar />

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden border-b border-white/5">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-surface via-surface to-primary/5" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-margin">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-xs mb-8 px-4 py-1.5 border border-primary/20 bg-primary/5 rounded-full backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="font-label-mono text-[10px] tracking-widest text-primary uppercase">Precision Software Architecture</span>
              </div>
              <h1 className="font-headline-xl text-headline-xl text-white mb-6">
                Architecting <br />
                <span className="italic text-primary">Future-Ready</span>{' '}
                Software
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-12 max-w-2xl leading-relaxed">
                We build robust digital foundations for global enterprises. From elite cloud infrastructures to high-performance AI integration, we engineer code that scales with your ambition.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link
                  to="/contact"
                  className="bg-primary text-on-primary px-8 py-4 font-label-mono text-xs uppercase font-bold hover:brightness-110 active:scale-95 transition-all rounded-sm"
                >
                  START YOUR PROJECT
                </Link>
                <Link
                  to="/portfolio"
                  className="border border-white/20 text-white px-8 py-4 font-label-mono text-xs uppercase font-bold hover:border-white/40 hover:bg-white/5 active:scale-95 transition-all rounded-sm"
                >
                  VIEW LABORATORY
                </Link>
              </div>
            </div>
          </div>
          {/* Scroll Indicator */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40">
            <span className="font-label-mono text-[9px] uppercase tracking-[0.5em] transform rotate-180 [writing-mode:vertical-lr]">Scroll</span>
            <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent" />
          </div>
        </section>

        {/* Our Expertise */}
        <section className="py-xl max-w-7xl mx-auto px-margin">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="space-y-3">
              <h2 className="font-label-mono text-xs text-primary uppercase tracking-[0.3em]">Core Competencies</h2>
              <h3 className="font-headline-lg text-headline-lg text-white">Our Expertise</h3>
            </div>
            <p className="font-body-md text-on-surface-variant max-w-md md:text-right border-r border-primary/20 pr-6 py-2">
              Leveraging advanced algorithmic patterns and modern architectural standards to deliver exceptional software products.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Custom Web Apps */}
            <div className="glass-panel p-10 md:col-span-2 group hover:border-primary/40 transition-all duration-500 overflow-hidden relative rounded-sm">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full -mr-20 -mt-20" />
              <div className="flex flex-col md:flex-row justify-between h-full gap-10 relative z-10">
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-8 border border-primary/20">
                      <Globe className="text-primary" size={24} />
                    </div>
                    <h4 className="font-headline-md text-headline-md text-white mb-4">Custom Web Apps</h4>
                    <p className="font-body-md text-on-surface-variant mb-8 leading-relaxed">High-concurrency platforms built with React, Node.js, and Distributed Systems architecture.</p>
                  </div>
                  <ul className="flex flex-wrap gap-x-6 gap-y-2 font-label-mono text-[10px] text-primary/60 uppercase tracking-widest">
                    <li>// Microservices</li>
                    <li>// Real-time Systems</li>
                    <li>// Enterprise Portals</li>
                  </ul>
                </div>
                <div className="w-full md:w-1/2 overflow-hidden rounded-lg border border-white/5 bg-surface-dim min-h-[200px]" />
              </div>
            </div>
            {/* AI Solutions */}
            <div className="glass-panel p-10 flex flex-col justify-between hover:border-primary/40 transition-all duration-500 relative overflow-hidden rounded-sm">
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-primary/5 blur-3xl" />
              <div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-8 border border-primary/20">
                  <Brain className="text-primary" size={24} />
                </div>
                <h4 className="font-headline-md text-headline-md text-white mb-4">AI Solutions</h4>
                <p className="font-body-md text-on-surface-variant leading-relaxed">Integrating Large Language Models and custom Neural Networks into your existing workflow.</p>
              </div>
              <div className="mt-12 pt-8 border-t border-white/5">
                <Link to="/services" className="flex items-center gap-3 font-label-mono text-xs text-primary uppercase tracking-widest group">
                  Explore Intelligence <ArrowRight className="text-sm group-hover:translate-x-1 transition-transform" size={16} />
                </Link>
              </div>
            </div>
            {/* Mobile Development */}
            <div className="glass-panel p-10 flex flex-col justify-between hover:border-primary/40 transition-all duration-500 rounded-sm">
              <div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-8 border border-primary/20">
                  <Smartphone className="text-primary" size={24} />
                </div>
                <h4 className="font-headline-md text-headline-md text-white mb-4">Mobile Development</h4>
                <p className="font-body-md text-on-surface-variant leading-relaxed">Native performance cross-platform applications for iOS and Android with Flutter and Swift.</p>
              </div>
              <div className="mt-12 pt-8 border-t border-white/5">
                <Link to="/services" className="flex items-center gap-3 font-label-mono text-xs text-primary uppercase tracking-widest group">
                  View Ecosystem <ArrowRight className="text-sm group-hover:translate-x-1 transition-transform" size={16} />
                </Link>
              </div>
            </div>
            {/* DevOps & Cloud */}
            <div className="glass-panel p-10 md:col-span-2 group hover:border-primary/40 transition-all duration-500 bg-gradient-to-br from-surface-container-high to-surface-dim rounded-sm">
              <div className="flex flex-col md:flex-row items-center gap-10">
                <div className="shrink-0 p-8 rounded-full border border-primary/20 bg-primary/5 premium-glow">
                  <Cloud className="text-5xl text-primary" size={48} />
                </div>
                <div>
                  <h4 className="font-headline-md text-headline-md text-white mb-3">Scalable Infrastructure</h4>
                  <p className="font-body-md text-on-surface-variant max-w-lg leading-relaxed">Automated CI/CD pipelines, Kubernetes orchestration, and multi-region cloud deployment strategy.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us - Stats */}
        <section className="py-xl bg-surface-container-low/50 relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="max-w-7xl mx-auto px-margin relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-16 items-center">
              <div className="md:col-span-2">
                <h2 className="font-label-mono text-xs text-primary uppercase tracking-[0.3em] mb-4">Laboratory Metrics</h2>
                <h3 className="font-headline-lg text-headline-lg text-white mb-8 leading-tight">Engineering Excellence <br />by the Numbers</h3>
                <p className="font-body-md text-on-surface-variant mb-12 leading-relaxed text-lg">
                  We don't just write code; we engineer value. Our rigorous testing protocols and architectural reviews ensure your software is resilient from day one.
                </p>
                <div className="flex items-center gap-6 p-4 glass-panel inline-flex rounded-sm">
                  <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center bg-primary/5">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043 3.745 3.745 0 01-3.068 1.593c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296 3.745 3.745 0 01-1.593-3.068c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043 3.745 3.745 0 013.068-1.593c1.268 0 2.39.63 3.068 1.593a3.745 3.745 0 013.296 1.043 3.745 3.745 0 011.043 3.296 3.745 3.745 0 011.593 3.068z" /></svg>
                  </div>
                  <div>
                    <h5 className="text-white font-bold text-sm">ISO 27001 Certified</h5>
                    <p className="text-[10px] text-on-surface-variant font-label-mono uppercase tracking-widest mt-0.5">Security First Approach</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6 md:col-span-2">
                <div className="glass-panel p-8 text-center border-t-2 border-t-primary/50 group hover:-translate-y-1 transition-all rounded-sm">
                  <div className="font-headline-xl text-4xl text-white mb-2 font-bold">99.9%</div>
                  <div className="font-label-mono text-[10px] uppercase text-primary tracking-widest">Uptime SLA</div>
                </div>
                <div className="glass-panel p-8 text-center border-t-2 border-t-secondary/50 group hover:-translate-y-1 transition-all rounded-sm">
                  <div className="font-headline-xl text-4xl text-white mb-2 font-bold">150+</div>
                  <div className="font-label-mono text-[10px] uppercase text-secondary tracking-widest">Elite Engineers</div>
                </div>
                <div className="glass-panel p-8 text-center border-t-2 border-t-tertiary/50 group hover:-translate-y-1 transition-all rounded-sm">
                  <div className="font-headline-xl text-4xl text-white mb-2 font-bold">12ms</div>
                  <div className="font-label-mono text-[10px] uppercase text-tertiary tracking-widest">Avg. Latency</div>
                </div>
                <div className="glass-panel p-8 text-center border-t-2 border-t-white/30 group hover:-translate-y-1 transition-all rounded-sm">
                  <div className="font-headline-xl text-4xl text-white mb-2 font-bold">4.9/5</div>
                  <div className="font-label-mono text-[10px] uppercase text-on-surface-variant tracking-widest">Clutch Rating</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-xl">
          <div className="max-w-7xl mx-auto px-margin">
            <div className="relative overflow-hidden p-12 md:p-20 rounded-2xl glass-panel border-primary/20 bg-gradient-to-br from-surface-container-high to-surface">
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 blur-[120px] rounded-full" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
              <div className="relative z-10 text-center max-w-2xl mx-auto">
                <h2 className="font-headline-lg text-4xl text-white mb-6">Ready to deploy your vision?</h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-12 leading-relaxed">
                  Our team is ready to provide a comprehensive technical audit and roadmap for your next big project.
                </p>
                <Link
                  to="/contact"
                  className="bg-primary text-on-primary font-label-mono text-xs uppercase font-bold px-12 py-5 hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(6,182,212,0.3)] rounded-sm inline-block"
                >
                  Initiate Protocol
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
