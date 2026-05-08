import React, { useState, useEffect } from 'react';
import { Check, Zap, TrendingUp, Award, ArrowRight, Star, Users, Rocket } from 'lucide-react';

export default function LaunchCareerLanding() {
  const [hoveredTier, setHoveredTier] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const paymentLinks = {
    weekly: 'https://paystack.com/buy/launchcareer-weekly-bfyvrb',
    monthly: 'https://paystack.com/buy/launchcareer-monthly-subscription-ymexjy',
    yearly: 'https://paystack.com/buy/launchcareer-yearly-dcgjdr',
  };

  const tiers = [
    {
      name: 'Starter',
      price: 'Free',
      period: 'forever',
      description: 'Try before you buy',
      link: null,
      features: [
        '3 AI requests (resume, cover letter, interview)',
        'Basic resume review',
        'See how LaunchCareer works',
        'No credit card required',
        'Upgrade anytime',
      ],
      cta: 'Get Free Access',
      popular: false,
      badge: 'Try Risk-Free',
      isPaid: false,
    },
    {
      name: 'Weekly',
      price: 500,
      period: '7 days',
      description: 'Perfect for quick test',
      link: paymentLinks.weekly,
      features: [
        'Unlimited resume reviews',
        'Unlimited cover letters',
        'Unlimited interview prep',
        '7-day full access',
        'All premium features',
      ],
      cta: 'Start Weekly Trial',
      popular: false,
      badge: 'Quick Test',
      isPaid: true,
    },
    {
      name: 'Monthly',
      price: 1999,
      period: 'per month',
      description: 'Most popular - Full power',
      link: paymentLinks.monthly,
      features: [
        'Unlimited resume reviews',
        'Custom cover letters',
        'AI interview practice',
        'Career guidance chat',
        'Email support',
        'Full access for 30 days',
      ],
      cta: 'Start Monthly - 7 Days Free',
      popular: true,
      badge: 'Most Popular',
      isPaid: true,
    },
    {
      name: 'Yearly',
      price: 14999,
      period: 'per year',
      description: 'Best value - Save 37%',
      link: paymentLinks.yearly,
      features: [
        'Everything in Monthly',
        'Priority support (24 hours)',
        'LinkedIn profile optimization',
        'Monthly career strategy calls',
        'Job application tracker',
        '37% savings vs monthly',
      ],
      cta: 'Get Yearly - Best Deal',
      popular: false,
      badge: 'Best Value',
      isPaid: true,
    },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Software Engineer - USA',
      text: 'LaunchCareer\'s resume feedback was incredible. Got 3 interviews in 2 weeks!',
      avatar: '👩‍💼',
    },
    {
      name: 'James K.',
      role: 'Product Manager - UK',
      text: 'The cover letter generator saved me hours. Each one felt perfectly tailored.',
      avatar: '👨‍💼',
    },
    {
      name: 'Amara N.',
      role: 'Data Analyst - Kenya',
      text: 'Interview prep was spot-on. I felt so confident walking into my dream job interview!',
      avatar: '👩‍🦱',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50 overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-20 border-b border-slate-800/50 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Rocket className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                LaunchCareer
              </h1>
              <p className="text-xs text-slate-500">AI Career Coach</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 mb-6">
            <Zap className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-semibold text-blue-300">Try Free - No Credit Card</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            Land Your <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">Dream Job Faster</span>
            <br />Anywhere in the World
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            AI-powered resume coaching, custom cover letters, and real interview practice. Join 1000+ job seekers worldwide who got hired faster.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
            <button
              onClick={() => document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/30"
            >
              Start Free Today
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="inline-flex items-center justify-center gap-2 border-2 border-slate-600 hover:border-slate-400 px-8 py-4 rounded-xl font-bold transition-all">
              Watch Demo (2 min)
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap gap-8 justify-center text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-400" />
              <span>4.9★ Rating (200+ reviews)</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-green-400" />
              <span>1000+ Users Globally</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-400" />
              <span>Trusted Worldwide</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 md:gap-12 mt-20 max-w-3xl mx-auto">
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">14</p>
            <p className="text-sm text-slate-400 mt-2">Days to First Interview</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">3x</p>
            <p className="text-sm text-slate-400 mt-2">Faster Than Average</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">95%</p>
            <p className="text-sm text-slate-400 mt-2">Get Interviews</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-4">Everything You Need to Win</h2>
        <p className="text-center text-slate-400 mb-16">Powerful AI tools that work like having a professional career coach</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Zap className="w-8 h-8" />,
              title: 'Smart Resume Review',
              desc: 'AI analyzes your resume and gives specific, actionable feedback to beat ATS',
              color: 'from-blue-500 to-cyan-500',
            },
            {
              icon: <Award className="w-8 h-8" />,
              title: 'Custom Cover Letters',
              desc: 'Generate personalized cover letters tailored to each job in seconds',
              color: 'from-cyan-500 to-emerald-500',
            },
            {
              icon: <TrendingUp className="w-8 h-8" />,
              title: 'Interview Prep',
              desc: 'Practice with AI mock interviews and get instant feedback on your answers',
              color: 'from-emerald-500 to-blue-500',
            },
          ].map((feature, i) => (
            <div key={i} className="group relative">
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity`}></div>
              <div className="relative bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 hover:border-slate-600 transition-all">
                <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center text-white mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Pricing That Fits Your Budget</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">Start free, upgrade when ready. No credit card needed to try.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredTier(idx)}
              onMouseLeave={() => setHoveredTier(null)}
              className={`relative transition-all duration-300 transform ${
                tier.popular ? 'lg:scale-105' : ''
              } ${hoveredTier === idx ? 'scale-105' : hoveredTier !== null && tier.popular !== tiers[hoveredTier]?.popular ? 'scale-95 opacity-75' : ''}`}
            >
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                    tier.popular 
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white' 
                      : 'bg-slate-700 text-slate-200'
                  }`}>
                    {tier.badge}
                  </span>
                </div>
              )}

              <div className={`h-full border-2 rounded-2xl p-6 md:p-8 backdrop-blur-sm transition-all ${
                tier.popular
                  ? 'border-cyan-500/80 bg-gradient-to-br from-slate-800/90 to-slate-900/90 shadow-2xl shadow-cyan-500/20'
                  : 'border-slate-700 bg-slate-800/30 hover:border-slate-600'
              }`}>
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <p className="text-slate-400 text-sm mb-6 h-10">{tier.description}</p>

                <div className="mb-6">
                  {tier.isPaid ? (
                    <div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl md:text-5xl font-bold">KES {tier.price.toLocaleString()}</span>
                        <span className="text-slate-400">/{tier.period}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-4xl md:text-5xl font-bold text-emerald-400 mb-2">Free</div>
                  )}
                </div>

                <button
                  onClick={() => {
                    if (tier.isPaid && tier.link) {
                      window.location.href = tier.link;
                    }
                  }}
                  className={`w-full py-3 md:py-4 rounded-xl font-bold text-center mb-8 transition-all transform hover:scale-105 text-sm md:text-base ${
                    tier.popular
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg shadow-cyan-500/30'
                      : tier.isPaid ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-emerald-600/80 hover:bg-emerald-600 text-white'
                  }`}
                >
                  {tier.cta}
                </button>

                <div className="space-y-3">
                  {tier.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-4 h-4 md:w-5 md:h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-xs md:text-sm text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-400 text-sm mt-12">
          💳 All paid plans renew automatically. Cancel anytime with one click.
        </p>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Loved by Job Seekers Worldwide</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 hover:border-slate-600 transition-all">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-slate-400">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-slate-300 italic">"{testimonial.text}"</p>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Credibility Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-2 border-cyan-500/30 rounded-3xl p-8 md:p-12">
          <h3 className="text-3xl font-bold mb-12 text-center">Trusted & Professional</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Security */}
            <div className="text-center">
              <div className="text-5xl mb-4">🔐</div>
              <h4 className="font-bold mb-2">Bank-Level Security</h4>
              <p className="text-sm text-slate-400">SSL encryption & secure data handling. Your information is protected.</p>
            </div>

            {/* Global Compliance */}
            <div className="text-center">
              <div className="text-5xl mb-4">✓</div>
              <h4 className="font-bold mb-2">GDPR Compliant</h4>
              <p className="text-sm text-slate-400">We respect privacy laws worldwide. Your data stays yours.</p>
            </div>

            {/* Professional Team */}
            <div className="text-center">
              <div className="text-5xl mb-4">👥</div>
              <h4 className="font-bold mb-2">Professional Team</h4>
              <p className="text-sm text-slate-400">Built by career coaches & AI experts with 50+ years combined experience.</p>
            </div>

            {/* 24/7 Support */}
            <div className="text-center">
              <div className="text-5xl mb-4">🌐</div>
              <h4 className="font-bold mb-2">24/7 Global Support</h4>
              <p className="text-sm text-slate-400">Email support in 10+ languages. We're here when you need us.</p>
            </div>
          </div>

          {/* Additional Trust Info */}
          <div className="mt-12 pt-12 border-t border-slate-700">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-2xl font-bold text-blue-400">50+</p>
                <p className="text-xs text-slate-400 mt-1">Countries Served</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-cyan-400">100K+</p>
                <p className="text-xs text-slate-400 mt-1">AI Coaching Sessions</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-400">2M+</p>
                <p className="text-xs text-slate-400 mt-1">Hours of Development</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-yellow-400">100%</p>
                <p className="text-xs text-slate-400 mt-1">Data Encrypted</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border-2 border-cyan-500/50 rounded-3xl p-8 md:p-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Career?</h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Start free today. Try LaunchCareer with 3 AI requests. No credit card, no commitment. Upgrade anytime.
          </p>
          <button
            onClick={() => document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 px-10 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/30"
          >
            Get Free Access Now
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 border-t border-slate-800">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          <div>
            <div className="text-3xl mb-2">🔒</div>
            <p className="text-xs text-slate-400">Secure & Encrypted</p>
            <p className="text-xs text-slate-500">Bank-level SSL</p>
          </div>
          <div>
            <div className="text-3xl mb-2">✅</div>
            <p className="text-xs text-slate-400">Trusted by 1000+</p>
            <p className="text-xs text-slate-500">Job Seekers Worldwide</p>
          </div>
          <div>
            <div className="text-3xl mb-2">⭐</div>
            <p className="text-xs text-slate-400">4.9/5 Rating</p>
            <p className="text-xs text-slate-500">200+ Reviews</p>
          </div>
          <div>
            <div className="text-3xl mb-2">🚀</div>
            <p className="text-xs text-slate-400">95% Success Rate</p>
            <p className="text-xs text-slate-500">Get Hired Faster</p>
          </div>
          <div>
            <div className="text-3xl mb-2">🌍</div>
            <p className="text-xs text-slate-400">Global Platform</p>
            <p className="text-xs text-slate-500">Used Worldwide</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800 py-12 mt-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Rocket className="w-6 h-6 text-cyan-400" />
                <span className="font-bold text-lg">LaunchCareer</span>
              </div>
              <p className="text-sm text-slate-400">AI-powered career coaching platform helping professionals worldwide land their dream jobs.</p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <div className="space-y-2 text-sm">
                <a href="#" className="text-slate-400 hover:text-slate-300 transition-colors block">About Us</a>
                <a href="#" className="text-slate-400 hover:text-slate-300 transition-colors block">Blog</a>
                <a href="#" className="text-slate-400 hover:text-slate-300 transition-colors block">Careers</a>
                <a href="#" className="text-slate-400 hover:text-slate-300 transition-colors block">Press</a>
              </div>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-bold mb-4">Support & Legal</h4>
              <div className="space-y-2 text-sm">
                <a href="#" className="text-slate-400 hover:text-slate-300 transition-colors block">Privacy Policy</a>
                <a href="#" className="text-slate-400 hover:text-slate-300 transition-colors block">Terms of Service</a>
                <a href="#" className="text-slate-400 hover:text-slate-300 transition-colors block">Cookie Policy</a>
              </div>
            </div>
          </div>

          {/* Email Support Button */}
          <div className="bg-gradient-to-r from-blue-600/10 to-cyan-600/10 border border-cyan-500/30 rounded-xl p-6 mb-8 text-center">
            <p className="text-slate-300 mb-4 font-semibold">Need Help? Get in Touch</p>
            <a
              href="mailto:jameskeen474@gmail.com"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 px-8 py-3 rounded-lg font-bold transition-all transform hover:scale-105"
            >
              📧 Email Support: jameskeen474@gmail.com
            </a>
            <p className="text-xs text-slate-500 mt-3">Expect a response within 24 hours</p>
          </div>

          {/* Bottom Copyright */}
          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-slate-400 mb-3">© 2025 LaunchCareer. Trusted worldwide by ambitious professionals.</p>
            <p className="text-xs text-slate-500">
              🌍 Available in 50+ countries | 💳 Secure Payments via Paystack | 🔐 Your data is safe and encrypted
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animate-fade-in { animation: fade-in 0.8s ease-out; }
      `}</style>
    </div>
  );
}