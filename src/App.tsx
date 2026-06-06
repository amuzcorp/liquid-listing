import { useEffect, useMemo, useRef, useState } from 'react'
import MapView from './MapView'
import './App.css'

/* ----------------------------- Data ----------------------------- */

type Category = { id: number; icon: string; label: string }

const CATEGORIES: Category[] = [
  { id: 1, icon: '🔥', label: 'Trending' },
  { id: 2, icon: '🍣', label: 'Sushi' },
  { id: 3, icon: '🍷', label: 'Wine Bar' },
  { id: 4, icon: '🍸', label: 'Cocktail' },
  { id: 5, icon: '🎤', label: 'Karaoke' },
  { id: 6, icon: '💆', label: 'Spa' },
  { id: 7, icon: '💈', label: 'Barber' },
  { id: 8, icon: '☕', label: 'Cafe' },
  { id: 9, icon: '🍜', label: 'Ramen' },
  { id: 10, icon: '🍖', label: 'BBQ' },
  { id: 11, icon: '🍻', label: 'Pub' },
  { id: 12, icon: '🎮', label: 'Arcade' },
  { id: 13, icon: '🎳', label: 'Bowling' },
  { id: 14, icon: '🎬', label: 'Cinema' },
  { id: 15, icon: '🏋️', label: 'Gym' },
  { id: 16, icon: '🧘', label: 'Yoga' },
  { id: 17, icon: '💅', label: 'Nail' },
  { id: 18, icon: '💇', label: 'Hair' },
  { id: 19, icon: '🛍️', label: 'Shopping' },
  { id: 20, icon: '🏨', label: 'Hotel' },
  { id: 21, icon: '🎨', label: 'Gallery' },
  { id: 22, icon: '🎲', label: 'Board' },
  { id: 23, icon: '🚬', label: 'Lounge' },
  { id: 24, icon: '🍰', label: 'Dessert' },
  { id: 25, icon: '🍔', label: 'Burger' },
  { id: 26, icon: '🌮', label: 'Taco' },
  { id: 27, icon: '🦞', label: 'Seafood' },
  { id: 28, icon: '🏊', label: 'Pool' },
  { id: 29, icon: '🎯', label: 'Darts' },
  { id: 30, icon: '✨', label: 'More' },
]

type Listing = {
  id: number
  name: string
  flag: string
  manager: string
  tag: string
  location: string
  distance: string
  hours: string
  open: boolean
  price: string
  rating: number
  gradient: string
  emoji: string
}

const FLAGS = [
  { flag: '🇰🇷', m: 'Korea' },
  { flag: '🇯🇵', m: 'Japan' },
  { flag: '🇺🇸', m: 'USA' },
  { flag: '🇫🇷', m: 'France' },
  { flag: '🇮🇹', m: 'Italy' },
  { flag: '🇹🇭', m: 'Thailand' },
  { flag: '🇻🇳', m: 'Vietnam' },
  { flag: '🇨🇳', m: 'China' },
  { flag: '🇪🇸', m: 'Spain' },
  { flag: '🇧🇷', m: 'Brazil' },
]

const NAMES = [
  'Glass Lounge',
  'Neon Garden',
  'Velvet Room',
  'Aurora Bar',
  'Moonlit Sushi',
  'Crystal Spa',
  'Ember BBQ',
  'Azure Cafe',
  'Prism Club',
  'Lush Pub',
  'Cloud Nine',
  'Golden Hour',
  'Mirage Hotel',
  'Sakura Den',
  'Frost & Co',
  'Midnight Ramen',
  'Coral Reef',
  'Echo Studio',
  'Saffron Table',
  'Halo Rooftop',
]

