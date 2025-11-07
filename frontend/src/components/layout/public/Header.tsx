"use client"

import { useState, useEffect } from "react"
import { HiSparkles, HiLightningBolt, HiShieldCheck, HiTrendingUp, HiMenu, HiX } from "react-icons/hi"

const Header = () => {
  const [scrollY, setScrollY] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const features = [
    {
      icon: HiSparkles,
      title: "Design Élégant",
      description: "Interface luxueuse et raffinée avec des animations fluides",
    },
    {
      icon: HiLightningBolt,
      title: "Performance",
      description: "Optimisé pour une expérience ultra-rapide",
    },
    {
      icon: HiShieldCheck,
      title: "Sécurisé",
      description: "Protection maximale de vos données",
    },
    {
      icon: HiTrendingUp,
      title: "Évolutif",
      description: "Croissance et scalabilité garanties",
    },
  ]

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-bg via-bg to-bg-dark overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs with Glassmorphism */}
        <div
          className="absolute top-20 -left-32 w-[500px] h-[500px] bg-gradient-to-br from-primary/30 via-accent/20 to-transparent rounded-full blur-3xl animate-float"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        ></div>
        <div
          className="absolute top-60 -right-32 w-[400px] h-[400px] bg-gradient-to-bl from-accent/30 via-primary-light/20 to-transparent rounded-full blur-3xl animate-float-delayed"
          style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        ></div>
        <div
          className="absolute bottom-40 left-1/4 w-[350px] h-[350px] bg-gradient-to-tr from-primary-light/25 via-accent/15 to-transparent rounded-full blur-3xl animate-float-slow"
          style={{ transform: `translateY(${scrollY * 0.08}px)` }}
        ></div>

        {/* Modern Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(192,192,192,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(192,192,192,0.02)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

        {/* Radial Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(15,82,186,0.1),transparent_50%)]"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        {/* Premium Badge */}
        <div className="flex justify-center mb-8 animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/30 rounded-full backdrop-blur-sm shadow-lg shadow-primary/10">
            <HiSparkles className="text-primary animate-pulse-slow" />
            <span className="text-sm text-primary font-medium text-luxi">Nouvelle Génération Premium</span>
            <div className="w-2 h-2 bg-primary rounded-full animate-ping"></div>
          </div>
        </div>

        {/* Hero Title with Modern Typography */}
        <div className="text-center mb-10">
          <h1 className="text-h1 font-bold text-default mb-6 animate-fade-in-up text-fashion leading-tight">
            Precious
            <span className="bg-linear-to-r from-(--color-primary) via-accent to-(--color-primary-light) bg-clip-text text-transparent animate-gradient">
              Stone
            </span>
          </h1>
          <p
            className="text-h2 text-secondary max-w-4xl mx-auto mb-6 animate-fade-in-up text-luxi leading-relaxed"
            style={{ animationDelay: "0.2s" }}
          >
            L'Excellence au Service de Votre Vision
          </p>
          <p
            className="text-lg text-secondary/80 max-w-3xl mx-auto animate-fade-in-up leading-relaxed"
            style={{ animationDelay: "0.4s" }}
          >
            Découvrez une plateforme premium alliant design sophistiqué, performance exceptionnelle et sécurité sans
            compromis pour propulser votre entreprise vers de nouveaux sommets
          </p>
        </div>

        {/* Modern CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row justify-center gap-4 mb-24 animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          <button className="group relative px-8 py-4 bg-gradient-to-r from-(--color-primary) via-accent to-(--color-primary-light) text-(--color-bg) rounded-xl font-semibold overflow-hidden transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl hover:shadow-(--color-primary)/50">
            <span className="relative z-10 flex items-center justify-center space-x-2">
              <span>Commencer Maintenant</span>
              <svg
                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-linear-to-r from-accent via-(--color-primary-light) to-(--color-primary) opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          <button className="group px-8 py-4 bg-bg/50 backdrop-blur-sm border-2 border-secondary/30 text-default hover:border-primary hover:text-primary hover:bg-primary/5 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
            <span className="flex items-center justify-center space-x-2">
              <span>Voir la Démo</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </span>
          </button>
        </div>

        {/* Modern Features Grid with Glassmorphism */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative p-8 bg-bg/40 backdrop-blur-xl border border-secondary/20 rounded-2xl hover:border-primary/50 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/20 animate-fade-in-up overflow-hidden"
                style={{ animationDelay: `${0.8 + index * 0.1}s` }}
              >
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Shine Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 group-hover:animate-shine"></div>
                </div>

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                    <Icon className="text-3xl text-primary group-hover:text-accent transition-colors duration-500" />
                  </div>
                  <h3 className="text-xl font-bold text-default mb-3 text-royalSerif">{feature.title}</h3>
                  <p className="text-sm text-secondary leading-relaxed">{feature.description}</p>
                </div>

                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            )
          })}
        </div>

        {/* Modern Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-32">
          {[
            { number: "99.9%", label: "Disponibilité", color: "primary" },
            { number: "500K+", label: "Utilisateurs Actifs", color: "accent" },
            { number: "150+", label: "Pays Couverts", color: "primary-light" },
            { number: "4.9/5", label: "Satisfaction Client", color: "success" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center group animate-fade-in-up"
              style={{ animationDelay: `${1.6 + index * 0.1}s` }}
            >
              <div className="relative inline-block mb-3">
                <div
                  className={`text-5xl md:text-6xl font-bold bg-gradient-to-r from-${stat.color} to-accent bg-clip-text text-transparent text-fashion group-hover:scale-110 transition-transform duration-300`}
                >
                  {stat.number}
                </div>
                <div
                  className={`absolute -inset-2 bg-${stat.color}/10 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                ></div>
              </div>
              <div className="text-sm text-secondary font-medium text-luxi">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Modern Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 200L60 183.3C120 166.7 240 133.3 360 116.7C480 100 600 100 720 108.3C840 116.7 960 133.3 1080 141.7C1200 150 1320 150 1380 150L1440 150V200H1380C1320 200 1200 200 1080 200C960 200 840 200 720 200C600 200 480 200 360 200C240 200 120 200 60 200H0Z"
            fill="url(#wave-gradient)"
            fillOpacity="0.1"
          />
          <path
            d="M0 200L60 191.7C120 183.3 240 166.7 360 158.3C480 150 600 150 720 154.2C840 158.3 960 166.7 1080 170.8C1200 175 1320 175 1380 175L1440 175V200H1380C1320 200 1200 200 1080 200C960 200 840 200 720 200C600 200 480 200 360 200C240 200 120 200 60 200H0Z"
            fill="url(#wave-gradient)"
            fillOpacity="0.2"
          />
          <defs>
            <linearGradient id="wave-gradient" x1="0" y1="0" x2="1440" y2="0">
              <stop offset="0%" stopColor="#0f52ba" />
              <stop offset="50%" stopColor="#87ceeb" />
              <stop offset="100%" stopColor="#1e6fdb" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  )
}

export default Header
