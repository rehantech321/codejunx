import { Link } from 'react-router-dom'
import { Code2, Cloud, Palette, ArrowRight, CheckCircle } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Services() {
  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative pt-xl pb-lg px-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.12)_0%,rgba(8,11,12,0)_70%)]" />
          <div className="max-w-7xl mx-auto text-center relative z-10">
            <span className="font-label-mono text-primary uppercase mb-base block tracking-[0.3em] text-glow">Engineering Excellence</span>
            <h1 className="font-headline-xl text-on-background mb-sm">Our Software Capabilities</h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">From architectural blueprints to high-performance deployment, we build the technical foundations for tomorrow's market leaders.</p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="max-w-7xl mx-auto px-6 py-lg">
          {/* Custom Software */}
          <div className="glass-panel p-lg mb-xl relative overflow-hidden group rounded-xl">
            <div className="absolute -top-12 -right-12 p-8 opacity-5">
              <Code2 className="text-[240px]" size={240} />
            </div>
            <div className="relative z-10 grid lg:grid-cols-2 gap-xl items-center">
              <div>
                <div className="flex items-center gap-base mb-sm">
                  <Code2 className="text-primary text-3xl" size={32} />
                  <h2 className="font-headline-lg text-on-background">Custom Software Development</h2>
                </div>
                <p className="text-body-lg text-on-surface-variant mb-md">Tailored digital solutions designed to solve complex business logic with modular, scalable, and high-performance codebases.</p>
                <Link to="/contact" className="group/btn relative px-md py-sm font-label-mono uppercase transition-all flex items-center gap-xs w-fit">
                  <span className="relative z-10 text-primary group-hover/btn:text-on-primary-container transition-colors">Learn More</span>
                  <div className="absolute inset-0 border border-primary/50 group-hover/btn:bg-primary transition-all rounded-sm" />
                  <ArrowRight className="text-sm relative z-10 group-hover/btn:translate-x-1 transition-transform" size={16} />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-sm">
                {[
                  { num: '01', title: 'Discovery', desc: 'Requirement analysis and architecture mapping.', active: true },
                  { num: '02', title: 'Design', desc: 'Detailed technical specs and UI/UX blueprints.', active: false },
                  { num: '03', title: 'Dev', desc: 'Agile sprints with continuous integration.', active: false },
                  { num: '04', title: 'QA', desc: 'Automated testing and security hardening.', active: false },
                ].map((step) => (
                  <div key={step.num} className={`bg-white/5 p-sm border-l-2 ${step.active ? 'border-primary/40 hover:border-primary' : 'border-white/10 hover:border-primary'} transition-colors relative overflow-hidden group/step rounded-sm`}>
                    <div className="absolute -right-4 -bottom-4 text-7xl font-bold text-white/5 font-headline-lg group-hover/step:text-primary/10 transition-colors pointer-events-none">{step.num}</div>
                    <div className={`${step.active ? 'text-primary' : 'text-on-surface-variant'} font-label-mono mb-xs text-xs`}>{step.num}.</div>
                    <h3 className="font-headline-md mb-xs text-on-background">{step.title}</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Cloud & UI/UX */}
          <div className="grid md:grid-cols-2 gap-gutter">
            <div className="glass-panel p-lg flex flex-col justify-between group rounded-xl border-secondary/10 hover:border-secondary/30 transition-all">
              <div>
                <div className="w-12 h-12 bg-secondary/10 flex items-center justify-center mb-md border border-secondary/20 rounded-sm">
                  <Cloud className="text-secondary" size={24} />
                </div>
                <h2 className="font-headline-lg mb-sm text-on-background">Cloud & Infrastructure</h2>
                <p className="text-body-md text-on-surface-variant mb-md leading-relaxed">Modernizing operations with AWS, Azure, and Google Cloud. We specialize in serverless architectures, Kubernetes orchestration, and robust DevOps pipelines that ensure 99.99% uptime.</p>
                <ul className="space-y-base font-label-mono text-xs mb-lg tracking-wider">
                  <li className="flex items-center gap-xs text-on-surface-variant"><CheckCircle className="text-xs text-secondary" size={14} /> TERRAFORM IAAC</li>
                  <li className="flex items-center gap-xs text-on-surface-variant"><CheckCircle className="text-xs text-secondary" size={14} /> DOCKER/K8S DEPLOYMENT</li>
                  <li className="flex items-center gap-xs text-on-surface-variant"><CheckCircle className="text-xs text-secondary" size={14} /> CI/CD AUTOMATION</li>
                </ul>
              </div>
              <Link to="/contact" className="w-full border border-secondary/30 text-secondary px-md py-sm font-label-mono uppercase hover:bg-secondary hover:text-on-secondary transition-all active:scale-95 text-sm tracking-widest text-center rounded-sm">Explore Cloud Ops</Link>
            </div>

            <div className="glass-panel p-lg flex flex-col justify-between group rounded-xl border-tertiary/10 hover:border-tertiary/30 transition-all">
              <div>
                <div className="w-12 h-12 bg-tertiary/10 flex items-center justify-center mb-md border border-tertiary/20 rounded-sm">
                  <Palette className="text-tertiary" size={24} />
                </div>
                <h2 className="font-headline-lg mb-sm text-on-background">UI/UX Design</h2>
                <p className="text-body-md text-on-surface-variant mb-md leading-relaxed">Merging technical constraints with human-centric aesthetics. Our design lab focuses on high-fidelity prototyping, design systems, and accessible interfaces that convert users into advocates.</p>
                <ul className="space-y-base font-label-mono text-xs mb-lg tracking-wider">
                  <li className="flex items-center gap-xs text-on-surface-variant"><CheckCircle className="text-xs text-tertiary" size={14} /> PRODUCT STRATEGY</li>
                  <li className="flex items-center gap-xs text-on-surface-variant"><CheckCircle className="text-xs text-tertiary" size={14} /> DESIGN SYSTEMS</li>
                  <li className="flex items-center gap-xs text-on-surface-variant"><CheckCircle className="text-xs text-tertiary" size={14} /> INTERACTIVE PROTOTYPING</li>
                </ul>
              </div>
              <Link to="/portfolio" className="w-full border border-tertiary/30 text-tertiary px-md py-sm font-label-mono uppercase hover:bg-tertiary hover:text-on-tertiary transition-all active:scale-95 text-sm tracking-widest text-center rounded-sm">View Studio Work</Link>
            </div>
          </div>
        </section>

        {/* Embedded Engineering */}
        <section className="max-w-7xl mx-auto px-6 py-xl">
          <div className="glass-panel p-0 rounded-2xl overflow-hidden border-white/5">
            <div className="grid lg:grid-cols-2 gap-0 items-stretch">
              <div className="p-lg md:p-xl flex flex-col justify-center bg-surface-container-low/50">
                <span className="font-label-mono text-primary text-xs uppercase tracking-[0.2em] mb-sm block">Culture as a Service</span>
                <h2 className="font-headline-lg mb-sm text-on-background">Embedded Engineering</h2>
                <p className="text-on-surface-variant mb-md leading-relaxed text-lg">Our teams integrate directly with your department to accelerate development and mentor internal talent. We don't just ship code; we elevate your engineering culture.</p>
                <div className="flex gap-lg items-center mt-md">
                  <div className="flex flex-col">
                    <div className="text-primary font-headline-md text-3xl leading-none">150+</div>
                    <div className="font-label-mono text-[10px] uppercase tracking-widest text-on-surface-variant/70 mt-1">Engineers</div>
                  </div>
                  <div className="w-px h-10 bg-white/10" />
                  <div className="flex flex-col">
                    <div className="text-primary font-headline-md text-3xl leading-none">24/7</div>
                    <div className="font-label-mono text-[10px] uppercase tracking-widest text-on-surface-variant/70 mt-1">Support</div>
                  </div>
                </div>
              </div>
              <div className="h-80 lg:h-auto min-h-[400px] bg-surface-container overflow-hidden relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-surface-container-low via-transparent to-transparent lg:block hidden" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent lg:hidden" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
