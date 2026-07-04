import { useEffect, useMemo, useState } from 'react'
import {
  BrowserRouter,
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bell,
  Bot,
  Building2,
  Calculator,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  Filter,
  Hammer,
  HardHat,
  Home,
  Image as ImageIcon,
  IndianRupee,
  LayoutDashboard,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquare,
  Moon,
  Phone,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Sun,
  Upload,
  User,
  Users,
  X,
  Zap,
} from 'lucide-react'
import {
  activities,
  builders,
  leadRequests,
  projectMilestones,
  quoteRows,
  testimonials,
} from './data'

const navItems = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Builders', to: '/builders', icon: Building2 },
  { label: 'Compare', to: '/quotes', icon: BarChart3 },
  { label: 'Track', to: '/tracking', icon: CalendarDays },
  { label: 'Builder Suite', to: '/builder-dashboard', icon: HardHat },
]

const cityOptions = ['All locations', 'Bengaluru', 'Mumbai', 'Hyderabad', 'Kochi', 'Delhi NCR', 'Pune']
const categoryOptions = [
  'All project types',
  'Villa',
  'Duplex',
  'Smart Home',
  'Apartment',
  'Commercial',
  'Eco Home',
  'Renovation',
]

const budgetData = [
  { month: 'Jun', planned: 18, actual: 17 },
  { month: 'Jul', planned: 30, actual: 32 },
  { month: 'Aug', planned: 48, actual: 45 },
  { month: 'Sep', planned: 66, actual: 61 },
  { month: 'Oct', planned: 84, actual: 78 },
]

const revenueData = [
  { month: 'Feb', leads: 12, revenue: 38 },
  { month: 'Mar', leads: 18, revenue: 54 },
  { month: 'Apr', leads: 24, revenue: 69 },
  { month: 'May', leads: 21, revenue: 63 },
  { month: 'Jun', leads: 31, revenue: 86 },
]

const spendBreakdown = [
  { name: 'Structure', value: 42, color: '#0f766e' },
  { name: 'Materials', value: 28, color: '#2563eb' },
  { name: 'Labor', value: 18, color: '#d97706' },
  { name: 'Approvals', value: 12, color: '#be123c' },
]

function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

function formatCurrency(value) {
  if (value >= 10000000) return `Rs. ${(value / 10000000).toFixed(2)}Cr`
  if (value >= 100000) return `Rs. ${(value / 100000).toFixed(1)}L`
  return `Rs. ${value.toLocaleString('en-IN')}`
}

function Button({ children, className, icon: Icon, to, variant = 'primary', type = 'button', onClick }) {
  const classes = cn(
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
    variant === 'primary' &&
      'bg-[var(--accent)] text-white shadow-sm hover:-translate-y-0.5 hover:bg-[var(--accent-strong)] focus-visible:outline-[var(--accent)]',
    variant === 'secondary' &&
      'border border-[var(--border)] bg-[var(--card)] text-[var(--heading)] hover:-translate-y-0.5 hover:border-[var(--accent)]',
    variant === 'ghost' &&
      'text-[var(--heading)] hover:bg-[var(--surface-strong)] focus-visible:outline-[var(--accent)]',
    variant === 'dark' &&
      'bg-[var(--heading)] text-[var(--bg)] hover:-translate-y-0.5',
    className,
  )

  const content = (
    <>
      {Icon ? <Icon size={18} strokeWidth={2.2} /> : null}
      <span>{children}</span>
    </>
  )

  if (to) {
    return (
      <Link className={classes} to={to}>
        {content}
      </Link>
    )
  }

  return (
    <button className={classes} type={type} onClick={onClick}>
      {content}
    </button>
  )
}

function IconButton({ children, className, label, onClick }) {
  return (
    <button
      aria-label={label}
      className={cn(
        'inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--heading)] transition hover:border-[var(--accent)] hover:bg-[var(--surface-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
        className,
      )}
      title={label}
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  )
}

function Card({ children, className }) {
  return (
    <div
      className={cn(
        'rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 [box-shadow:var(--shadow-soft)]',
        className,
      )}
    >
      {children}
    </div>
  )
}

function Badge({ children, className, icon: Icon }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--text)]',
        className,
      )}
    >
      {Icon ? <Icon size={14} /> : null}
      {children}
    </span>
  )
}

function SectionHeader({ eyebrow, title, children, action }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? (
          <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
            <Sparkles size={16} />
            {eyebrow}
          </div>
        ) : null}
        <h2 className="text-3xl font-bold leading-tight text-[var(--heading)] md:text-4xl">{title}</h2>
        {children ? <p className="mt-3 text-base leading-7 text-[var(--text)]">{children}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

function Page({ children, className }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8', className)}>{children}</div>
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

function AppShell() {
  const location = useLocation()
  const [theme, setTheme] = useState(() => localStorage.getItem('buildwise-theme') || 'light')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('buildwise-theme', theme)
  }, [theme])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[color:var(--nav-bg)] backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link className="flex items-center gap-3" to="/">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)] text-white">
              <Hammer size={22} />
            </span>
            <span>
              <span className="block text-lg font-bold leading-5 text-[var(--heading)]">BuildWise</span>
              <span className="block text-xs font-semibold text-[var(--text)]">Verified construction network</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  cn(
                    'inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--surface-strong)] hover:text-[var(--heading)]',
                    isActive && 'bg-[var(--surface-strong)] text-[var(--heading)]',
                  )
                }
                key={item.to}
                to={item.to}
              >
                <item.icon size={16} />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <IconButton label="Toggle color theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </IconButton>
            <Button icon={Sparkles} to="/requirements">
              AI Match
            </Button>
            <Button icon={User} to="/auth" variant="secondary">
              Sign in
            </Button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <IconButton label="Toggle color theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </IconButton>
            <IconButton label="Open navigation" onClick={() => setMenuOpen((value) => !value)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </IconButton>
          </div>
        </div>

        {menuOpen ? (
          <div className="border-t border-[var(--border)] bg-[var(--card)] px-4 py-4 md:hidden">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <NavLink
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold',
                      isActive
                        ? 'bg-[var(--surface-strong)] text-[var(--heading)]'
                        : 'text-[var(--text)] hover:bg-[var(--surface-strong)]',
                    )
                  }
                  key={item.to}
                  to={item.to}
                >
                  <item.icon size={17} />
                  {item.label}
                </NavLink>
              ))}
              <Button className="mt-2" icon={User} to="/auth" variant="secondary">
                Sign in
              </Button>
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            initial={{ opacity: 0, y: 10 }}
            key={location.pathname}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <Routes location={location}>
              <Route element={<LandingPage />} path="/" />
              <Route element={<AuthPage />} path="/auth" />
              <Route element={<CustomerDashboard />} path="/dashboard" />
              <Route element={<BuilderListing />} path="/builders" />
              <Route element={<BuilderProfile />} path="/builders/:id" />
              <Route element={<SubmitRequirement />} path="/requirements" />
              <Route element={<AIRecommendation />} path="/recommendations" />
              <Route element={<QuoteComparison />} path="/quotes" />
              <Route element={<ProjectTracking />} path="/tracking" />
              <Route element={<BuilderDashboard />} path="/builder-dashboard" />
              <Route element={<Navigate replace to="/" />} path="*" />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <AiAssistant />
    </div>
  )
}