const TAGS = ['Premium', 'Hot', 'New', 'Local', 'Trending', 'Editor’s Pick']
const AREAS = ['Gangnam', 'Hongdae', 'Itaewon', 'Seongsu', 'Jongno', 'Yeouido']
const GRADIENTS = [
  'linear-gradient(135deg,#fbc2eb,#a6c1ee)',
  'linear-gradient(135deg,#84fab0,#8fd3f4)',
  'linear-gradient(135deg,#d4fc79,#96e6a1)',
  'linear-gradient(135deg,#a18cd1,#fbc2eb)',
  'linear-gradient(135deg,#ff9a9e,#fecfef)',
  'linear-gradient(135deg,#f6d365,#fda085)',
  'linear-gradient(135deg,#5ee7df,#b490ca)',
  'linear-gradient(135deg,#c79081,#dfa579)',
]
const EMOJIS = ['🍸', '🍣', '💆', '🍖', '☕', '🎤', '🍷', '🍜', '🛍️', '🏨']

const LISTINGS: Listing[] = Array.from({ length: 30 }, (_, i) => {
  const f = FLAGS[i % FLAGS.length]
  const open = i % 4 !== 0
  return {
    id: i + 1,
    name: `${NAMES[i % NAMES.length]} ${i + 1}`,
    flag: f.flag,
    manager: f.m,
    tag: TAGS[i % TAGS.length],
    location: AREAS[i % AREAS.length],
    distance: `${(((i * 37) % 90) / 10 + 0.4).toFixed(1)}km`,
    hours: open ? '18:00 – 02:00' : 'Closed today',
    open,
    price: `₩${(((i % 9) + 3) * 10).toLocaleString()},000~`,
    rating: Number((4.5 + ((i * 7) % 5) / 10).toFixed(1)),
    gradient: GRADIENTS[i % GRADIENTS.length],
    emoji: EMOJIS[i % EMOJIS.length],
  }
})

const DRAWER_LINKS = [
  { icon: '🏠', label: 'Home' },
  { icon: '🧭', label: 'Explore' },
  { icon: '❤️', label: 'Saved' },
  { icon: '🧾', label: 'Bookings' },
  { icon: '🎟️', label: 'Coupons' },
  { icon: '🔔', label: 'Notifications' },
  { icon: '⚙️', label: 'Settings' },
  { icon: '❓', label: 'Help' },
]

const TABS = [
  { id: 'home', icon: '🏠', label: '홈' },
  { id: 'shop', icon: '🏪', label: '샵' },
  { id: 'manager', icon: '🧑‍💼', label: '매니저' },
  { id: 'map', icon: '🗺️', label: '지도' },
  { id: 'story', icon: '🎞️', label: '스토리' },
]

const REGIONS = [
  'Gangnam',
  'Hongdae',
  'Itaewon',
  'Seongsu',
  'Jongno',
  'Yeouido',
  'Jamsil',
  'Mapo',
]

const RECENTS = ['Sushi Gangnam', 'Rooftop bar', 'Spa Seongsu', 'Karaoke']
const PRICE_BANDS = ['₩', '₩₩', '₩₩₩', '₩₩₩₩']

/* ----------------------------- App ----------------------------- */

type Theme = 'light' | 'dark'

