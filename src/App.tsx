import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { CartProvider } from './cart'
import { CartDrawer } from './components/CartDrawer'
import { StickyCartBar } from './components/StickyCartBar'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { PressStrip } from './sections/PressStrip'
import { ProblemSolution } from './sections/ProblemSolution'
import { Benefits } from './sections/Benefits'
import { HowItWorks } from './sections/HowItWorks'
import { Ingredients } from './sections/Ingredients'
import { Comparison } from './sections/Comparison'
import { Reviews } from './sections/Reviews'
import { Pricing } from './sections/Pricing'
import { Faq } from './sections/Faq'
import { FinalCta } from './sections/FinalCta'
import { Footer } from './sections/Footer'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <CartProvider>
          <a
            href="#main"
            className="sr-only z-[60] rounded-[var(--radius-ctl)] bg-moon px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">
            <Hero />
            <PressStrip />
            <ProblemSolution />
            <Benefits />
            <HowItWorks />
            <Ingredients />
            <Comparison />
            <Reviews />
            <Pricing />
            <Faq />
            <FinalCta />
          </main>
          <Footer />
          <StickyCartBar />
          <CartDrawer />
        </CartProvider>
      </MotionConfig>
    </LazyMotion>
  )
}