function LandingPage() {
  return (
    <>
      <section className="relative min-h-[82svh] overflow-hidden">
        <img
          alt="Construction site with modern buildings"
          className="absolute inset-0 h-full w-full object-cover"
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=82"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,18,29,0.86),rgba(4,18,29,0.55),rgba(4,18,29,0.20))]" />
        <div className="relative mx-auto flex min-h-[82svh] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-white">
            <Badge className="border-white/25 bg-white/12 text-white" icon={ShieldCheck}>
              Verified builders, accountable projects
            </Badge>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] md:text-7xl">BuildWise</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/84 md:text-xl">
              A premium construction marketplace that helps customers discover verified builders, compare transparent
              quotes, and track every milestone from requirement to handover.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button icon={Search} to="/builders">
                Search Builders
              </Button>
              <Button icon={Sparkles} to="/requirements" variant="secondary">
                Get AI Recommendation
              </Button>
            </div>
          </div>

          <div className="mt-12 grid max-w-5xl gap-3 sm:grid-cols-3">
            {[
              ['4.8/5', 'average verified builder rating'],
              ['778+', 'completed projects indexed'],
              ['92%', 'quotes matched to final scope'],
            ].map(([value, label]) => (
              <div className="glass rounded-lg border border-white/18 p-4 text-white" key={label}>
                <div className="text-2xl font-bold">{value}</div>
                <div className="mt-1 text-sm text-white/72">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Page className="py-14">
        <SectionHeader
          action={
            <Button icon={ArrowRight} to="/builders" variant="secondary">
              Browse all builders
            </Button>
          }
          eyebrow="Why customers switch"
          title="Transparency for decisions that usually feel risky"
        >
          BuildWise turns builder discovery into a clear, evidence-backed workflow with license checks, completed
          portfolios, verified reviews, and AI-assisted matching.
        </SectionHeader>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: BadgeCheck,
              title: 'Verified profiles',
              text: 'RERA, license, GST, certifications, and safety credentials are visible upfront.',
            },
            {
              icon: FileText,
              title: 'Quote clarity',
              text: 'Compare inclusions, timelines, warranties, and material grades side by side.',
            },
            {
              icon: Sparkles,
              title: 'AI matching',
              text: 'Mock recommendation logic ranks builders by budget, project type, reviews, and fit.',
            },
            {
              icon: CalendarDays,
              title: 'Progress tracking',
              text: 'Milestones, budgets, documents, site photos, and messages live in one dashboard.',
            },
          ].map((item) => (
            <Card key={item.title}>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--surface-strong)] text-[var(--accent)]">
                <item.icon size={22} />
              </div>
              <h3 className="mt-5 text-xl font-bold text-[var(--heading)]">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--text)]">{item.text}</p>
            </Card>
          ))}
        </div>
      </Page>

      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <Page className="py-14">
          <SectionHeader eyebrow="How it works" title="From rough idea to trusted hire in four steps" />
          <div className="grid gap-4 md:grid-cols-4">
            {[
              ['01', 'Submit project needs', 'Location, budget, materials, timeline, and notes.'],
              ['02', 'Receive AI shortlist', 'Builders ranked with scores and recommendation reasons.'],
              ['03', 'Compare quotes', 'Price, materials, timeline, warranty, and reviews in one view.'],
              ['04', 'Track delivery', 'Milestones, budget usage, photos, documents, and messages.'],
            ].map(([step, title, text]) => (
              <div className="relative rounded-lg border border-[var(--border)] bg-[var(--card)] p-5" key={step}>
                <div className="text-sm font-bold text-[var(--accent)]">{step}</div>
                <h3 className="mt-5 text-lg font-bold text-[var(--heading)]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text)]">{text}</p>
              </div>
            ))}
          </div>
        </Page>
      </section>

      <Page className="py-14">
        <SectionHeader
          action={
            <Button icon={Sparkles} to="/requirements">
              Start matching
            </Button>
          }
          eyebrow="Featured builders"
          title="A realistic verified supply network"
        >
          Every profile is populated with representative credentials, portfolio work, performance metrics, and reviews.
        </SectionHeader>
        <div className="grid gap-5 lg:grid-cols-3">
          {builders.slice(0, 3).map((builder) => (
            <BuilderCard builder={builder} key={builder.id} />
          ))}
        </div>
      </Page>

      <section className="bg-[var(--surface)]">
        <Page className="py-14">
          <SectionHeader eyebrow="Verified reviews" title="Customers know what happened after the contract" />
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name}>
                <div className="flex gap-1 text-[var(--warning)]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star fill="currentColor" key={index} size={16} />
                  ))}
                </div>
                <p className="mt-5 text-base leading-7 text-[var(--heading)]">"{testimonial.quote}"</p>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-bold text-[var(--heading)]">{testimonial.name}</div>
                    <div className="text-sm text-[var(--text)]">{testimonial.city}</div>
                  </div>
                  <Badge>{testimonial.metric}</Badge>
                </div>
              </Card>
            ))}
          </div>
        </Page>
      </section>

      <Footer />
    </>
  )
}

