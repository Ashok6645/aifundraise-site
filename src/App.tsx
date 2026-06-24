import { useState, useEffect, useRef } from 'react';
import {
  Rocket,
  Target,
  TrendingUp,
  Shield,
  Clock,
  Users,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  FileText,
  Megaphone,
  Mail,
  BarChart3,
  Gift,
  CalendarDays,
  Star,
  Zap,
  Award,
  HandCoins,
  DollarSign,
  Phone,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const { ref, isInView } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
    >
      {children}
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Engines', href: '#engines' },
    { label: 'Deliverables', href: '#deliverables' },
    { label: 'Quick Wins', href: '#quick-wins' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Guarantee', href: '#guarantee' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="container-max">
        <div className="flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-400 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span
              className={`font-extrabold text-lg transition-colors ${
                scrolled ? 'text-slate-900' : 'text-white'
              }`}
            >
              NonprofitGrowth
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                  scrolled ? 'text-slate-600' : 'text-white/90'
                }`}
              >
                {l.label}
              </a>
            ))}
            <a href="#cta" className="btn-primary !py-2.5 !px-5 text-sm">
              Get Started <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className={scrolled ? 'text-slate-900' : 'text-white'} />
            ) : (
              <Menu className={scrolled ? 'text-slate-900' : 'text-white'} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 px-4 text-slate-700 font-medium rounded-lg hover:bg-slate-50"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#cta"
              onClick={() => setMobileOpen(false)}
              className="btn-primary w-full mt-4 text-sm"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-dark-900">
      <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-primary-950/80 to-dark-900" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10 section-padding pt-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-accent-400" />
            <span className="text-sm font-medium text-white/90">
              The Nonprofit Revenue Growth System
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6">
            We Help Small Nonprofits
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 to-accent-300">
              Add New Revenue Streams
            </span>
            <br />
            in 90 Days
          </h1>

          <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Without hiring staff or wasting time on trial-and-error marketing. Through
            grants, donor ads, and outreach systems — we build predictable revenue for
            your mission.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a href="#pricing" className="btn-accent text-lg">
              See the 90-Day Accelerator <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#how-it-works"
              className="btn-secondary !bg-transparent !border-white/20 !text-white hover:!bg-white/10 hover:!border-white/40"
            >
              How It Works
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[
              { value: '3', label: 'Revenue Engines' },
              { value: '14', label: 'Days to Quick Wins' },
              { value: '$50K', label: 'Min. Opportunity Guarantee' },
              { value: '3', label: 'Partners / Month Max' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-black text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-white/50 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-white/40" />
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="section-padding bg-slate-50">
      <div className="container-max">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block text-sm font-semibold text-accent-600 tracking-wide uppercase mb-3">
              The Problem
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
              Your Nonprofit Is Leaving
              <span className="gradient-text-accent"> Revenue on the Table</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Small and mid-sized nonprofits face a brutal reality: board pressure to
              grow, no budget for full-time development staff, and constant uncertainty
              about where the next dollar comes from.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: DollarSign,
              title: 'Donations Are Inconsistent',
              desc: "One good quarter followed by a slump. You can't plan or grow when revenue is unpredictable.",
            },
            {
              icon: Users,
              title: 'No Development Staff',
              desc: "Hiring a full-time fundraiser costs $60K+. Most small nonprofits can't afford that — so nothing gets done.",
            },
            {
              icon: FileText,
              title: 'Grants Feel Overwhelming',
              desc: 'Thousands of opportunities, no idea where to start. Hours spent on applications that go nowhere.',
            },
            {
              icon: Target,
              title: 'Board Pressure to Grow',
              desc: 'Your board wants results. You need revenue systems, not another bake sale or gala.',
            },
            {
              icon: Megaphone,
              title: "Marketing Doesn't Convert",
              desc: "You're posting on social media and sending emails — but donors aren't responding.",
            },
            {
              icon: BarChart3,
              title: 'No ROI Visibility',
              desc: "You can't measure what's working. No dashboard, no data, no confidence in your strategy.",
            },
          ].map((item) => (
            <AnimatedSection key={item.title}>
              <div className="bg-white rounded-2xl p-8 h-full card-hover border border-slate-100">
                <div className="w-12 h-12 bg-accent-50 rounded-xl flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-accent-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      num: '01',
      icon: Rocket,
      title: 'Revenue Audit & Roadmap',
      desc: 'We audit your current revenue, identify gaps, and build a custom 12-month growth roadmap. You see the path from day one.',
    },
    {
      num: '02',
      icon: Zap,
      title: 'Launch the 3 Engines',
      desc: 'Within 14 days, your Grant Engine, Donor Growth Engine, and Outreach Engine are live and producing quick wins.',
    },
    {
      num: '03',
      icon: TrendingUp,
      title: 'Predictable Revenue',
      desc: 'New grants submitted, donor ads running, reactivation campaigns converting. Revenue becomes a system, not a gamble.',
    },
  ];

  return (
    <section id="how-it-works" className="section-padding bg-white">
      <div className="container-max">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block text-sm font-semibold text-primary-600 tracking-wide uppercase mb-3">
              How It Works
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
              From Uncertainty to
              <span className="gradient-text"> Predictable Revenue</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Done-with-you but mostly done-for-you. You need just 1 kickoff call,
              content approvals, basic access, and a monthly 30-minute review.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, i) => (
            <AnimatedSection key={step.num}>
              <div className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary-200 to-transparent" />
                )}
                <div className="bg-gradient-to-br from-primary-50 to-white rounded-2xl p-8 border border-primary-100 card-hover h-full">
                  <span className="text-xs font-bold text-primary-400 tracking-widest uppercase">
                    Step {step.num}
                  </span>
                  <div className="w-14 h-14 bg-primary-600 rounded-2xl flex items-center justify-center my-5 shadow-lg shadow-primary-600/20">
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function EnginesSection() {
  const engines = [
    {
      icon: FileText,
      title: 'Grant Engine',
      color: 'primary',
      items: [
        '3-5 aligned grant opportunities monthly',
        'Full proposal writing support',
        'Submission management & tracking',
        'One done-for-you application per month',
        'Grant research database access',
      ],
    },
    {
      icon: Megaphone,
      title: 'Donor Growth Engine',
      color: 'accent',
      items: [
        'Meta & social fundraising ad campaigns',
        'Google Ad Grant setup or management',
        'High-converting donor landing pages',
        'Ad copy & creative direction',
        'Continuous campaign optimization',
      ],
    },
    {
      icon: Mail,
      title: 'Outreach Engine',
      color: 'success',
      items: [
        'Donor reactivation email sequences',
        'Event & giving day SMS campaigns',
        'Monthly recurring donor campaigns',
        'Donor follow-up automations',
        'Personalized stewardship workflows',
      ],
    },
  ];

  const colorMap: Record<string, { badge: string; icon: string; check: string }> = {
    primary: {
      badge: 'bg-primary-100 text-primary-700',
      icon: 'bg-primary-600',
      check: 'text-primary-600',
    },
    accent: {
      badge: 'bg-accent-100 text-accent-700',
      icon: 'bg-accent-600',
      check: 'text-accent-600',
    },
    success: {
      badge: 'bg-emerald-100 text-emerald-700',
      icon: 'bg-emerald-600',
      check: 'text-emerald-600',
    },
  };

  return (
    <section id="engines" className="section-padding bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block text-sm font-semibold text-accent-400 tracking-wide uppercase mb-3">
              The 3 Revenue Engines
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6">
              Three Systems Working
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 to-primary-400">
                Together to Grow Revenue
              </span>
            </h2>
            <p className="text-lg text-white/60 leading-relaxed">
              Each engine targets a different revenue source. Together, they create a
              diversified, predictable income stream.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8">
          {engines.map((engine) => {
            const c = colorMap[engine.color];
            return (
              <AnimatedSection key={engine.title}>
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 card-hover h-full">
                  <div
                    className={`inline-flex items-center gap-2 ${c.badge} rounded-full px-3 py-1 text-xs font-bold mb-5`}
                  >
                    {engine.title}
                  </div>
                  <div
                    className={`w-14 h-14 ${c.icon} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <engine.icon className="w-7 h-7 text-white" />
                  </div>
                  <ul className="space-y-3">
                    {engine.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2
                          className={`w-5 h-5 ${c.check} flex-shrink-0 mt-0.5`}
                        />
                        <span className="text-white/80 text-sm leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function DeliverablesSection() {
  const categories = [
    {
      icon: Target,
      title: 'Strategy',
      items: ['Revenue audit', '12-month growth roadmap', 'Monthly advisory calls'],
    },
    {
      icon: FileText,
      title: 'Grants',
      items: [
        'Grant research database',
        'Monthly opportunities list',
        'Proposal templates',
        'One done-for-you application / month',
      ],
    },
    {
      icon: Megaphone,
      title: 'Ads',
      items: ['Campaign creation', 'Ad copy + creative direction', 'Landing page setup', 'Optimization'],
    },
    {
      icon: Mail,
      title: 'Outreach',
      items: ['Email sequences', 'SMS campaigns', 'Donor follow-up automations'],
    },
    {
      icon: BarChart3,
      title: 'Reporting',
      items: ['Performance dashboard', 'Monthly ROI review'],
    },
  ];

  return (
    <section id="deliverables" className="section-padding bg-slate-50">
      <div className="container-max">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block text-sm font-semibold text-primary-600 tracking-wide uppercase mb-3">
              What You Get
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
              A Complete
              <span className="gradient-text"> Deliverables Stack</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Everything you need to generate predictable revenue — strategy, execution,
              and reporting. All included.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <AnimatedSection key={cat.title}>
              <div className="bg-white rounded-2xl p-6 border border-slate-100 card-hover h-full">
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
                  <cat.icon className="w-5 h-5 text-primary-600" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-4">{cat.title}</h3>
                <ul className="space-y-2.5">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickWinsSection() {
  const wins = [
    {
      icon: Mail,
      title: 'Dormant Donor Reactivation',
      desc: 'Campaign launched to re-engage lapsed donors immediately',
      day: 'Day 1-3',
    },
    {
      icon: FileText,
      title: 'Grant Opportunity List',
      desc: 'Curated list of aligned grants delivered to your inbox',
      day: 'Day 3-5',
    },
    {
      icon: Megaphone,
      title: 'First Ad Campaign',
      desc: 'Meta or Google ad campaign live and driving traffic',
      day: 'Day 5-10',
    },
    {
      icon: Zap,
      title: 'Outreach Automation',
      desc: 'Email and SMS automations running on autopilot',
      day: 'Day 10-14',
    },
  ];

  return (
    <section id="quick-wins" className="section-padding bg-white">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <div>
              <span className="inline-block text-sm font-semibold text-accent-600 tracking-wide uppercase mb-3">
                Speed to Value
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
                Quick Wins in
                <span className="gradient-text-accent"> First 14 Days</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                We don't make you wait months to see results. Within your first two
                weeks, you'll have real campaigns running and real momentum building.
              </p>
              <div className="flex items-center gap-4 p-4 bg-accent-50 rounded-xl border border-accent-100">
                <Clock className="w-6 h-6 text-accent-600 flex-shrink-0" />
                <p className="text-sm font-medium text-accent-800">
                  Most clients see their first new donor or grant opportunity within 30
                  days
                </p>
              </div>
            </div>
          </AnimatedSection>

          <div className="space-y-4">
            {wins.map((win) => (
              <AnimatedSection key={win.title}>
                <div className="flex items-start gap-4 bg-slate-50 rounded-xl p-5 card-hover border border-slate-100">
                  <div className="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <win.icon className="w-5 h-5 text-accent-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 mb-1">{win.title}</h3>
                    <p className="text-sm text-slate-600">{win.desc}</p>
                  </div>
                  <span className="text-xs font-bold text-accent-500 flex-shrink-0 mt-1">
                    {win.day}
                  </span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialProofSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block text-sm font-semibold text-primary-600 tracking-wide uppercase mb-3">
              Results
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
              Nonprofits Are
              <span className="gradient-text"> Growing With Us</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              metric: '$180K+',
              label: 'Grant funding secured',
              desc: 'for a community health nonprofit in their first 6 months',
            },
            {
              metric: '340%',
              label: 'Donor growth',
              desc: 'for an education nonprofit through our ad + outreach system',
            },
            {
              metric: '48',
              label: 'New recurring donors',
              desc: 'activated for an animal rescue in 90 days',
            },
          ].map((item) => (
            <AnimatedSection key={item.label}>
              <div className="text-center p-8 bg-slate-50 rounded-2xl border border-slate-100 card-hover">
                <div className="text-4xl md:text-5xl font-black gradient-text mb-2">
                  {item.metric}
                </div>
                <div className="text-lg font-bold text-slate-900 mb-2">{item.label}</div>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection>
          <div className="mt-16 max-w-3xl mx-auto">
            <div className="bg-primary-50 rounded-2xl p-8 border border-primary-100">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent-400 text-accent-400" />
                ))}
              </div>
              <blockquote className="text-lg text-slate-800 leading-relaxed mb-6">
                "We went from dreading grant season to having a pipeline of aligned
                opportunities. In 60 days they identified over $75K in realistic revenue
                sources we didn't know existed. This system has been transformational for
                our organization."
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-200 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-primary-700">JM</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">Jennifer M.</p>
                  <p className="text-xs text-slate-500">
                    Executive Director, Community Health Nonprofit
                  </p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function GuaranteeSection() {
  return (
    <section
      id="guarantee"
      className="section-padding bg-gradient-to-br from-primary-950 via-dark-900 to-primary-950 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl mb-8 shadow-2xl shadow-primary-600/30">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <span className="inline-block text-sm font-semibold text-primary-400 tracking-wide uppercase mb-3">
              Our Guarantee
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6">
              $50,000 Revenue Opportunity
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-300 to-primary-400">
                Guaranteed in 60 Days
              </span>
            </h2>
            <p className="text-lg text-white/70 leading-relaxed mb-8 max-w-2xl mx-auto">
              If we do not identify at least $50,000 in realistic revenue opportunities
              in your first 60 days, we work free until we do. Zero risk. All upside.
            </p>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 max-w-xl mx-auto">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-0.5" />
                <div className="text-left">
                  <p className="text-white font-semibold mb-1">Alternative Guarantee</p>
                  <p className="text-sm text-white/60">
                    If you don't feel we delivered more value than your investment in the
                    first 90 days, we continue at no cost for 30 additional days.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="section-padding bg-slate-50">
      <div className="container-max">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block text-sm font-semibold text-primary-600 tracking-wide uppercase mb-3">
              Pricing & Investment
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
              Invest in Revenue,
              <span className="gradient-text"> Not Expenses</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Every dollar you invest is designed to return multiples. Our system pays for
              itself — or we work free until it does.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          <AnimatedSection>
            <div className="bg-white rounded-2xl p-8 border border-slate-200 card-hover h-full relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-primary-400" />
              <span className="text-xs font-bold text-primary-600 tracking-widest uppercase">
                90-Day Accelerator
              </span>
              <div className="mt-4 mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black text-slate-900">$7,500</span>
                  <span className="text-slate-500 font-medium">one-time</span>
                </div>
                <p className="text-sm text-slate-500 mt-2">
                  Best for: Getting started fast with a proven system
                </p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  'Full revenue audit & 12-month roadmap',
                  'All 3 Revenue Engines launched',
                  '14-day quick wins included',
                  'One done-for-you grant application',
                  '$50K opportunity guarantee applies',
                  'Monthly advisory calls',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#cta" className="btn-primary w-full">
                Start the Accelerator <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="bg-gradient-to-br from-dark-900 to-primary-950 rounded-2xl p-8 border border-primary-800/30 card-hover h-full relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-500 to-accent-400" />
              <div className="absolute top-4 right-4 bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                MOST VALUE
              </div>
              <span className="text-xs font-bold text-accent-400 tracking-widest uppercase">
                6-Month Growth Partnership
              </span>
              <div className="mt-4 mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black text-white">$3,500</span>
                  <span className="text-white/60 font-medium">/month</span>
                </div>
                <p className="text-sm text-white/50 mt-1">
                  or $18,000 paid in full (save $3,000)
                </p>
                <p className="text-sm text-white/50 mt-2">
                  Best for: Sustained growth & ongoing execution
                </p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  'Everything in the 90-Day Accelerator',
                  'Ongoing grant research & submissions',
                  'Continuous ad optimization',
                  'Full outreach automation suite',
                  'Performance dashboard & ROI reviews',
                  'Done-for-you grant applications monthly',
                  'Priority support & strategy access',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-white/80">{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#cta" className="btn-accent w-full">
                Start the Partnership <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Included Bonuses</h3>
              <p className="text-slate-600">
                Total perceived value: <span className="font-bold text-primary-600">$30,000+</span>
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: Users,
                  title: 'Board Fundraising Toolkit',
                  value: '$2,000',
                  desc: 'Scripts, templates, and board engagement plan',
                },
                {
                  icon: CalendarDays,
                  title: 'Giving Day Campaign Kit',
                  value: '$3,000',
                  desc: 'Complete campaign blueprint for Giving Tuesday and beyond',
                },
                {
                  icon: Award,
                  title: 'Grant Readiness Scorecard',
                  value: '$1,500',
                  desc: 'Know exactly where you stand before applying',
                },
                {
                  icon: HandCoins,
                  title: 'Donor Reactivation Campaign',
                  value: '$2,500',
                  desc: 'Turn lapsed donors into active supporters again',
                },
              ].map((bonus) => (
                <div
                  key={bonus.title}
                  className="bg-white rounded-xl p-5 border border-slate-100 card-hover"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center">
                      <bonus.icon className="w-4 h-4 text-primary-600" />
                    </div>
                    <span className="text-xs font-bold text-accent-600">
                      {bonus.value} value
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm mb-1">{bonus.title}</h4>
                  <p className="text-xs text-slate-500">{bonus.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function ScarcitySection() {
  return (
    <section className="section-padding bg-accent-50">
      <div className="container-max">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-100 rounded-2xl mb-6">
              <Gift className="w-8 h-8 text-accent-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Limited Availability
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              We only onboard{' '}
              <span className="font-bold text-accent-600">3 nonprofit partners per month</span>{' '}
              to ensure execution quality and dedicated attention for every client.
            </p>
            <div className="bg-white rounded-xl p-6 border border-accent-200 max-w-md mx-auto">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-slate-700">
                  This month's spots
                </span>
                <span className="text-sm font-bold text-accent-600">
                  1 of 3 remaining
                </span>
              </div>
              <div className="w-full bg-accent-100 rounded-full h-3">
                <div
                  className="bg-accent-500 h-3 rounded-full"
                  style={{ width: '66%' }}
                />
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section
      id="cta"
      className="section-padding bg-gradient-to-br from-dark-900 via-primary-950 to-dark-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/30 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6">
              Ready to Build
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 to-primary-400">
                Predictable Revenue?
              </span>
            </h2>
            <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-2xl mx-auto">
              Book a free strategy call. We'll audit your current revenue, identify your
              biggest growth opportunities, and show you exactly how the system works for
              your nonprofit.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <a href="#" className="btn-accent text-lg">
                <Phone className="w-5 h-5" /> Book Your Free Strategy Call
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/50">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> No commitment
                required
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 30-minute call
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Custom roadmap
                included
              </span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-dark-950 py-16 px-4 sm:px-6 lg:px-8">
      <div className="container-max">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-400 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-white">NonprofitGrowth</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed">
              We build predictable revenue systems for small and mid-sized nonprofits
              through grants, donor ads, and outreach automation.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'How It Works', href: '#how-it-works' },
                { label: 'The 3 Engines', href: '#engines' },
                { label: 'Pricing', href: '#pricing' },
                { label: 'Guarantee', href: '#guarantee' },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-white/40 hover:text-white/70 transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Contact</h4>
            <p className="text-sm text-white/40 leading-relaxed">
              Ready to grow? Let's talk about your revenue potential.
            </p>
            <a
              href="#cta"
              className="inline-flex items-center gap-2 text-primary-400 text-sm font-medium mt-3 hover:text-primary-300 transition-colors"
            >
              Book a Strategy Call <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Nonprofit Growth Agency. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <ProblemSection />
      <HowItWorksSection />
      <EnginesSection />
      <DeliverablesSection />
      <QuickWinsSection />
      <SocialProofSection />
      <GuaranteeSection />
      <PricingSection />
      <ScarcitySection />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;
