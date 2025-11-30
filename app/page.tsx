import { NavigationBar } from '@/components/layout/NavigationBar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { LogoScroller } from '@/components/sections/LogoScroller'
import { FeatureCard, FeaturesGrid } from '@/components/sections/FeatureCard'
import { SectionContainer } from '@/components/layout/SectionContainer'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { ArrowRight, BarChart3, Users, Zap, Shield } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />

      <main>
        {/* Hero Section */}
        <HeroSection />

        {/* Logo Scroller */}
        <LogoScroller />

        {/* Features Section */}
        <SectionContainer className="py-24 bg-surface">
          <motion.div
            className="text-center mb-20 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Everything you need to scale
            </h2>
            <p className="text-xl text-text-muted leading-relaxed">
              From startups to enterprises, AutoSyncer adapts to your needs.
              Power your growth with automation that scales with you.
            </p>
          </motion.div>

          <FeaturesGrid />
        </SectionContainer>

        {/* Stats Section */}
        <SectionContainer className="py-20 border-t border-border">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {[
              { icon: <Zap className="h-8 w-8" />, value: "10x", label: "Faster Deployment" },
              { icon: <Users className="h-8 w-8" />, value: "50K+", label: "Active Developers" },
              { icon: <BarChart3 className="h-8 w-8" />, value: "99.9%", label: "Uptime SLA" },
              { icon: <Shield className="h-8 w-8" />, value: "SOC 2", label: "Compliant" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <motion.div
                  className="w-16 h-16 mx-auto mb-4 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {stat.icon}
                </motion.div>
                <div className="text-3xl font-bold text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-text-muted">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </SectionContainer>

        {/* CTA Section */}
        <SectionContainer className="py-24 bg-surface-alt">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Ready to transform your workflow?
            </h2>
            <p className="text-xl text-text-muted mb-8 leading-relaxed max-w-2xl mx-auto">
              Join thousands of teams already using AutoSyncer to build, ship, and scale faster than ever before.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent-hover text-white text-lg px-8 py-4 h-14"
                rightIcon={<ArrowRight className="h-5 w-5" />}
              >
                Start Free Trial
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-border hover:border-border-hover text-foreground text-lg px-8 py-4 h-14"
              >
                Schedule Demo
              </Button>
            </div>

            <motion.p
              className="text-sm text-text-muted mt-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              No credit card required • 14-day free trial • Cancel anytime
            </motion.p>
          </motion.div>
        </SectionContainer>
      </main>

      <Footer />
    </div>
  )
}