function AuthPage() {
  const navigate = useNavigate()
  const [role, setRole] = useState('customer')

  function handleSubmit(event) {
    event.preventDefault()
    navigate(role === 'builder' ? '/builder-dashboard' : '/dashboard')
  }

  return (
    <Page className="grid min-h-[calc(100svh-72px)] items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <Badge icon={ShieldCheck}>Secure demo access</Badge>
        <h1 className="mt-5 text-4xl font-bold leading-tight text-[var(--heading)] md:text-5xl">
          Continue as a customer or verified builder
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-[var(--text)]">
          The prototype simulates both sides of the marketplace so judges can see discovery, quote comparison, project
          tracking, lead management, and portfolio workflows.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Card>
            <Users className="text-[var(--accent)]" size={28} />
            <h3 className="mt-4 text-lg font-bold text-[var(--heading)]">Customer workspace</h3>
            <p className="mt-2 text-sm leading-6">Find verified builders, submit requirements, compare, hire, track.</p>
          </Card>
          <Card>
            <HardHat className="text-[var(--accent)]" size={28} />
            <h3 className="mt-4 text-lg font-bold text-[var(--heading)]">Builder workspace</h3>
            <p className="mt-2 text-sm leading-6">Manage leads, active projects, portfolios, messages, and revenue.</p>
          </Card>
        </div>
      </div>

      <Card className="p-6">
        <div className="grid grid-cols-2 gap-2 rounded-lg bg-[var(--surface)] p-1">
          {['customer', 'builder'].map((value) => (
            <button
              className={cn(
                'rounded-lg px-3 py-3 text-sm font-bold transition',
                role === value ? 'bg-[var(--card)] text-[var(--heading)] [box-shadow:var(--shadow-soft)]' : '',
              )}
              key={value}
              type="button"
              onClick={() => setRole(value)}
            >
              {value === 'customer' ? 'Customer Login' : 'Builder Login'}
            </button>
          ))}
        </div>

        <Button className="mt-6 w-full" icon={Sparkles} onClick={() => navigate(role === 'builder' ? '/builder-dashboard' : '/dashboard')} variant="secondary">
          Continue with Google
        </Button>

        <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase text-[var(--text)]">
          <span className="h-px flex-1 bg-[var(--border)]" />
          Email login
          <span className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm font-semibold text-[var(--heading)]">
            Email
            <input className="input" defaultValue={role === 'builder' ? 'builder@aaryabuildworks.in' : 'aditi@example.com'} type="email" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[var(--heading)]">
            Password
            <input className="input" defaultValue="buildwise-demo" type="password" />
          </label>
          <Button icon={ArrowRight} type="submit">
            Enter demo
          </Button>
        </form>

        <div className="mt-5 rounded-lg border border-dashed border-[var(--border)] bg-[var(--surface)] p-4 text-sm leading-6">
          New users can register from the same flow. The demo preserves no credentials and uses mock user state.
        </div>
      </Card>
    </Page>
  )
}

