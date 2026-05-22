"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Layout, Palette, BarChart3, Zap, Gauge, Globe, MessageCircle, ArrowDown, CheckCircle2, Star, TrendingUp, Shield, Clock, Award } from "lucide-react";
import { LandingAccordionItem } from "@/components/ui/interactive-image-accordion";
import FacebookBanner from "@/components/FacebookBanner";
import { motion, useScroll, useTransform } from "framer-motion";

const servicios = [
  { icon: Layout, title: "Landing Pages", desc: "High-conversion pages designed to maximize your results." },
  { icon: BarChart3, title: "Dashboards", desc: "Analytics and management panels with intuitive design and real-time data." },
  { icon: Palette, title: "UX/UI Design", desc: "User research, wireframes, prototypes, and premium visual design." },
  { icon: Zap, title: "Web Apps", desc: "Progressive web applications with optimized performance." },
  { icon: Globe, title: "E-commerce", desc: "Online stores with payment gateways and inventory management." },
  { icon: Gauge, title: "SEO & Performance", desc: "Search engine optimization and loading speed improvements." },
];

const proyectos = [
  { id: 1, title: 'Landing Page', imageUrl: '/proyectos/proyecto-1-urice-web.png' },
  { id: 2, title: 'Arcade Fusion', imageUrl: '/proyectos/proyecto-2-dashboard.png' },
  { id: 3, title: 'Billar Prestige', imageUrl: '/proyectos/proyecto-3-app-mobile.png' },
  { id: 4, title: 'Sound Rental', imageUrl: '/proyectos/proyecto-4-ecommerce.png' },
  { id: 5, title: 'Gourmet Palace', imageUrl: '/proyectos/proyecto-5-saas-platform.png' },
  { id: 6, title: 'Salud Premium', imageUrl: '/proyectos/proyecto-6-crm-system.png' },
  { id: 7, title: 'Bar Billar', imageUrl: '/proyectos/proyecto-7-portfolio-creative.png' },
];

const proceso = [
  { step: 1, title: "Discovery", desc: "We analyze your business, goals, and competition to create a personalized strategy.", icon: Layout },
  { step: 2, title: "Design", desc: "We create wireframes, prototypes, and visual design that makes your brand stand out.", icon: Palette },
  { step: 3, title: "Development", desc: "We implement using the best technologies for maximum performance.", icon: Zap },
  { step: 4, title: "Launch", desc: "We deliver your optimized site and train you to manage it.", icon: Clock },
];

const testimonios = [
  { name: "Carlos M.", company: "TechStart", text: "URICE transformed our online presence. Qualified traffic increased 300% in 3 months.", stars: 5 },
  { name: "María L.", company: "ModaEco", text: "An agency that truly understands UX design. Our e-commerce doubled its revenue.", stars: 5 },
  { name: "Javier R.", company: "FinanceHub", text: "Exceptional professionals. They met all deadlines and expectations.", stars: 5 },
];

const stats = [
  { value: "+50", label: "Projects delivered", icon: Award },
  { value: "98%", label: "Satisfied clients", icon: Shield },
  { value: "3x", label: "Increase in conversions", icon: TrendingUp },
  { value: "48h", label: "Response time", icon: Clock },
];

