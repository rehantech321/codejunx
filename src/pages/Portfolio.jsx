import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, RefreshCw } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const categories = [
  'All Projects',
  'FinTech',
  'HealthTech',
  'Web3 / Crypto',
  'SaaS Systems',
  'E-Commerce',
]

const projects = [
  {
    id: 1,
    title: 'Aura Capital Engine',
    category: 'FinTech',
    tag: 'Enterprise',
    description: 'Built a real-time risk assessment engine processing 50k transactions per second. Reduced latency by 40% through custom database sharding.',
    techs: ['React', 'Go', 'Kubernetes', 'Kafka'],
  },
  {
    id: 2,
    title: 'Nebula CI/CD Shell',
    category: 'SaaS Systems',
    tag: 'DevOps',
    description: 'Developing an automated deployment pipeline for global edge nodes. Seamlessly integrates with existing cloud providers for zero-downtime releases.',
    techs: ['Python', 'AWS', 'Terraform', 'Rust'],
  },
  {
    id: 3,
    title: 'Vertex DEX Protocol',
    category: 'Web3 / Crypto',
    tag: 'Blockchain',
    description: 'Architected a decentralized exchange with optimized smart contracts. Achieved a 65% reduction in gas fees for end-users on Ethereum L2.',
    techs: ['Solidity', 'TypeScript', 'Ethers.js', 'Graph'],
  },
  {
    id: 4,
    title: 'Pulse Portal V2',
    category: 'HealthTech',
    tag: 'Mobile',
    description: 'A HIPAA-compliant patient management system for private clinics. Includes AI-driven appointment scheduling and secure document sharing.',
    techs: ['React Native', 'Node.js', 'PostgreSQL', 'OpenAI'],
  },
]

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All Projects')

  const filtered = activeFilter === 'All Projects'
    ? projects
    : projects.filter((p) => p.category === activeFilter)

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-xl">
        {/* Header */}
        <header className="mb-xl">
          <div className="inline-block px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-[10px] font-label-mono uppercase tracking-[0.2em] mb-4 rounded-sm">Laboratory Archives</div>
          <h1 className="font-headline-xl text-white mb-sm">Selected Works</h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            A gallery of architectural excellence. Explore how we transform complex business logic into high-performance digital ecosystems.
          </p>
        </header>

        {/* Gallery & Filter Layout */}
        <div className="flex flex-col lg:flex-row gap-gutter">
          {/* Filter Sidebar */}
          <aside className="w-full lg:w-72 flex-shrink-0">
            <div className="lg:sticky top-24 space-y-md">
              <div className="flex items-center gap-3 mb-2">
                <span className="h-px w-8 bg-primary/50" />
                <h3 className="font-label-mono text-primary uppercase tracking-widest text-xs">Filter by Industry</h3>
              </div>
              <nav className="flex flex-col gap-1">
                {categories.map((cat) => {
                  const isActive = activeFilter === cat
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveFilter(cat)}
                      className={`group flex items-center justify-between text-left px-5 py-3 rounded-lg transition-all ${
                        isActive
                          ? 'bg-primary/5 border border-primary/30 text-white font-medium'
                          : 'text-on-surface-variant hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{cat}</span>
                      {isActive ? (
                        <ArrowRight className="text-primary text-lg transition-transform group-hover:translate-x-1" size={18} />
                      ) : (
                        <ArrowRight className="text-lg opacity-0 group-hover:opacity-100 transition-all" size={18} />
                      )}
                    </button>
                  )
                })}
              </nav>
            </div>
          </aside>

          {/* Project Grid */}
          <div className="flex-grow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filtered.map((project) => (
                <div key={project.id} className="project-card relative group flex flex-col glass-card border-white/5 hover:border-primary/30 transition-all duration-500 overflow-hidden rounded-sm">
                  <div className="absolute -inset-px bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <div className="aspect-video relative overflow-hidden bg-surface-container">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e1416] via-transparent to-transparent opacity-90" />
                  </div>
                  <div className="p-8 flex flex-col flex-grow relative">
                    <div className="flex items-center gap-xs mb-4">
                      <span className="text-[10px] font-label-mono bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 uppercase tracking-wider rounded-sm">{project.category}</span>
                      <span className="text-[10px] font-label-mono bg-white/5 text-on-surface-variant border border-white/5 px-2.5 py-1 uppercase tracking-wider rounded-sm">{project.tag}</span>
                    </div>
                    <h3 className="font-headline-md text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="font-body-md text-on-surface-variant mb-6 flex-grow leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                      {project.techs.map((t) => (
                        <span key={t} className="tech-tag text-[11px] font-label-mono px-2 py-0.5 rounded text-on-surface-variant">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="mt-xl flex justify-center">
              <button className="group flex items-center gap-4 bg-white/5 border border-white/10 px-10 py-5 font-label-mono uppercase tracking-[0.2em] text-on-surface-variant hover:text-white hover:border-primary/50 transition-all duration-300 relative overflow-hidden rounded-sm">
                <span className="relative z-10">Initialize More Projects</span>
                <RefreshCw className="text-primary relative z-10 group-hover:rotate-180 transition-transform duration-500" size={18} />
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