function CustomerDashboard() {
  const [searchTerm, setSearchTerm] = useState('')
  const recommended = builders.slice(0, 3)

  return (
    <Page>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <Badge icon={CheckCircle2}>Customer Dashboard</Badge>
          <h1 className="mt-4 text-4xl font-bold text-[var(--heading)]">Good afternoon, Aditi</h1>
          <p className="mt-2 text-[var(--text)]">Your Sarjapur villa project has 3 strong builder matches.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button icon={FileText} to="/requirements" variant="secondary">
            Submit Requirement
          </Button>
          <Button icon={BarChart3} to="/quotes">
            Compare Quotes
          </Button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_0.9fr]">
        <div className="grid gap-5">
          <Card className="p-4">
            <div className="flex flex-col gap-3 md:flex-row">
              <label className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text)]" size={18} />
                <input
                  className="input pl-10"
                  placeholder="Search builders, locations, project types"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </label>
              <Button icon={Search} to={`/builders${searchTerm ? `?q=${encodeURIComponent(searchTerm)}` : ''}`}>
                Search
              </Button>
            </div>
          </Card>

          <div className="grid gap-5 md:grid-cols-3">
            <StatCard icon={ShieldCheck} label="Verified matches" value="12" />
            <StatCard icon={IndianRupee} label="Estimated budget" value="Rs. 1.74Cr" />
            <StatCard icon={Clock} label="Expected timeline" value="10.5 mo" />
          </div>

          <Card>
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-[var(--heading)]">Recommended builders</h2>
                <p className="mt-1 text-sm text-[var(--text)]">Ranked by project type, reviews, budget fit, and delivery record.</p>
              </div>
              <Button icon={ChevronRight} to="/recommendations" variant="ghost">
                Details
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {recommended.map((builder, index) => (
                <CompactBuilder builder={builder} key={builder.id} score={96 - index * 2} />
              ))}
            </div>
          </Card>

          <Card>
            <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row">
              <div>
                <h2 className="text-xl font-bold text-[var(--heading)]">Project status</h2>
                <p className="text-sm text-[var(--text)]">Villa build after builder selection</p>
              </div>
              <Badge icon={Clock}>68% progress</Badge>
            </div>
            <ProgressBar value={68} />
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {projectMilestones.slice(0, 3).map((milestone) => (
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4" key={milestone.title}>
                  <div className="text-xs font-bold uppercase text-[var(--accent)]">{milestone.status}</div>
                  <div className="mt-2 font-bold text-[var(--heading)]">{milestone.title}</div>
                  <div className="mt-1 text-sm text-[var(--text)]">{milestone.date}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-[var(--heading)]">Budget forecast</h2>
                <p className="text-sm text-[var(--text)]">Planned versus actual spend in lakhs</p>
              </div>
              <Badge icon={IndianRupee}>3.8% under plan</Badge>
            </div>
            <div className="h-72">
              <ResponsiveContainer height="100%" width="100%">
                <AreaChart data={budgetData}>
                  <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
                  <XAxis dataKey="month" stroke="var(--text)" />
                  <YAxis stroke="var(--text)" />
                  <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8 }} />
                  <Area dataKey="planned" fill="rgba(37, 99, 235, 0.16)" stroke="#2563eb" strokeWidth={2} type="monotone" />
                  <Area dataKey="actual" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={2} type="monotone" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="grid gap-5">
          <BudgetEstimator />
          <Card>
            <h2 className="text-xl font-bold text-[var(--heading)]">Recent activity</h2>
            <div className="mt-4 grid gap-3">
              {activities.map((activity, index) => (
                <div className="flex gap-3 rounded-lg bg-[var(--surface)] p-3" key={activity}>
                  <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-6 text-[var(--heading)]">{activity}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h2 className="text-xl font-bold text-[var(--heading)]">Notifications</h2>
            <div className="mt-4 grid gap-3">
              {['Quote deadline tomorrow', '2 new site visit slots', 'License verified for EcoForm'].map((item) => (
                <div className="flex items-center gap-3 text-sm" key={item}>
                  <Bell size={16} className="text-[var(--accent)]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h2 className="text-xl font-bold text-[var(--heading)]">Quick actions</h2>
            <div className="mt-4 grid gap-2">
              <Button icon={CalendarDays} to="/tracking" variant="secondary">
                Track project
              </Button>
              <Button icon={MessageSquare} to="/builders/aarya-buildworks" variant="secondary">
                Message builder
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </Page>
  )
}

function BuilderListing() {
  const location = useLocation()
  const queryFromUrl = new URLSearchParams(location.search).get('q') || ''
  const [query, setQuery] = useState(queryFromUrl)
  const [city, setCity] = useState('All locations')
  const [category, setCategory] = useState('All project types')
  const [rating, setRating] = useState('4.5')
  const [maxRate, setMaxRate] = useState('3200')
  const [minExperience, setMinExperience] = useState('0')

  const filteredBuilders = useMemo(() => {
    return builders.filter((builder) => {
      const textMatch = `${builder.company} ${builder.builderName} ${builder.location} ${builder.categories.join(' ')}`
        .toLowerCase()
        .includes(query.toLowerCase())
      const cityMatch = city === 'All locations' || builder.location === city
      const categoryMatch = category === 'All project types' || builder.categories.includes(category)
      const ratingMatch = builder.rating >= Number(rating)
      const rateMatch = builder.pricePerSqft <= Number(maxRate)
      const experienceMatch = builder.experience >= Number(minExperience)
      return textMatch && cityMatch && categoryMatch && ratingMatch && rateMatch && experienceMatch
    })
  }, [category, city, maxRate, minExperience, query, rating])

  return (
    <Page>
      <SectionHeader
        action={
          <Button icon={Sparkles} to="/requirements">
            AI shortlist
          </Button>
        }
        eyebrow="Builder search"
        title="Find verified builders for your project"
      >
        Use location, budget, experience, ratings, and project type filters to create a strong shortlist.
      </SectionHeader>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Card className="h-fit lg:sticky lg:top-24">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="text-[var(--accent)]" size={20} />
            <h2 className="text-xl font-bold text-[var(--heading)]">Advanced filters</h2>
          </div>
          <div className="mt-5 grid gap-4">
            <label className="grid gap-2 text-sm font-semibold text-[var(--heading)]">
              Search
              <input className="input" placeholder="Builder, city, category" value={query} onChange={(event) => setQuery(event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[var(--heading)]">
              Location
              <select className="input" value={city} onChange={(event) => setCity(event.target.value)}>
                {cityOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[var(--heading)]">
              Project type
              <select className="input" value={category} onChange={(event) => setCategory(event.target.value)}>
                {categoryOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[var(--heading)]">
              Maximum budget rate
              <input max="3600" min="2000" step="50" type="range" value={maxRate} onChange={(event) => setMaxRate(event.target.value)} />
              <span className="text-sm text-[var(--text)]">Up to Rs. {Number(maxRate).toLocaleString('en-IN')} / sq ft</span>
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[var(--heading)]">
              Minimum rating
              <select className="input" value={rating} onChange={(event) => setRating(event.target.value)}>
                <option value="4.5">4.5+</option>
                <option value="4.7">4.7+</option>
                <option value="4.8">4.8+</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[var(--heading)]">
              Experience
              <select className="input" value={minExperience} onChange={(event) => setMinExperience(event.target.value)}>
                <option value="0">Any experience</option>
                <option value="10">10+ years</option>
                <option value="15">15+ years</option>
              </select>
            </label>
          </div>
        </Card>

        <div>
          <div className="mb-4 flex items-center justify-between gap-4">
            <div className="text-sm font-semibold text-[var(--text)]">{filteredBuilders.length} verified builders found</div>
            <Badge icon={Filter}>Sorted by best fit</Badge>
          </div>
          <div className="grid gap-5 xl:grid-cols-2">
            {filteredBuilders.map((builder) => (
              <BuilderCard builder={builder} key={builder.id} />
            ))}
          </div>
          {filteredBuilders.length === 0 ? (
            <Card className="text-center">
              <Search className="mx-auto text-[var(--accent)]" size={36} />
              <h3 className="mt-4 text-xl font-bold text-[var(--heading)]">No builders match this filter set</h3>
              <p className="mt-2 text-sm">Try relaxing budget, location, or experience filters.</p>
            </Card>
          ) : null}
        </div>
      </div>
    </Page>
  )
}

function BuilderProfile() {
  const { id } = useParams()
  const builder = builders.find((item) => item.id === id)

  if (!builder) return <Navigate replace to="/builders" />

  return (
    <>
      <section className="relative min-h-[380px] overflow-hidden">
        <img alt={`${builder.company} project`} className="absolute inset-0 h-full w-full object-cover" src={builder.image} />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,18,29,0.88),rgba(4,18,29,0.46))]" />
        <Page className="relative flex min-h-[380px] items-end pb-10">
          <div className="max-w-4xl text-white">
            <Badge className="border-white/25 bg-white/12 text-white" icon={BadgeCheck}>
              Verified builder profile
            </Badge>
            <h1 className="mt-4 text-4xl font-bold md:text-6xl">{builder.company}</h1>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-white/82">{builder.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Badge className="border-white/25 bg-white/12 text-white" icon={MapPin}>
                {builder.location}
              </Badge>
              <Badge className="border-white/25 bg-white/12 text-white" icon={Star}>
                {builder.rating} rating
              </Badge>
              <Badge className="border-white/25 bg-white/12 text-white" icon={Hammer}>
                {builder.projects} projects
              </Badge>
            </div>
          </div>
        </Page>
      </section>

      <Page>
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-6">
            <Card>
              <div className="flex flex-col gap-5 md:flex-row md:items-center">
                <img alt={builder.builderName} className="h-24 w-24 rounded-full object-cover" src={builder.avatar} />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-2xl font-bold text-[var(--heading)]">{builder.builderName}</h2>
                    <Badge className="border-[var(--success)]/30 bg-[var(--success-soft)] text-[var(--success)]" icon={BadgeCheck}>
                      Verified
                    </Badge>
                  </div>
                  <p className="mt-2 leading-7">{builder.experience} years experience across {builder.categories.join(', ')} projects.</p>
                </div>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-4">
                <Metric label="On-time delivery" value={`${builder.onTime}%`} />
                <Metric label="Budget accuracy" value={`${builder.budgetAccuracy}%`} />
                <Metric label="Budget range" value={builder.budget} />
                <Metric label="Reviews" value={`${builder.reviewsCount}+`} />
              </div>
            </Card>

            <Card>
              <h2 className="text-2xl font-bold text-[var(--heading)]">Professional information</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {[
                  ['Company', builder.company],
                  ['License status', builder.license],
                  ['GST', builder.gst],
                  ['Contact', builder.contact],
                  ['Email', builder.email],
                  ['Warranty', builder.warranty],
                ].map(([label, value]) => (
                  <div className="rounded-lg bg-[var(--surface)] p-4" key={label}>
                    <div className="text-xs font-bold uppercase text-[var(--text)]">{label}</div>
                    <div className="mt-2 font-bold text-[var(--heading)]">{value}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {builder.certifications.map((item) => (
                  <Badge icon={CheckCircle2} key={item}>
                    {item}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[var(--heading)]">Project portfolio</h2>
                <Badge icon={ImageIcon}>Image gallery</Badge>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {builder.portfolio.map((project) => (
                  <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]" key={project.title}>
                    <img alt={project.title} className="h-44 w-full object-cover" src={project.image} />
                    <div className="p-4">
                      <div className="text-xs font-bold uppercase text-[var(--accent)]">{project.type}</div>
                      <h3 className="mt-2 font-bold text-[var(--heading)]">{project.title}</h3>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                        <span>{project.budget}</span>
                        <span>{project.timeline}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className="text-2xl font-bold text-[var(--heading)]">Project timeline and reviews</h2>
              <div className="mt-5 grid gap-4 lg:grid-cols-[0.85fr_1fr]">
                <div className="grid gap-3">
                  {['Discovery', 'Quote lock', 'Execution', 'Handover'].map((step, index) => (
                    <div className="flex items-center gap-3 rounded-lg bg-[var(--surface)] p-3" key={step}>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-bold text-[var(--accent)]">
                        {index + 1}
                      </span>
                      <div>
                        <div className="font-bold text-[var(--heading)]">{step}</div>
                        <div className="text-sm text-[var(--text)]">{index < 2 ? '1-2 weeks' : '4-12 months'}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid gap-3">
                  {builder.reviews.map((review) => (
                    <div className="rounded-lg border border-[var(--border)] p-4" key={review.name}>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-bold text-[var(--heading)]">{review.name}</div>
                          <div className="text-sm text-[var(--text)]">{review.role}</div>
                        </div>
                        <Badge icon={Star}>{review.rating}</Badge>
                      </div>
                      <p className="mt-3 text-sm leading-6">"{review.text}"</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <aside className="h-fit lg:sticky lg:top-24">
            <Card>
              <div className="flex items-center gap-3">
                <img alt={builder.builderName} className="h-14 w-14 rounded-full object-cover" src={builder.avatar} />
                <div>
                  <div className="font-bold text-[var(--heading)]">{builder.builderName}</div>
                  <div className="text-sm text-[var(--text)]">{builder.company}</div>
                </div>
              </div>
              <div className="mt-5 grid gap-3">
                <Button icon={Hammer} to="/requirements">
                  Hire Builder
                </Button>
                <Button icon={FileText} to="/quotes" variant="secondary">
                  Request Quote
                </Button>
                <Button icon={Phone} variant="ghost">
                  {builder.contact}
                </Button>
              </div>
              <div className="mt-5 rounded-lg bg-[var(--surface)] p-4">
                <div className="text-sm font-bold text-[var(--heading)]">AI fit note</div>
                <p className="mt-2 text-sm leading-6">
                  Strong fit for {builder.categories[0].toLowerCase()} projects with a {builder.budgetAccuracy}% budget
                  accuracy score and verified handover reviews.
                </p>
              </div>
            </Card>
          </aside>
        </div>
      </Page>
    </>
  )
}

function SubmitRequirement() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    type: 'Villa',
    location: 'Bengaluru',
    budget: 'Rs. 1.5Cr - 2Cr',
    timeline: '10-12 months',
    materials: 'Premium sustainable materials',
    notes: 'Need a modern G+1 home with courtyard, solar-ready roof, and weekly progress photos.',
  })

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    navigate('/recommendations', { state: form })
  }

  return (
    <Page>
      <SectionHeader eyebrow="Project requirement" title="Tell BuildWise what you want to build">
        The AI recommendation result uses this information to simulate requirement analysis, budget estimation, and
        builder matching.
      </SectionHeader>

      <form className="grid gap-6 lg:grid-cols-[1fr_360px]" onSubmit={handleSubmit}>
        <Card className="grid gap-5">
          <div className="grid gap-5 md:grid-cols-2">
            <FormField label="Construction type">
              <select className="input" value={form.type} onChange={(event) => update('type', event.target.value)}>
                {['Villa', 'Apartment', 'Commercial', 'Eco Home', 'Renovation', 'Duplex'].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Location">
              <select className="input" value={form.location} onChange={(event) => update('location', event.target.value)}>
                {cityOptions.slice(1).map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Budget">
              <select className="input" value={form.budget} onChange={(event) => update('budget', event.target.value)}>
                {['Rs. 50L - 1Cr', 'Rs. 1Cr - 1.5Cr', 'Rs. 1.5Cr - 2Cr', 'Rs. 2Cr - 4Cr', 'Rs. 4Cr+'].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Timeline">
              <select className="input" value={form.timeline} onChange={(event) => update('timeline', event.target.value)}>
                {['6-8 months', '8-10 months', '10-12 months', '12-16 months', 'Flexible'].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </FormField>
          </div>
          <FormField label="Preferred materials">
            <input className="input" value={form.materials} onChange={(event) => update('materials', event.target.value)} />
          </FormField>
          <FormField label="Additional notes">
            <textarea className="input min-h-36 resize-y" value={form.notes} onChange={(event) => update('notes', event.target.value)} />
          </FormField>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button icon={Sparkles} type="submit">
              Generate AI recommendation
            </Button>
            <Button icon={Search} to="/builders" variant="secondary">
              Browse manually
            </Button>
          </div>
        </Card>

        <Card className="h-fit">
          <h2 className="text-xl font-bold text-[var(--heading)]">Requirement summary</h2>
          <div className="mt-5 grid gap-3">
            {Object.entries(form).map(([key, value]) => (
              <div className="rounded-lg bg-[var(--surface)] p-3" key={key}>
                <div className="text-xs font-bold uppercase text-[var(--text)]">{key}</div>
                <div className="mt-1 text-sm font-semibold text-[var(--heading)]">{value}</div>
              </div>
            ))}
          </div>
        </Card>
      </form>
    </Page>
  )
}

function AIRecommendation() {
  const location = useLocation()
  const summary = location.state || {
    type: 'Villa',
    location: 'Bengaluru',
    budget: 'Rs. 1.5Cr - 2Cr',
    timeline: '10-12 months',
    materials: 'Premium sustainable materials',
    notes: 'Modern G+1 home with courtyard and solar-ready roof.',
  }
  const matches = [builders[0], builders[5], builders[1]]
  const scores = [96, 94, 91]
  const reasons = [
    'Strong villa portfolio, premium material capability, and best delivery confidence.',
    'Sustainability alignment, solar-ready experience, and excellent budget accuracy.',
    'Fastest delivery option with a large review base and strong waterproofing package.',
  ]

  return (
    <Page>
      <SectionHeader
        action={
          <Button icon={BarChart3} to="/quotes">
            Compare quotes
          </Button>
        }
        eyebrow="AI recommendation result"
        title="Three builders match your requirement best"
      >
        This screen simulates requirement analysis, builder matching, cost estimation, and timeline prediction with mock
        responses.
      </SectionHeader>

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <Card className="h-fit">
          <h2 className="text-xl font-bold text-[var(--heading)]">Requirement summary</h2>
          <div className="mt-5 grid gap-3">
            {Object.entries(summary).map(([key, value]) => (
              <div className="rounded-lg bg-[var(--surface)] p-3" key={key}>
                <div className="text-xs font-bold uppercase text-[var(--text)]">{key}</div>
                <div className="mt-1 text-sm font-semibold text-[var(--heading)]">{value}</div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-lg border border-[var(--accent)]/25 bg-[var(--accent-soft)] p-4">
            <div className="flex items-center gap-2 font-bold text-[var(--heading)]">
              <Calculator size={18} />
              Estimated construction cost
            </div>
            <div className="mt-3 text-3xl font-bold text-[var(--accent)]">Rs. 1.72Cr - 1.96Cr</div>
            <div className="mt-2 text-sm leading-6 text-[var(--text)]">Expected timeline: 9.5 to 11 months.</div>
          </div>
        </Card>

        <div className="grid gap-5">
          {matches.map((builder, index) => (
            <Card className="overflow-hidden p-0" key={builder.id}>
              <div className="grid gap-0 md:grid-cols-[260px_1fr]">
                <img alt={builder.company} className="h-64 w-full object-cover md:h-full" src={builder.image} />
                <div className="p-5">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <Badge icon={Sparkles}>Matching score {scores[index]}%</Badge>
                      <h2 className="mt-3 text-2xl font-bold text-[var(--heading)]">{builder.company}</h2>
                      <p className="mt-2 leading-7 text-[var(--text)]">{reasons[index]}</p>
                    </div>
                    <div className="text-left md:text-right">
                      <div className="text-sm text-[var(--text)]">Estimated rate</div>
                      <div className="text-xl font-bold text-[var(--heading)]">Rs. {builder.pricePerSqft}/sq ft</div>
                    </div>
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <Metric label="Rating" value={builder.rating} />
                    <Metric label="On-time" value={`${builder.onTime}%`} />
                    <Metric label="Budget fit" value={`${builder.budgetAccuracy}%`} />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Button icon={User} to={`/builders/${builder.id}`} variant="secondary">
                      View profile
                    </Button>
                    <Button icon={FileText} to="/quotes">
                      Request quote
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Page>
  )
}

function QuoteComparison() {
  const [selected, setSelected] = useState('aarya-buildworks')

  return (
    <Page>
      <SectionHeader
        action={
          <Button icon={Check} to="/tracking">
            Select builder
          </Button>
        }
        eyebrow="Quote comparison"
        title="Compare three builders before hiring"
      >
        Price is only one dimension. The quote view also weighs timeline, material grades, warranty, review confidence,
        and the AI recommendation.
      </SectionHeader>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="min-w-[900px] w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                <th className="p-4 text-sm font-bold text-[var(--heading)]">Builder</th>
                <th className="p-4 text-sm font-bold text-[var(--heading)]">Price</th>
                <th className="p-4 text-sm font-bold text-[var(--heading)]">Timeline</th>
                <th className="p-4 text-sm font-bold text-[var(--heading)]">Materials</th>
                <th className="p-4 text-sm font-bold text-[var(--heading)]">Warranty</th>
                <th className="p-4 text-sm font-bold text-[var(--heading)]">Reviews</th>
                <th className="p-4 text-sm font-bold text-[var(--heading)]">AI recommendation</th>
                <th className="p-4 text-sm font-bold text-[var(--heading)]">Select</th>
              </tr>
            </thead>
            <tbody>
              {quoteRows.map((row) => {
                const builder = builders.find((item) => item.id === row.builderId)
                const isSelected = selected === row.builderId
                return (
                  <tr className={cn('border-b border-[var(--border)]', isSelected && 'bg-[var(--accent-soft)]')} key={row.builderId}>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img alt={builder.company} className="h-12 w-12 rounded-full object-cover" src={builder.avatar} />
                        <div>
                          <div className="font-bold text-[var(--heading)]">{builder.company}</div>
                          <div className="text-sm text-[var(--text)]">{builder.location}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-bold text-[var(--heading)]">{row.price}</td>
                    <td className="p-4">{row.timeline}</td>
                    <td className="max-w-[220px] p-4 text-sm leading-6">{row.materials}</td>
                    <td className="p-4">{row.warranty}</td>
                    <td className="p-4">{row.reviews}</td>
                    <td className="max-w-[240px] p-4">
                      <Badge icon={Sparkles}>{row.score}%</Badge>
                      <p className="mt-2 text-sm leading-6">{row.recommendation}</p>
                    </td>
                    <td className="p-4">
                      <button
                        className={cn(
                          'flex h-10 w-10 items-center justify-center rounded-full border transition',
                          isSelected
                            ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                            : 'border-[var(--border)] bg-[var(--card)] text-[var(--text)]',
                        )}
                        type="button"
                        onClick={() => setSelected(row.builderId)}
                      >
                        <Check size={18} />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_360px]">
        <Card>
          <h2 className="text-xl font-bold text-[var(--heading)]">AI quote insight</h2>
          <p className="mt-3 leading-7">
            Aarya BuildWorks is recommended because the quote balances premium material inclusions with a realistic
            10.5-month schedule, the highest verified on-time score, and strong villa-specific reviews.
          </p>
        </Card>
        <Card>
          <h2 className="text-xl font-bold text-[var(--heading)]">Selected builder</h2>
          <p className="mt-3 text-2xl font-bold text-[var(--accent)]">
            {builders.find((builder) => builder.id === selected)?.company}
          </p>
          <Button className="mt-5 w-full" icon={CalendarDays} to="/tracking">
            Start project tracking
          </Button>
        </Card>
      </div>
    </Page>
  )
}

function ProjectTracking() {
  return (
    <Page>
      <SectionHeader eyebrow="Project tracking" title="Every milestone, rupee, photo, and document in one place">
        This post-hire dashboard shows how trust continues after selection through transparent execution tracking.
      </SectionHeader>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="grid gap-6">
          <Card>
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-[var(--heading)]">Sarjapur courtyard villa</h2>
                <p className="mt-1">Builder: Aarya BuildWorks</p>
              </div>
              <Badge icon={Clock}>68% complete</Badge>
            </div>
            <ProgressBar value={68} />
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <StatCard icon={IndianRupee} label="Budget used" value="Rs. 51.8L" />
              <StatCard icon={Calculator} label="Remaining" value="Rs. 1.22Cr" />
              <StatCard icon={CalendarDays} label="Target handover" value="Apr 2027" />
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-bold text-[var(--heading)]">Project timeline</h2>
            <div className="mt-6 grid gap-4">
              {projectMilestones.map((milestone, index) => (
                <div className="grid gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 md:grid-cols-[140px_1fr_160px]" key={milestone.title}>
                  <div>
                    <div className="text-sm font-bold text-[var(--accent)]">{milestone.date}</div>
                    <Badge className="mt-2">{milestone.status}</Badge>
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          'flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold',
                          index < 2
                            ? 'bg-[var(--success-soft)] text-[var(--success)]'
                            : index === 2
                              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                              : 'bg-[var(--surface-strong)] text-[var(--text)]',
                        )}
                      >
                        {index + 1}
                      </span>
                      <h3 className="text-lg font-bold text-[var(--heading)]">{milestone.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-6">{milestone.note}</p>
                  </div>
                  <div className="font-bold text-[var(--heading)]">{milestone.spend}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-bold text-[var(--heading)]">Site photos</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {builders[0].portfolio.map((project) => (
                <img alt={project.title} className="h-48 w-full rounded-lg object-cover" key={project.title} src={project.image} />
              ))}
            </div>
          </Card>
        </div>

        <div className="grid gap-6">
          <Card>
            <h2 className="text-xl font-bold text-[var(--heading)]">Budget usage</h2>
            <div className="mt-4 h-64">
              <ResponsiveContainer height="100%" width="100%">
                <PieChart>
                  <Pie data={spendBreakdown} dataKey="value" innerRadius={56} outerRadius={88} paddingAngle={4}>
                    {spendBreakdown.map((entry) => (
                      <Cell fill={entry.color} key={entry.name} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid gap-2">
              {spendBreakdown.map((item) => (
                <div className="flex items-center justify-between text-sm" key={item.name}>
                  <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    {item.name}
                  </span>
                  <strong>{item.value}%</strong>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-bold text-[var(--heading)]">Documents</h2>
            <div className="mt-4 grid gap-3">
              {['Signed quotation.pdf', 'Foundation lab report.pdf', 'Material schedule.xlsx'].map((doc) => (
                <div className="flex items-center justify-between rounded-lg bg-[var(--surface)] p-3" key={doc}>
                  <span className="flex items-center gap-2 text-sm font-semibold text-[var(--heading)]">
                    <FileText size={16} />
                    {doc}
                  </span>
                  <Badge>Uploaded</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-bold text-[var(--heading)]">Messages</h2>
            <div className="mt-4 grid gap-3">
              {[
                ['Site engineer', 'First floor steel inspection is complete.'],
                ['Customer', 'Please upload terrace waterproofing options.'],
              ].map(([name, message]) => (
                <div className="rounded-lg bg-[var(--surface)] p-3" key={message}>
                  <div className="text-sm font-bold text-[var(--heading)]">{name}</div>
                  <div className="mt-1 text-sm">{message}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </Page>
  )
}

function BuilderDashboard() {
  return (
    <Page>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <Badge icon={HardHat}>Builder Dashboard</Badge>
          <h1 className="mt-4 text-4xl font-bold text-[var(--heading)]">Aarya BuildWorks workspace</h1>
          <p className="mt-2">Lead requests, active projects, portfolio updates, messages, and revenue summary.</p>
        </div>
        <Button icon={Upload} variant="secondary">
          Upload project
        </Button>
      </div>

      <div className="grid gap-5 md:grid-cols-4">
        <StatCard icon={Users} label="New leads" value="18" />
        <StatCard icon={Building2} label="Active projects" value="7" />
        <StatCard icon={IndianRupee} label="Pipeline value" value="Rs. 8.4Cr" />
        <StatCard icon={Star} label="Avg rating" value="4.9" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card>
          <h2 className="text-2xl font-bold text-[var(--heading)]">Lead requests</h2>
          <div className="mt-5 grid gap-3">
            {leadRequests.map((lead) => (
              <div className="grid gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 md:grid-cols-[1fr_auto]" key={lead.customer}>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-[var(--heading)]">{lead.customer}</h3>
                    <Badge icon={Sparkles}>{lead.score}% match</Badge>
                  </div>
                  <p className="mt-2 text-sm">
                    {lead.type} in {lead.location} with {lead.budget} budget
                  </p>
                </div>
                <Button icon={MessageSquare} variant="secondary">
                  Reply
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-bold text-[var(--heading)]">Revenue summary</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer height="100%" width="100%">
              <BarChart data={revenueData}>
                <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--text)" />
                <YAxis stroke="var(--text)" />
                <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8 }} />
                <Bar dataKey="revenue" fill="var(--accent)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-bold text-[var(--heading)]">Portfolio manager</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {builders[0].portfolio.map((project) => (
              <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]" key={project.title}>
                <img alt={project.title} className="h-36 w-full object-cover" src={project.image} />
                <div className="p-3">
                  <div className="font-bold text-[var(--heading)]">{project.title}</div>
                  <div className="mt-1 text-sm">{project.type}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-lg border border-dashed border-[var(--border)] bg-[var(--surface)] p-5 text-center">
            <Upload className="mx-auto text-[var(--accent)]" size={28} />
            <div className="mt-3 font-bold text-[var(--heading)]">Upload completed project</div>
            <p className="mt-1 text-sm">Images, budget, timeline, and handover proof appear in customer-facing profiles.</p>
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-bold text-[var(--heading)]">Active projects and messages</h2>
          <div className="mt-5 grid gap-4">
            {[
              ['Sarjapur Courtyard Villa', 'RCC frame in progress', '68%'],
              ['Whitefield Smart Duplex', 'MEP rough-in', '44%'],
              ['Net-zero Office Shell', 'Foundation checks', '22%'],
            ].map(([project, status, progress]) => (
              <div className="rounded-lg bg-[var(--surface)] p-4" key={project}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-[var(--heading)]">{project}</div>
                    <div className="mt-1 text-sm">{status}</div>
                  </div>
                  <Badge>{progress}</Badge>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-3">
            {['Customer requested flooring samples', 'Engineer uploaded weekly site report'].map((message) => (
              <div className="flex items-center gap-3 rounded-lg border border-[var(--border)] p-3 text-sm" key={message}>
                <MessageCircle className="text-[var(--accent)]" size={18} />
                {message}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Page>
  )
}

function BuilderCard({ builder }) {
  return (
    <Card className="overflow-hidden p-0">
      <img alt={`${builder.company} featured project`} className="h-52 w-full object-cover" src={builder.image} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-3">
            <img alt={builder.builderName} className="h-13 w-13 rounded-full object-cover" src={builder.avatar} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold text-[var(--heading)]">{builder.company}</h3>
                {builder.verified ? (
                  <span className="text-[var(--success)]" title="Verified builder">
                    <BadgeCheck size={18} />
                  </span>
                ) : null}
              </div>
              <div className="mt-1 flex items-center gap-1 text-sm text-[var(--text)]">
                <MapPin size={15} />
                {builder.location}
              </div>
            </div>
          </div>
          <Badge icon={Star}>{builder.rating}</Badge>
        </div>
        <p className="mt-4 text-sm leading-6">{builder.tagline}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <MiniStat label="Experience" value={`${builder.experience}y`} />
          <MiniStat label="Projects" value={builder.projects} />
          <MiniStat label="Rate" value={`Rs. ${builder.pricePerSqft}`} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {builder.categories.slice(0, 3).map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Button className="flex-1" icon={User} to={`/builders/${builder.id}`} variant="secondary">
            View Profile
          </Button>
          <Button className="flex-1" icon={FileText} to="/quotes">
            Request Quote
          </Button>
        </div>
      </div>
    </Card>
  )
}

function CompactBuilder({ builder, score }) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="flex items-center gap-3">
        <img alt={builder.builderName} className="h-12 w-12 rounded-full object-cover" src={builder.avatar} />
        <div>
          <div className="font-bold text-[var(--heading)]">{builder.company}</div>
          <div className="text-sm text-[var(--text)]">{builder.location}</div>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <Badge icon={Sparkles}>{score}% match</Badge>
        <span className="flex items-center gap-1 text-sm font-bold text-[var(--heading)]">
          <Star fill="currentColor" size={15} />
          {builder.rating}
        </span>
      </div>
      <Button className="mt-4 w-full" icon={ChevronRight} to={`/builders/${builder.id}`} variant="secondary">
        Open
      </Button>
    </div>
  )
}

function BudgetEstimator() {
  const [area, setArea] = useState(3200)
  const [finish, setFinish] = useState('premium')
  const rates = { standard: 2100, premium: 2850, luxury: 3600 }
  const estimated = area * rates[finish]

  return (
    <Card>
      <div className="flex items-center gap-2">
        <Calculator className="text-[var(--accent)]" size={22} />
        <h2 className="text-xl font-bold text-[var(--heading)]">Budget estimator</h2>
      </div>
      <div className="mt-5 grid gap-4">
        <label className="grid gap-2 text-sm font-semibold text-[var(--heading)]">
          Built-up area
          <input max="8000" min="800" step="100" type="range" value={area} onChange={(event) => setArea(Number(event.target.value))} />
          <span className="text-sm text-[var(--text)]">{area.toLocaleString('en-IN')} sq ft</span>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[var(--heading)]">
          Finish level
          <select className="input" value={finish} onChange={(event) => setFinish(event.target.value)}>
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
            <option value="luxury">Luxury</option>
          </select>
        </label>
        <div className="rounded-lg bg-[var(--surface)] p-4">
          <div className="text-sm text-[var(--text)]">Estimated construction cost</div>
          <div className="mt-1 text-3xl font-bold text-[var(--accent)]">{formatCurrency(estimated)}</div>
          <div className="mt-2 text-xs font-semibold uppercase text-[var(--text)]">
            Rate: Rs. {rates[finish].toLocaleString('en-IN')} / sq ft
          </div>
        </div>
      </div>
    </Card>
  )
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-[var(--text)]">{label}</div>
          <div className="mt-2 text-2xl font-bold text-[var(--heading)]">{value}</div>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
          <Icon size={22} />
        </div>
      </div>
    </Card>
  )
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-lg bg-[var(--surface)] p-3">
      <div className="text-xs font-bold uppercase text-[var(--text)]">{label}</div>
      <div className="mt-1 font-bold text-[var(--heading)]">{value}</div>
    </div>
  )
}

function Metric({ label, value }) {
  return (
    <div className="rounded-lg bg-[var(--surface)] p-4">
      <div className="text-xs font-bold uppercase text-[var(--text)]">{label}</div>
      <div className="mt-2 text-xl font-bold text-[var(--heading)]">{value}</div>
    </div>
  )
}

function ProgressBar({ value }) {
  return (
    <div className="h-3 overflow-hidden rounded-full bg-[var(--surface-strong)]">
      <div className="h-full rounded-full bg-[var(--accent)] transition-all" style={{ width: `${value}%` }} />
    </div>
  )
}

function FormField({ children, label }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-[var(--heading)]">
      {label}
      {children}
    </label>
  )
}

function AiAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi, I can estimate budgets, explain quote differences, suggest materials, and recommend builders.',
    },
  ])
  const [input, setInput] = useState('')

  function respond(text) {
    const lower = text.toLowerCase()
    if (lower.includes('budget')) {
      return 'For a 3,200 sq ft premium villa, the mock estimate is Rs. 1.72Cr to Rs. 1.96Cr before interior upgrades and approval fees.'
    }
    if (lower.includes('material')) {
      return 'For long-term durability, compare TMT grade, block type, waterproofing brand, window systems, and MEP warranties before choosing.'
    }
    if (lower.includes('builder') || lower.includes('recommend')) {
      return 'Aarya BuildWorks is the strongest premium villa match. EcoForm is better if sustainability is the primary decision factor.'
    }
    if (lower.includes('quote')) {
      return 'Aarya has the best quality-timeline balance, EcoForm has the best sustainability fit, and NorthStar is the fastest delivery option.'
    }
    return 'I would shortlist builders by verified license, similar completed projects, review quality, budget accuracy, and weekly reporting discipline.'
  }

  function sendMessage(text = input) {
    if (!text.trim()) return
    const answer = respond(text)
    setMessages((current) => [...current, { role: 'user', text }, { role: 'assistant', text: answer }])
    setInput('')
    setOpen(true)
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open ? (
        <Card className="w-[min(380px,calc(100vw-40px))] p-0">
          <div className="flex items-center justify-between border-b border-[var(--border)] p-4">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)] text-white">
                <Bot size={19} />
              </span>
              <div>
                <div className="font-bold text-[var(--heading)]">BuildWise AI</div>
                <div className="text-xs text-[var(--text)]">Mock assistant</div>
              </div>
            </div>
            <IconButton className="h-9 w-9" label="Close assistant" onClick={() => setOpen(false)}>
              <X size={17} />
            </IconButton>
          </div>
          <div className="max-h-80 overflow-y-auto p-4">
            <div className="grid gap-3">
              {messages.map((message, index) => (
                <div
                  className={cn(
                    'max-w-[88%] rounded-lg px-3 py-2 text-sm leading-6',
                    message.role === 'assistant'
                      ? 'justify-self-start bg-[var(--surface)] text-[var(--heading)]'
                      : 'justify-self-end bg-[var(--accent)] text-white',
                  )}
                  key={`${message.role}-${index}`}
                >
                  {message.text}
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Estimate budget', 'Recommend builder', 'Compare quotes', 'Suggest materials'].map((prompt) => (
                <button className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-semibold" key={prompt} type="button" onClick={() => sendMessage(prompt)}>
                  {prompt}
                </button>
              ))}
            </div>
          </div>
          <form
            className="flex gap-2 border-t border-[var(--border)] p-3"
            onSubmit={(event) => {
              event.preventDefault()
              sendMessage()
            }}
          >
            <input className="input min-h-10 flex-1" placeholder="Ask about budget or builders" value={input} onChange={(event) => setInput(event.target.value)} />
            <IconButton label="Send message">
              <Send size={17} />
            </IconButton>
          </form>
        </Card>
      ) : null}

      <button
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-xl transition hover:-translate-y-0.5"
        title="Open AI assistant"
        type="button"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} /> : <Bot size={24} />}
      </button>
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--heading)] text-[var(--bg)]">
      <Page className="grid gap-8 py-10 md:grid-cols-[1fr_auto]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)] text-white">
              <Hammer size={22} />
            </span>
            <span className="text-xl font-bold">BuildWise</span>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-6 opacity-78">
            A high-fidelity hackathon prototype for a verified construction marketplace with mock AI matching,
            transparent quotes, project tracking, and builder-side operations.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button icon={Mail} to="/auth" variant="primary">
            Join demo
          </Button>
          <Button icon={Zap} to="/requirements" variant="secondary">
            Try AI match
          </Button>
        </div>
      </Page>
    </footer>
  )
}

export default App
