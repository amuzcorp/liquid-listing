import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet.markercluster'
import 'leaflet/dist/leaflet.css'
import 'leaflet.markercluster/dist/MarkerCluster.css'
import './MapView.css'

type Theme = 'light' | 'dark'

type Spot = { lat: number; lng: number; name: string; emoji: string }

/* Major Korean cities — markers are scattered around each with jitter */
const CITY_SEEDS: { lat: number; lng: number; weight: number }[] = [
  { lat: 37.5665, lng: 126.978, weight: 24 }, // Seoul
  { lat: 35.1796, lng: 129.0756, weight: 14 }, // Busan
  { lat: 37.4563, lng: 126.7052, weight: 8 }, // Incheon
  { lat: 35.8714, lng: 128.6014, weight: 9 }, // Daegu
  { lat: 36.3504, lng: 127.3845, weight: 7 }, // Daejeon
  { lat: 35.1595, lng: 126.8526, weight: 6 }, // Gwangju
  { lat: 35.5384, lng: 129.3114, weight: 5 }, // Ulsan
  { lat: 37.2636, lng: 127.0286, weight: 6 }, // Suwon
  { lat: 33.4996, lng: 126.5312, weight: 6 }, // Jeju
  { lat: 37.7519, lng: 128.8761, weight: 4 }, // Gangneung
  { lat: 35.8242, lng: 127.148, weight: 5 }, // Jeonju
  { lat: 35.2281, lng: 128.6811, weight: 6 }, // Changwon
]

const EMOJIS = ['🍸', '🍣', '💆', '🍖', '☕', '🎤', '🍷', '🍜', '🛍️', '🏨', '💈', '🎳']
const NAMES = [
  'Glass Lounge',
  'Neon Garden',
  'Velvet Room',
  'Aurora Bar',
  'Crystal Spa',
  'Ember BBQ',
  'Azure Cafe',
  'Prism Club',
  'Golden Hour',
  'Sakura Den',
]

function buildSpots(): Spot[] {
  const spots: Spot[] = []
  let i = 0
  for (const c of CITY_SEEDS) {
    for (let k = 0; k < c.weight; k++) {
      const jLat = (Math.random() - 0.5) * 0.16
      const jLng = (Math.random() - 0.5) * 0.2
      spots.push({
        lat: c.lat + jLat,
        lng: c.lng + jLng,
        name: `${NAMES[i % NAMES.length]} ${i + 1}`,
        emoji: EMOJIS[i % EMOJIS.length],
      })
      i++
    }
  }
  return spots // ~100 markers
}

const TILES: Record<Theme, { url: string; attribution: string }> = {
  light: {
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO',
  },
  dark: {
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO',
  },
}

function makeSpotIcon(emoji: string) {
  return L.divIcon({
    html: `<div class="spot-pin"><span>${emoji}</span></div>`,
    className: 'spot-pin-wrap',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  })
}

function makeClusterIcon(count: number) {
  const size = count < 10 ? 44 : count < 30 ? 54 : 64
  const tier = count < 10 ? 's' : count < 30 ? 'm' : 'l'
  return L.divIcon({
    html: `<div class="cluster cluster--${tier}" style="width:${size}px;height:${size}px">
             <span>${count}</span>
           </div>`,
    className: 'cluster-wrap',
    iconSize: L.point(size, size),
  })
}

export default function MapView({ theme }: { theme: Theme }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const tileRef = useRef<L.TileLayer | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      center: [36.5, 127.8],
      zoom: 7,
      zoomControl: false,
      attributionControl: false,
    })
    mapRef.current = map

    const t = TILES[theme]
    tileRef.current = L.tileLayer(t.url, { maxZoom: 19 }).addTo(map)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const clusterGroup = (L as any).markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 60,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      iconCreateFunction: (cluster: any) =>
        makeClusterIcon(cluster.getChildCount()),
    })

    for (const s of buildSpots()) {
      const marker = L.marker([s.lat, s.lng], { icon: makeSpotIcon(s.emoji) })
      marker.bindPopup(
        `<div class="spot-popup"><strong>${s.name}</strong></div>`,
      )
      clusterGroup.addLayer(marker)
    }
    map.addLayer(clusterGroup)

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  // Swap tiles on theme change
  useEffect(() => {
    if (!mapRef.current) return
    if (tileRef.current) tileRef.current.remove()
    const t = TILES[theme]
    tileRef.current = L.tileLayer(t.url, { maxZoom: 19 }).addTo(mapRef.current)
  }, [theme])

  return <div className="mapview" ref={containerRef} />
}