function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    window.matchMedia?.('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light',
  )
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeCat, setActiveCat] = useState(1)
  const [liked, setLiked] = useState<Set<number>>(new Set())

  const [activeTab, setActiveTab] = useState('home')
  const [collapsed, setCollapsed] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [openFilter, setOpenFilter] = useState<'region' | 'detail' | null>(null)
  const [region, setRegion] = useState<string | null>(null)
  const [radius, setRadius] = useState(3)
  const [price, setPrice] = useState<number | null>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  /* Collapse the dock when scrolling down, expand when scrolling up (sliver UI) */
  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        const delta = y - lastY
        if (y < 40) setCollapsed(false)
        else if (delta > 6) setCollapsed(true)
        else if (delta < -6) setCollapsed(false)
        lastY = y
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => searchInputRef.current?.focus(), 250)
      return () => clearTimeout(t)
    }
  }, [searchOpen])

  const toggleLike = (id: number) =>
    setLiked((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  const themeIcon = useMemo(() => (theme === 'dark' ? '☀️' : '🌙'), [theme])

  return (
    <div className="app">
      {/* ---------- Off-canvas drawer ---------- */}
      <div
        className={'scrim' + (drawerOpen ? ' scrim--show' : '')}
        onClick={() => setDrawerOpen(false)}
      />
      <aside className={'drawer glass' + (drawerOpen ? ' drawer--open' : '')}>
        <div className="drawer__head">
          <span className="drawer__brand">Lumière</span>
          <button
            className="iconbtn glass"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
          >
            ✕
          </button>
        </div>
        <ul className="drawer__links">
          {DRAWER_LINKS.map((l) => (
            <li key={l.label}>
              <button className="drawer__link" onClick={() => setDrawerOpen(false)}>
                <span className="drawer__icon">{l.icon}</span>
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {activeTab === 'map' && (
        <div className="mappage">
          <MapView theme={theme} />
          <header className="map-top glass">
            <button
              className="iconbtn"
              aria-label="Back"
              onClick={() => setActiveTab('home')}
            >
              ←
            </button>
            <span className="map-top__title">🗺️ 지도</span>
            <button
              className="iconbtn"
              aria-label="Toggle theme"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            >
              {themeIcon}
            </button>
          </header>
        </div>
      )}

      <div className="screen" hidden={activeTab === 'map'}>
        {/* ---------- Top bar (sliver) ---------- */}
        <header className={'topbar glass' + (collapsed ? ' topbar--collapsed' : '')}>
          <button
            className="iconbtn"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
          >
            ☰
          </button>

          <div className="logo">Lumière</div>

          <div className="topbar__right">
            <button
              className="iconbtn"
              aria-label="Toggle theme"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            >
              {themeIcon}
            </button>
            <button className="iconbtn avatar" aria-label="Profile">
              🧑‍🚀
            </button>
          </div>

          {/* Compact categories — revealed when the header collapses */}
          <nav className="minicats" aria-label="Categories">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                className={'minicat' + (activeCat === c.id ? ' minicat--active' : '')}
                onClick={() => setActiveCat(c.id)}
              >
                <span className="minicat__icon">{c.icon}</span>
                <span className="minicat__label">{c.label}</span>
              </button>
            ))}
          </nav>
        </header>

        {/* ---------- Categories (swipeable) ---------- */}
        <nav className="cats" aria-label="Categories">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              className={'cat' + (activeCat === c.id ? ' cat--active' : '')}
              onClick={() => setActiveCat(c.id)}
            >
              <span className="cat__icon glass">{c.icon}</span>
              <span className="cat__label">{c.label}</span>
            </button>
          ))}
        </nav>

        {/* ---------- Listings (plain Tailwind cards) ---------- */}
        <main className="flex flex-col gap-3">
          {LISTINGS.map((item) => (
            <article
              key={item.id}
              className="relative flex gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm transition active:scale-[0.99] dark:border-white/10 dark:bg-slate-900/80"
            >
              <span className="absolute -left-1.5 -top-1.5 z-10 rounded-full bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-md ring-2 ring-white dark:ring-slate-900">
                {item.tag}
              </span>
              <div className="relative grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-linear-to-br from-indigo-100 to-indigo-200 dark:from-slate-800 dark:to-slate-700">
                <span className="text-4xl drop-shadow-sm">{item.emoji}</span>
                <button
                  className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-white/80 text-sm shadow-sm backdrop-blur transition active:scale-90 dark:bg-black/40"
                  aria-label="Save"
                  onClick={() => toggleLike(item.id)}
                >
                  {liked.has(item.id) ? '❤️' : '🤍'}
                </button>
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="truncate text-base font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </h2>
                  <span className="shrink-0 text-lg leading-none" title={item.manager}>
                    {item.flag}
                  </span>
                </div>

                <div className="my-0.5 flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <span className="text-amber-500">★</span> {item.rating}
                  </span>
                </div>

                <p className="truncate text-[12.5px] text-slate-500 dark:text-slate-400">
                  📍 {item.location} · {item.distance}
                </p>
                <p className="truncate text-[12.5px] text-slate-500 dark:text-slate-400">
                  🕗{' '}
                  <span
                    className={
                      item.open
                        ? 'font-semibold text-emerald-600 dark:text-emerald-400'
                        : 'font-semibold text-rose-500'
                    }
                  >
                    {item.open ? 'Open' : 'Closed'}
                  </span>{' '}
                  · {item.hours}
                </p>
                <p className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                  {item.price}
                </p>
              </div>
            </article>
          ))}
        </main>
      </div>

      {/* ---------- Bottom dock: sliver tab bar + search FAB ---------- */}
      <div className="dock">
        <nav
          className={'tabbar glass' + (collapsed ? ' tabbar--collapsed' : '')}
          aria-label="Main navigation"
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              className={
                'tab' +
                (activeTab === t.id ? ' tab--active' : '') +
                (collapsed && activeTab !== t.id ? ' tab--hidden' : '')
              }
              onClick={() => {
                setActiveTab(t.id)
                setCollapsed(false)
              }}
            >
              <span className="tab__icon">{t.icon}</span>
              <span className="tab__label">{t.label}</span>
            </button>
          ))}
        </nav>

        <button
          className="fab glass"
          aria-label="Search"
          onClick={() => setSearchOpen(true)}
        >
          🔍
        </button>
      </div>

      {/* ---------- Spotlight search sheet ---------- */}
      <div
        className={'spotlight' + (searchOpen ? ' spotlight--open' : '')}
        role="dialog"
        aria-modal="true"
      >
        <div className="spotlight__scrim" onClick={() => setSearchOpen(false)} />
        <div className="spotlight__sheet glass">
          <div className="spotlight__grip" />

          <div className="searchbar glass">
            <span className="searchbar__icon">🔍</span>
            <input
              ref={searchInputRef}
              className="searchbar__input"
              placeholder="샵, 카테고리, 지역 검색"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                className="searchbar__clear"
                aria-label="Clear"
                onClick={() => setQuery('')}
              >
                ✕
              </button>
            )}
            <button
              className="searchbar__cancel"
              onClick={() => setSearchOpen(false)}
            >
              취소
            </button>
          </div>

          {/* Filter toggles */}
          <div className="filters">
            <button
              className={
                'filter glass' + (openFilter === 'region' ? ' filter--on' : '')
              }
              onClick={() =>
                setOpenFilter((f) => (f === 'region' ? null : 'region'))
              }
            >
              📍 지역{region ? ` · ${region}` : ''}
            </button>
            <button
              className={
                'filter glass' + (openFilter === 'detail' ? ' filter--on' : '')
              }
              onClick={() =>
                setOpenFilter((f) => (f === 'detail' ? null : 'detail'))
              }
            >
              ⚙️ 상세보기
            </button>
          </div>

          {/* Region panel */}
          {openFilter === 'region' && (
            <div className="panel">
              <div className="chips">
                {REGIONS.map((r) => (
                  <button
                    key={r}
                    className={'chip' + (region === r ? ' chip--on' : '')}
                    onClick={() => setRegion((cur) => (cur === r ? null : r))}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Detail panel: radius + price range */}
          {openFilter === 'detail' && (
            <div className="panel">
              <div className="field">
                <div className="field__head">
                  <span>위치 반경</span>
                  <strong>{radius} km</strong>
                </div>
                <input
                  type="range"
                  min={1}
                  max={20}
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="slider"
                />
              </div>
              <div className="field">
                <div className="field__head">
                  <span>가격대</span>
                </div>
                <div className="chips">
                  {PRICE_BANDS.map((p, idx) => (
                    <button
                      key={p}
                      className={'chip' + (price === idx ? ' chip--on' : '')}
                      onClick={() => setPrice((cur) => (cur === idx ? null : idx))}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Recent / suggestions */}
          <div className="suggest">
            <p className="suggest__title">최근 검색</p>
            <div className="chips">
              {RECENTS.map((r) => (
                <button
                  key={r}
                  className="chip"
                  onClick={() => setQuery(r)}
                >
                  🕘 {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
