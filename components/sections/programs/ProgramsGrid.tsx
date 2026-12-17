"use client"

type ProgramCard = {
  name: string
  anchor?: string
  tagline?: string
  badge?: string
  badgeColor?: string
  badgeBg?: string
  description: string
  details: string
  highlight: string
  price: number | null
  originalPrice?: number
  saleLabel?: string
  statusLabel?: string
  bookingUrl: string
  buttonLabel: string
  features?: string[]
  principle?: string
  featured?: boolean
}

type ProgramSection = {
  title: string
  eyebrow: string
  description: string
  programs: ProgramCard[]
}

const PROGRAM_SECTIONS: ProgramSection[] = [
  {
    title: "Additional Programs & Specialized Training",
    eyebrow: "Build Your Skills",
    description: "Choose focused education and coaching to strengthen specific parts of your trading journey.",
    programs: [
      {
        name: "The Premarket Drip",
        anchor: "premarket-drip",
        tagline: "Trade Early. Take Your Percentage. Start Your Day.",
        badge: "Live Class",
        badgeColor: "#7a4f00",
        badgeBg: "#fef3e2",
        description: "Trade the premarket with ease. What if your trading day could be over before your day even begins? Not everybody can sit in front of the market at 9:30 AM. Some people are packing lunches, getting children to school, commuting, or clocking in. Others simply do not want trading to consume their entire morning. The Premarket Drip was built for them.",
        details: "6:00–8:00 AM ET · Available dates shown when scheduling",
        highlight: "A focused early-morning trading experience",
        principle: "The promise isn’t “more money.” It’s a better trading lifestyle.",
        price: 499,
        originalPrice: 1299,
        saleLabel: "Sale Price",
        bookingUrl: "https://httpsarlettathefriendlytraderasme.as.me/?appointmentType=98438296",
        buttonLabel: "Reserve Your Seat",
      },
      {
        name: "First Drip",
        anchor: "first-drip",
        badge: "Beginner",
        badgeColor: "#1a6b3c",
        badgeBg: "#e6f4ed",
        description: "Your first step into trading. Learn the fundamentals of options trading in a simple, structured environment, including charts, terminology, and risk management.",
        details: "A solid foundation before advanced strategies",
        highlight: "Perfect for brand-new traders",
        price: 299,
        originalPrice: 499,
        saleLabel: "End-of-Year Sale",
        bookingUrl: "https://httpsarlettathefriendlytraderasme.as.me/?appointmentType=88264742",
        buttonLabel: "Book This Class",
      },
      {
        name: "Junior Drippers™",
        anchor: "junior-drippers",
        badge: "Kids • Free",
        badgeColor: "#1a6b3c",
        badgeBg: "#e6f4ed",
        description: "Big money habits start small. Junior Drippers is a fun, age-appropriate ATFT class that helps kids build confidence talking about money while exploring how the stock market works. They’ll connect everyday choices about saving and spending to bigger ideas about investing and trading, learn to read basic stock charts, and explore why prices move. Along the way, they’ll discover why patience, discipline, and managing risk matter more than chasing a quick win.",
        details: "Next class: Saturday, December 19, 2026 at 1:00 p.m. ET · Online via Zoom",
        highlight: "Held quarterly · No trading experience needed—just curiosity!",
        price: null,
        statusLabel: "Free quarterly trading class for kids",
        bookingUrl: "https://httpsarlettathefriendlytraderasme.as.me/?appointmentType=101653180",
        buttonLabel: "Register for Free",
      },
    ],
  },
  {
    title: "Build a Portfolio With Purpose",
    eyebrow: "Long-Term Investing",
    description: "Learn how to build, evaluate, and maintain a long-term investment portfolio designed around your life—not a list of popular tickers.",
    programs: [
      {
        name: "A+ Portfolio™",
        tagline: "Build It. Understand It. Grow It.",
        badge: "Portfolio Building Experience",
        badgeColor: "#7a4f00",
        badgeBg: "#fef3e2",
        description: "A comprehensive experience for investors starting with cash or reviewing investments they already own. Coach Arletta teaches the framework behind a properly structured portfolio so you can understand what you own, why you own it, and how each investment supports your goals. This is not a stock-pick class—you will learn how to build and maintain a portfolio with purpose.",
        details: "Includes the A+ Portfolio Checkup™ framework for evaluating investments you already own",
        highlight: "Suitable for both new investors and people with an existing portfolio",
        price: 499,
        originalPrice: 1250,
        saleLabel: "End-of-Year Sale",
        bookingUrl: "https://httpsarlettathefriendlytraderasme.as.me/?appointmentType=88265934",
        buttonLabel: "Schedule A+ Portfolio™",
        features: [
          "Define your goals, time horizon, and risk tolerance",
          "Understand taxable brokerage and retirement accounts",
          "Create an appropriate asset-allocation strategy",
          "Understand ETFs, REITs, and real-estate exposure",
          "Evaluate long-term individual stocks",
          "Identify portfolio overlap and overconcentration",
          "Understand growth, income, and diversification",
          "Use basic support and resistance for long-term entries",
          "Create a Dollar Cost Averaging (DCA) strategy",
          "Review and rebalance your portfolio over time",
        ],
        principle: "ATFT Portfolio Rule #1: Never start with the ticker. Start with the person.™",
        featured: true,
      },
    ],
  },
  {
    title: "Master Your Strategy",
    eyebrow: "Build Your Edge",
    description: "Strengthen your execution with focused strategies designed for different markets and trading styles.",
    programs: [
      {
        name: "Swing Drip",
        anchor: "swing-drip",
        badge: "Intermediate",
        badgeColor: "#7a4f00",
        badgeBg: "#fef3e2",
        description: "Master the art of swing trading. Learn to identify high-probability opportunities, manage risk, and hold positions with confidence using the ATFT Swing Strategy.",
        details: "Designed for multi-day trades",
        highlight: "Ideal when you cannot watch the market all day",
        price: 499,
        originalPrice: 1499,
        saleLabel: "End-of-Year Sale",
        bookingUrl: "https://httpsarlettathefriendlytraderasme.as.me/?appointmentType=88265071",
        buttonLabel: "Book This Class",
      },
      {
        name: "Futures Drip",
        anchor: "futures-drip",
        badge: "Advanced",
        badgeColor: "#8B1a1a",
        badgeBg: "#fde8e8",
        description: "Trade the futures market with confidence. Learn Coach Arletta's futures strategy using the J20 System, proper risk management, and structured trade execution.",
        details: "Learn futures from the ground up",
        highlight: "Build consistency and disciplined execution",
        price: 499,
        originalPrice: 1499,
        saleLabel: "End-of-Year Sale",
        bookingUrl: "https://httpsarlettathefriendlytraderasme.as.me/?appointmentType=88265110",
        buttonLabel: "Book This Class",
      },
      {
        name: "AMAC Strategy",
        anchor: "amac-strategy",
        badge: "Advanced",
        badgeColor: "#8B1a1a",
        badgeBg: "#fde8e8",
        description: "Add another edge to your trading. Combine the power of the MACD with the ATFT J20 System to identify stronger confirmations and higher-probability trade opportunities.",
        details: "Complements—not replaces—your current plan",
        highlight: "Increase confidence and improve trade quality",
        price: 249,
        bookingUrl: "https://httpsarlettathefriendlytraderasme.as.me/?appointmentType=88719089",
        buttonLabel: "Book This Class",
      },
    ],
  },
  {
    title: "Get Personal Coaching",
    eyebrow: "Focused Support",
    description: "Get direct guidance tailored to your mindset, habits, execution, and individual goals.",
    programs: [
      {
        name: "Private Coaching with Coach Trent",
        description: "Personalized guidance when you need it most. Meet privately with Coach Trent for support with mindset, accountability, trading habits, confidence, and execution.",
        details: "Available with Coach Trent",
        highlight: "Mindset, accountability, and execution support",
        price: 150,
        bookingUrl: "https://httpsarlettathefriendlytraderasme.as.me/?appointmentType=88265481",
        buttonLabel: "Book This Session",
      },
      {
        name: "Strategy Reset with Coach Arletta",
        description: "One conversation can change everything. This private session is for traders who feel stuck, overwhelmed, inconsistent, or need clarity. Identify what is holding you back and leave with a personalized action plan.",
        details: "Risk, mindset, discipline, strategy, or business growth",
        highlight: "Application and appointment required",
        price: 1299,
        bookingUrl: "https://forms.gle/Sd7nEo5uAWfVbCPT6",
        buttonLabel: "Apply for This Session",
      },
    ],
  },
  {
    title: "Premium Experiences",
    eyebrow: "Work Directly with Coach Arletta",
    description: "Go deeper with private, high-touch experiences designed for serious traders and leaders.",
    programs: [
      {
        name: "The J20 Trading Foundation",
        description: "Direct instruction with the founder of ATFT. Learn the complete ATFT Options Trading System directly from Coach Arletta, including options trading fundamentals, the J20 Strategy, risk management, trade execution, and more.",
        details: "This class is for traders who want to learn the trading system directly from Coach Arletta",
        highlight: "Appointment required",
        price: 499,
        originalPrice: 1250,
        saleLabel: "End-of-Year Sale",
        bookingUrl: "https://forms.gle/Sd7nEo5uAWfVbCPT6",
        buttonLabel: "Apply for This Session",
      },
      {
        name: "Dual Strategy Experience",
        description: "The client chooses ONE advanced path to pair with the foundation. OPTION A is Trading Foundations + Swing and OPTION B is Trading Foundations + Futures.", 
        details: "This class is for traders who want to go further than just learning the fundamentals of trading.",
        highlight: "Application and appointment required",
        price: 2499,
        bookingUrl: "https://forms.gle/Sd7nEo5uAWfVbCPT6",
        buttonLabel: "Apply for This Session",
      },
      {
        name: "Complete Trading Experience",
        description: "The complete private trading experience. This comprehensive program covers trading foundations, J20, compounding, swing trading, futures, and 30 days of peer coaching.",
        details: "30 days of peer coaching and support included.",
        highlight: "Application and appointment required",
        price: 4999,
        bookingUrl: "https://forms.gle/Sd7nEo5uAWfVbCPT6",
        buttonLabel: "Apply for This Program",
      },
    ],
  },
  {
    title: "ATFT Peer Coaching",
    eyebrow: "Accountability & Support",
    description: "Get personalized one-on-one accountability, encouragement, and structure to help you trade with greater consistency and discipline.",
    programs: [
      {
        name: "30-Day Peer Coaching",
        badge: "Short-Term Support",
        badgeColor: "#1a6b3c",
        badgeBg: "#e6f4ed",
        description: "A focused 30-day coaching experience for traders who need a reset, additional accountability, or help getting back on track.",
        details: "Includes 4 weekly one-on-one sessions",
        highlight: "Ideal for short-term accountability and focus",
        price: 499,
        bookingUrl: "https://buy.stripe.com/9B67sL9gf7Fzg9k9rYb3q0o",
        buttonLabel: "Purchase This Program",
      },
      {
        name: "90-Day Peer Coaching",
        badge: "Extended Support",
        badgeColor: "#7a4f00",
        badgeBg: "#fef3e2",
        description: "A 90-day coaching experience designed to help you establish stronger habits, improve consistency, and work through recurring trading patterns.",
        details: "Includes 12 weekly one-on-one sessions",
        highlight: "Build stronger discipline and consistency",
        price: 1299,
        bookingUrl: "https://buy.stripe.com/5kQ00j0JJ6Bv5uG6fMb3q0p",
        buttonLabel: "Purchase This Program",
      },
      {
        name: "6-Month Peer Coaching",
        badge: "Comprehensive Support",
        badgeColor: "#8B1a1a",
        badgeBg: "#fde8e8",
        description: "Long-term personalized coaching for traders who want consistent accountability and support while developing sustainable trading habits.",
        details: "Includes weekly one-on-one sessions for 6 months",
        highlight: "Our most comprehensive accountability option",
        price: 2399,
        bookingUrl: "https://buy.stripe.com/dRmdR93VVaRL3myfQmb3q0q",
        buttonLabel: "Purchase This Program",
      },
    ],
  },
  {
    title: "Members Only",
    eyebrow: "ATFT Member Events",
    description: "Exclusive classes and events available to current ATFT members.",
    programs: [
      {
        name: "Saturday Meetup",
        anchor: "saturday-meetup",
        badge: "Members Only",
        badgeColor: "#7a4f00",
        badgeBg: "#fef3e2",
        description: "A hybrid community meetup for current ATFT members to connect, learn, and grow together. In-person seating is limited and requires advance registration. Virtual access details are shared inside the ATFT community.",
        details: "November 7 and December 5 · 10:00 AM–12:00 PM ET",
        highlight: "In-person registration is for current ATFT members only",
        price: null,
        statusLabel: "Members Only · No Fee",
        bookingUrl: "https://httpsarlettathefriendlytraderasme.as.me/?appointmentType=100049116",
        buttonLabel: "Register In Person",
      },
      {
        name: "The DRIP Room",
        anchor: "drip-room",
        badge: "Members Only",
        badgeColor: "#8b6914",
        badgeBg: "#fbf6ec",
        description: "An exclusive session for active 5% Drippers community members. Details and schedule are shared inside the Mighty Networks community. Active membership is required to book.",
        details: "Active 5% Drippers membership required",
        highlight: "Members are verified before class",
        price: null,
        statusLabel: "Members Only",
        bookingUrl: "https://httpsarlettathefriendlytraderasme.as.me/?appointmentType=88266056",
        buttonLabel: "Book This Class",
      },
    ],
  },
]

