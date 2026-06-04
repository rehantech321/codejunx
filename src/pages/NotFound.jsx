import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-on-surface flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-lg w-full glass-panel rounded-2xl p-8"
      >
        <p className="font-label-mono text-primary/80 text-sm mb-2">404</p>
        <h1 className="font-headline-lg text-3xl font-bold mb-3 text-white">Page not found</h1>
        <p className="text-on-surface-variant mb-6">The page you’re looking for doesn’t exist.</p>
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-xl px-4 py-2 bg-primary/10 text-primary border border-primary/25 hover:bg-primary/20 transition"
        >
          Back to home
        </Link>
      </motion.div>
    </div>
  )
}