const whyWeb = [
  { title: "Your business open 24/7", desc: "A website never sleeps. Your customers can visit anytime, even while you sleep.", icon: Clock },
  { title: "Immediate credibility", desc: "97% of users judge a company by its website. First impressions matter.", icon: Shield },
  { title: "Unlimited reach", desc: "Remove your physical location barriers. Reach customers across Spain and worldwide.", icon: Globe },
  { title: "Guaranteed conversion", desc: "A well-designed website converts visitors into customers. Proven data.", icon: TrendingUp },
];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const html = document.documentElement;
    html.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1A1A1A]">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.4]" style={{
          backgroundImage: `linear-gradient(#6053A7 1px, transparent 1px), linear-gradient(90deg, #6053A7 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }} />
        
        {/* Large animated orbs */}
        <motion.div 
          animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-5%] w-[700px] h-[700px] rounded-full bg-gradient-to-br from-[#6053A7]/15 via-[#8B7CF7]/10 to-transparent blur-[120px]"
        />
        <motion.div 
          animate={{ x: [0, -60, 0], y: [0, 60, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#2DD4BF]/15 via-[#6053A7]/10 to-transparent blur-[100px]"
        />
        
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -30, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ 
              duration: 3 + i * 0.5, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: i * 0.3,
            }}
            className="absolute rounded-full bg-[#6053A7]/20"
            style={{
              width: 8 + i * 4,
              height: 8 + i * 4,
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 3) * 20}%`,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-2xl border-b border-black/5"
      >
        <div className="text-2xl font-bold tracking-tight">URICE<span className="text-[#6053A7]">.</span></div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#por-que-web" className="hover:text-[#1A1A1A] transition-colors">Why a website?</a>
          <a href="#servicios" className="hover:text-[#1A1A1A] transition-colors">Services</a>
          <a href="#proceso" className="hover:text-[#1A1A1A] transition-colors">Process</a>
          <a href="#portafolio" className="hover:text-[#1A1A1A] transition-colors">Portfolio</a>
          <a href="#contacto" className="hover:text-[#1A1A1A] transition-colors">Contact</a>
        </div>
        <a href="https://wa.me/584249082268" target="_blank" rel="noopener noreferrer">
          <Button className="rounded-full px-6 bg-[#1A1A1A] hover:bg-[#1A1A1A]/90">
            <span className="mr-2">Get a quote</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </a>
      </motion.nav>

      {/* Hero */}
      <motion.section 
        style={{ opacity: heroOpacity }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden z-10"
      >
        <div className="relative z-10 text-center max-w-4xl px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white border border-black/8 shadow-lg backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6053A7] opacity-50"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6053A7]"></span>
            </span>
            <span className="text-sm font-medium text-gray-600">+50 projects delivered</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.1]"
          >
            Your professional website<span className="block text-[#6053A7]">in record time</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-500 mb-10 max-w-2xl mx-auto font-light"
          >
            We create websites that build trust. Premium design, proven results.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="rounded-full px-8 py-6 text-base bg-[#6053A7] hover:bg-[#6053A7]/90">
              <span className="mr-2">View projects</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
            <a href="https://wa.me/584249082268" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="rounded-full px-8 py-6 text-base border-gray-300">
                <span>Get a quote</span>
              </Button>
            </a>
          </motion.div>

        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Why Web Section */}
      <section id="por-que-web" className="py-32 px-6 bg-white relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-[#6053A7] uppercase tracking-widest">Why have a website?</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-[#1A1A1A]">Your business can't be offline</h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">In a digital world, not having a website is like not existing.</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {whyWeb.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-3xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-[#6053A7]/30 hover:shadow-2xl hover:shadow-[#6053A7]/10 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6053A7] to-[#8B7CF7] flex items-center justify-center mb-6 shadow-lg">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#1A1A1A]">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-[#0A0A0A] relative z-10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-[#6053A7]" />
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-24 px-6 bg-white relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-[#6053A7] uppercase tracking-widest">Services</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-[#1A1A1A]">What we do</h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">We create digital experiences that connect with your audience and drive your business.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {servicios.map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-3xl border border-gray-100 hover:border-[#6053A7]/30 hover:shadow-2xl hover:shadow-[#6053A7]/5 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6053A7] to-[#8B7CF7] flex items-center justify-center mb-6 shadow-lg">
                  <s.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#1A1A1A]">{s.title}</h3>
                <p className="text-gray-500 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section id="proceso" className="py-24 px-6 bg-[#FAFAF8] relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-[#6053A7] uppercase tracking-widest">Process</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-[#1A1A1A]">How we work</h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">A proven process that guarantees results.</p>
          </motion.div>
          <div className="grid md:grid-cols-4 gap-6">
            {proceso.map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                <div className="p-8 rounded-3xl bg-white border border-gray-100 hover:border-[#6053A7]/20 hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-[#6053A7]/10 flex items-center justify-center mb-4">
                    <span className="text-xl font-bold text-[#6053A7]">{p.step}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-3 text-[#1A1A1A]">{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                </div>
                {i < proceso.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-gray-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facebook Banner */}
      <FacebookBanner />

      {/* Portafolio */}
      <section id="portafolio" className="py-24 px-6 bg-white relative z-10">
        <div className="max-w-6xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-sm font-semibold text-[#6053A7] uppercase tracking-widest">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-[#1A1A1A]">Recent projects</h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">See how we've helped other businesses transform their digital presence.</p>
          </motion.div>
        </div>
        <LandingAccordionItem items={proyectos} />
      </section>

      {/* Testimonios */}
      <section className="py-24 px-6 bg-[#0A0A0A] relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-[#2DD4BF] uppercase tracking-widest">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-white">What our clients say</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonios.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-[#2DD4BF] text-[#2DD4BF]" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">"{t.text}"</p>
                <div className="font-semibold text-white">{t.name}</div>
                <div className="text-gray-500 text-sm">{t.company}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contacto" className="py-32 px-6 bg-gradient-to-br from-[#6053A7] to-[#8B7CF7] relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to transform your business?</h2>
            <p className="text-xl text-white/80 mb-10">Let's talk about your project. We respond in under 48 hours.</p>
            <a href="https://wa.me/584249082268" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="rounded-full px-10 py-6 text-base bg-white text-[#6053A7] hover:bg-white/90">
                <MessageCircle className="w-5 h-5 mr-2" />
                <span>Let's talk</span>
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-[#FAFAF8] border-t border-gray-100 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold text-[#1A1A1A] mb-4">URICE<span className="text-[#6053A7]">.</span></div>
              <p className="text-gray-500 text-sm">Premium Web Design Agency</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">Contact Information</h3>
              <div className="space-y-1 text-sm text-gray-500">
                <p>Carlos Morales</p>
                <p>cm014316@gmail.com</p>
                <p>+58 4249082268</p>
                <p>Calle Negro Primero, Casa Nmr 8</p>
                <p>Tucupita, Delta Amacuro 6401</p>
                <p>Venezuela</p>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">Quick Links</h3>
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <a href="#" className="hover:text-[#1A1A1A] transition-colors">Privacy</a>
                <a href="#" className="hover:text-[#1A1A1A] transition-colors">Terms</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-6 text-center">
            <p className="text-gray-400 text-sm">© 2026 URICE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}