const gradientBg = "linear-gradient(135deg, #C9A84C 0%, #E8C96A 40%, #C9A84C 100%)"
const cardStyle = { border: "1px solid rgba(201,168,76,0.15)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }
const dividerStyle = { borderTop: "1px solid rgba(201,168,76,0.12)" }
const dotStyle = { background: "#C9A84C" }

const getGridClass = (programs: ProgramCard[]) => {
  if (programs.length === 1) return `grid grid-cols-1 ${programs[0].featured ? "max-w-4xl" : "max-w-md"} mx-auto`
  if (programs.length === 2) return "grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto"
  return "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
}

export default function ProgramsGrid() {
  return (
    <section className="bg-brand-white" style={{ paddingTop: "3rem", paddingBottom: "3rem" }}>
      <div className="max-w-site mx-auto px-6">
        <div className="flex flex-col gap-14">
          {PROGRAM_SECTIONS.map((section) => (
            <div key={section.title}>
              <div className="flex flex-col items-center gap-2 mb-7 text-center">
                <div className="flex items-center gap-3">
                  <div className="h-px w-6" style={{ background: "#C9A84C" }} />
                  <span className="text-xs font-semibold tracking-widest uppercase text-gold">{section.eyebrow}</span>
                  <div className="h-px w-6" style={{ background: "#C9A84C" }} />
                </div>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-brand-black">{section.title}</h2>
                <p className="text-sm text-brand-brown max-w-xl leading-relaxed">{section.description}</p>
              </div>

              <div className={`${getGridClass(section.programs)} gap-6 items-stretch`}>
                {section.programs.map((program) => (
                  <div
                    id={program.anchor}
                    key={program.name}
                    className={`scroll-mt-36 flex flex-col gap-4 rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 bg-brand-white ${program.name === "First Drip" ? "self-start" : ""}`}
                    style={cardStyle}
                  >
                    {program.badge && (
                      <span className="self-start text-xs font-semibold px-3 py-1 rounded-full" style={{ background: program.badgeBg, color: program.badgeColor }}>{program.badge}</span>
                    )}
                    <h4 className="font-display text-xl font-bold text-brand-black leading-tight">{program.name}</h4>
                    {program.tagline && <p className="font-display text-lg italic text-gold">{program.tagline}</p>}
                    <p className="text-sm text-brand-brown leading-relaxed flex-1">{program.description}</p>

                    {program.features && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 rounded-xl p-5" style={{ background: "rgba(201,168,76,0.06)" }}>
                        {program.features.map((feature) => (
                          <div key={feature} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={dotStyle} />
                            <span className="text-xs text-brand-brown leading-relaxed">{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {program.principle && (
                      <p className="font-display text-lg italic leading-relaxed text-brand-black border-l-2 border-gold pl-4">{program.principle}</p>
                    )}

                    {program.price ? (
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        {program.originalPrice && (
                          <span className="text-sm text-brand-brown">
                            Regular Price: <span className="line-through">${program.originalPrice.toLocaleString()}</span>
                          </span>
                        )}
                        <span className="text-sm text-brand-brown">{program.saleLabel ?? "Investment"}:</span>
                        <span className="text-2xl font-bold font-display" style={{ color: "#C9A84C" }}>${program.price.toLocaleString()}</span>
                      </div>
                    ) : (
                      <div className="text-sm font-semibold" style={{ color: "#C9A84C" }}>{program.statusLabel ?? "Application Required"}</div>
                    )}

                    <div className="flex flex-col gap-2 pt-3" style={dividerStyle}>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={dotStyle} />
                        <span className="text-xs text-brand-brown">{program.details}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={dotStyle} />
                        <span className="text-xs font-medium" style={{ color: "#8B6914" }}>{program.highlight}</span>
                      </div>
                    </div>

                    <a href={program.bookingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3 rounded-md text-sm font-semibold text-brand-black hover:opacity-90 transition-all duration-200 mt-2" style={{ background: gradientBg }}>{program.buttonLabel}</a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs mt-12" style={{ color: "rgba(107,92,62,0.5)" }}>We are not licensed financial advisors. All sessions are educational in nature. Trading involves risk and results are never guaranteed.</p>
      </div>
    </section>
  )
}
