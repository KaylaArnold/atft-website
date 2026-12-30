export type PublicScheduleEvent = {
  id: string
  date: string
  time: string
  title: string
  description?: string
  type: "class" | "member" | "closure" | "appointment"
  href?: string
  linkLabel?: string
  location?: string
}

export type PublicScheduleMonth = {
  id: string
  label: string
  events: PublicScheduleEvent[]
}

export const PUBLIC_SCHEDULE: PublicScheduleMonth[] = [
  {
    id: "2027-01",
    label: "January 2027",
    events: [
      { id: "jan-4-cohort", date: "Jan 4–8", time: "9:30–10:30 AM ET", title: "Mini Drippers™ Cohort", type: "member" },
      { id: "jan-6-first", date: "Wed, Jan 6", time: "1:00–3:30 PM ET", title: "First Drip", type: "class", href: "/programs#first-drip" },
      { id: "jan-7-swing", date: "Thu, Jan 7", time: "1:00–3:30 PM ET", title: "Swing Drip", description: "Class price: $499.", type: "class", href: "/programs#swing-drip" },
      { id: "jan-8-private", date: "Fri, Jan 8", time: "By appointment only · 1 hour 45 minutes", title: "Private One-on-One with Coach Arletta", description: "Starting at $1,250. Choose one subject for personalized instruction.", type: "appointment", href: "/contact", linkLabel: "Ask about availability" },
      { id: "jan-11-cohort", date: "Jan 11–15", time: "9:30–10:30 AM ET", title: "Mini Drippers™ Cohort", type: "member" },
      { id: "jan-13-first", date: "Wed, Jan 13", time: "1:00–3:30 PM ET", title: "First Drip", type: "class", href: "/programs#first-drip" },
      { id: "jan-14-futures", date: "Thu, Jan 14", time: "1:00–3:30 PM ET", title: "Futures Drip", description: "Class price: $499.", type: "class", href: "/programs#futures-drip" },
      { id: "jan-15-private", date: "Fri, Jan 15", time: "By appointment only · 1 hour 45 minutes", title: "Private One-on-One with Coach Arletta", description: "Starting at $1,250. Choose one subject for personalized instruction.", type: "appointment", href: "/contact", linkLabel: "Ask about availability" },
      { id: "jan-19-cohort", date: "Jan 19–22", time: "9:30–10:30 AM ET", title: "Mini Drippers™ Cohort", type: "member" },
      { id: "jan-20-first", date: "Wed, Jan 20", time: "1:00–3:30 PM ET", title: "First Drip", type: "class", href: "/programs#first-drip" },
      { id: "jan-21-one-hour", date: "Thu, Jan 21", time: "1:00–2:30 PM ET", title: "Power of the One-Hour Time Frame", description: "Class price: $299.", type: "class", href: "/contact", linkLabel: "Ask about booking" },
      { id: "jan-22-private", date: "Fri, Jan 22", time: "By appointment only · 1 hour 45 minutes", title: "Private One-on-One with Coach Arletta", description: "Starting at $1,250. Choose one subject for personalized instruction.", type: "appointment", href: "/contact", linkLabel: "Ask about availability" },
      { id: "jan-25-community", date: "Jan 25–29", time: "10:30–11:30 AM ET", title: "Mini Drippers™ & Dripper Community", description: "Beginning January 25, Mini Drippers join the larger Dripper community for the 10:30 AM ET sessions.", type: "member" },
      { id: "jan-27-first", date: "Wed, Jan 27", time: "1:00–3:30 PM ET", title: "First Drip", type: "class", href: "/programs#first-drip" },
      { id: "jan-28-portfolio", date: "Thu, Jan 28", time: "1:00–3:00 PM ET", title: "A+ Portfolio™", description: "Class price: $499.", type: "class", href: "https://httpsarlettathefriendlytraderasme.as.me/?appointmentType=88265934", linkLabel: "View scheduling" },
      { id: "jan-29-private", date: "Fri, Jan 29", time: "By appointment only · 1 hour 45 minutes", title: "Private One-on-One with Coach Arletta", description: "Starting at $1,250. Choose one subject for personalized instruction.", type: "appointment", href: "/contact", linkLabel: "Ask about availability" },
    ],
  },
]
