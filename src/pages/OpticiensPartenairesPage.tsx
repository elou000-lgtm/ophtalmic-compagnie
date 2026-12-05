import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface OpticiensPartenairesPageProps {
  onNavigateTo: (selector: string) => void;
}

interface PartnerOptician {
  id: string;
  name: string;
  address: string;
  zip: string;
  city: string;
  phone: string;
  lat: number;
  lng: number;
}

interface ScoredOptician extends PartnerOptician {
  distanceKm?: number;
}

const FRANCE_CENTER: [number, number] = [46.65, 2.35];
const FRANCE_ZOOM = 6;

const QUICK_CITIES = [
  'Paris',
  'Marseille',
  'Lyon',
  'Nice',
  'Grenoble',
  'Toulouse',
  'Bordeaux',
];

function normalizeText(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function formatPhone(phone: string): string {
  if (phone.length !== 10) return phone;
  return phone.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function OpticiensPartenairesPage({ onNavigateTo }: OpticiensPartenairesPageProps) {
  const [opticians, setOpticians] = useState<PartnerOptician[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<'idle' | 'locating' | 'error'>('idle');
  const [selectedOptician, setSelectedOptician] = useState<ScoredOptician | null>(null);
  const [visibleCount, setVisibleCount] = useState(40);
  const [showMapIntro, setShowMapIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const introOverlayRef = useRef<HTMLDivElement>(null);
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const introCloudRef = useRef<HTMLDivElement>(null);
  const introExitingRef = useRef(false);

  const dismissMapIntro = useCallback(() => {
    if (introExitingRef.current) return;
    introExitingRef.current = true;

    const overlay = introOverlayRef.current;
    const video = introVideoRef.current;
    const cloud = introCloudRef.current;

    if (!overlay || !cloud) {
      document.body.style.overflow = '';
      setShowMapIntro(false);
      return;
    }

    const leftCloud = cloud.querySelector<HTMLElement>('.opt-cloud-bank--left');
    const rightCloud = cloud.querySelector<HTMLElement>('.opt-cloud-bank--right');
    const centerCloud = cloud.querySelector<HTMLElement>('.opt-cloud-bank--center');
    const mistLayer = cloud.querySelector<HTMLElement>('.opt-cloud-bank--mist');

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = '';
        setShowMapIntro(false);
      },
    });

    // Phase 1: Dive into atmospheric clouds as the Earth zoom peaks
    if (video) {
      tl.to(
        video,
        {
          scale: 1.18,
          filter: 'blur(8px)',
          duration: 0.45,
          ease: 'power2.in',
        },
        0
      );
    }

    tl.to(
      cloud,
      {
        opacity: 1,
        duration: 0.32,
        ease: 'power2.out',
      },
      0
    );

    if (centerCloud) {
      tl.fromTo(
        centerCloud,
        { scale: 0.65, opacity: 0.25 },
        { scale: 1.25, opacity: 0.96, duration: 0.34, ease: 'power2.out' },
        0
      );
    }

    if (mistLayer) {
      tl.fromTo(
        mistLayer,
        { opacity: 0, scale: 0.85 },
        { opacity: 0.9, scale: 1.15, duration: 0.34, ease: 'power2.out' },
        0.04
      );
    }

    // Phase 2: Fade out video behind clouds & part the cloud banks outward to reveal France
    if (video) {
      tl.to(
        video,
        {
          opacity: 0,
          duration: 0.24,
          ease: 'power1.out',
        },
        0.3
      );
    }

    tl.to(
      overlay,
      {
        backgroundColor: 'rgba(0, 0, 0, 0)',
        duration: 0.28,
        ease: 'power1.out',
      },
      0.3
    );

    if (leftCloud) {
      tl.to(
        leftCloud,
        {
          xPercent: -52,
          yPercent: -10,
          scale: 1.95,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
        },
        0.34
      );
    }

    if (rightCloud) {
      tl.to(
        rightCloud,
        {
          xPercent: 52,
          yPercent: 8,
          scale: 1.95,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
        },
        0.34
      );
    }

    if (centerCloud) {
      tl.to(
        centerCloud,
        {
          scale: 2.45,
          opacity: 0,
          duration: 0.68,
          ease: 'power2.out',
        },
        0.34
      );
    }

    if (mistLayer) {
      tl.to(
        mistLayer,
        {
          scale: 2.1,
          opacity: 0,
          duration: 0.64,
          ease: 'power2.out',
        },
        0.36
      );
    }
  }, []);

  useEffect(() => {
    if (!showMapIntro) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const video = introVideoRef.current;
    if (video) {
      video.playbackRate = 2.0;
      void video.play().catch(() => {
        dismissMapIntro();
      });
    }

    const fallbackTimer = window.setTimeout(dismissMapIntro, 3500);
    return () => {
      window.clearTimeout(fallbackTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [showMapIntro, dismissMapIntro]);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const activePinRef = useRef<L.CircleMarker | null>(null);
  const userPinRef = useRef<L.CircleMarker | null>(null);
  const canvasRendererRef = useRef<L.Canvas | null>(null);

  // Fetch 934 official partner opticians
  useEffect(() => {
    let active = true;
    fetch('/data/opticiens-partenaires.json')
      .then((res) => res.json())
      .then((data: PartnerOptician[]) => {
        if (!active) return;
        setOpticians(data);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Initialize Leaflet France map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      center: FRANCE_CENTER,
      zoom: FRANCE_ZOOM,
      minZoom: 5,
      maxZoom: 18,
      zoomControl: false,
      scrollWheelZoom: true,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const renderer = L.canvas({ padding: 0.5 });
    const layer = L.layerGroup().addTo(map);

    mapRef.current = map;
    canvasRendererRef.current = renderer;
    markersLayerRef.current = layer;

    // Ensure Leaflet recalculates dimensions cleanly after SPA route mount
    const raf = window.requestAnimationFrame(() => map.invalidateSize());
    const t1 = window.setTimeout(() => map.invalidateSize(), 250);
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(container);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      activePinRef.current = null;
      userPinRef.current = null;
      canvasRendererRef.current = null;
    };
  }, []);

  const filtered = useMemo<ScoredOptician[]>(() => {
    const q = normalizeText(query);
    let list: ScoredOptician[] = opticians.map((o) =>
      userCoords
        ? { ...o, distanceKm: haversineKm(userCoords.lat, userCoords.lng, o.lat, o.lng) }
        : o
    );

    if (selectedCity) {
      const cityNorm = normalizeText(selectedCity).replace(/-/g, ' ');
      list = list.filter((o) =>
        normalizeText(o.city).replace(/-/g, ' ').startsWith(cityNorm)
      );
    } else if (q) {
      const tokens = q.split(/\s+/).filter(Boolean);
      list = list.filter((o) => {
        const hay = normalizeText(`${o.name} ${o.zip} ${o.city} ${o.address}`);
        return tokens.every((tok) => hay.includes(tok));
      });
    }

    if (userCoords) {
      list.sort((a, b) => (a.distanceKm ?? 99999) - (b.distanceKm ?? 99999));
    } else if (q) {
      list.sort((a, b) => {
        const aStarts = normalizeText(a.city).startsWith(q) || a.zip.startsWith(q) ? 0 : 1;
        const bStarts = normalizeText(b.city).startsWith(q) || b.zip.startsWith(q) ? 0 : 1;
        if (aStarts !== bStarts) return aStarts - bStarts;
        return a.city.localeCompare(b.city, 'fr');
      });
    } else {
      list.sort((a, b) => a.city.localeCompare(b.city, 'fr'));
    }

    return list;
  }, [opticians, query, selectedCity, userCoords]);

  // Render all filtered partner markers on the France map (60 FPS via Canvas)
  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    const renderer = canvasRendererRef.current;
    if (!map || !layer || !renderer) return;

    layer.clearLayers();

    for (const opt of filtered) {
      const marker = L.circleMarker([opt.lat, opt.lng], {
        renderer,
        radius: 6,
        fillColor: '#0f1115',
        color: '#3d94eb',
        weight: 1.8,
        opacity: 0.95,
        fillOpacity: 0.88,
      });

      marker.bindTooltip(`${opt.name} — ${opt.city}`, {
        direction: 'top',
        offset: [0, -6],
        className: 'opt-map-tooltip',
      });

      marker.on('click', () => {
        setSelectedOptician(opt);
        map.flyTo([opt.lat, opt.lng], Math.max(map.getZoom(), 13), { duration: 0.65 });
      });

      marker.addTo(layer);
    }

    // Fit map view smoothly when searching a city/postal code, or reset to France
    if (query.trim() && filtered.length > 0) {
      if (filtered.length === 1) {
        map.flyTo([filtered[0].lat, filtered[0].lng], 14, { duration: 0.75 });
      } else {
        const bounds = L.latLngBounds(filtered.map((o) => [o.lat, o.lng] as [number, number]));
        map.flyToBounds(bounds, { padding: [48, 48], maxZoom: 13, duration: 0.75 });
      }
    } else if (!query.trim() && !userCoords) {
      map.flyTo(FRANCE_CENTER, FRANCE_ZOOM, { duration: 0.7 });
    }
  }, [filtered, query, userCoords]);

  // Highlight selected optician pin on top of all markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (activePinRef.current) {
      activePinRef.current.remove();
      activePinRef.current = null;
    }

    if (selectedOptician) {
      const pin = L.circleMarker([selectedOptician.lat, selectedOptician.lng], {
        radius: 10,
        fillColor: '#3d94eb',
        color: '#ffffff',
        weight: 3,
        opacity: 1,
        fillOpacity: 1,
      }).addTo(map);
      pin.bringToFront();
      activePinRef.current = pin;
    }
  }, [selectedOptician]);

  // Show user location pin when geolocated
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (userPinRef.current) {
      userPinRef.current.remove();
      userPinRef.current = null;
    }

    if (userCoords) {
      const pin = L.circleMarker([userCoords.lat, userCoords.lng], {
        radius: 8,
        fillColor: '#e6b85c',
        color: '#ffffff',
        weight: 2.5,
        opacity: 1,
        fillOpacity: 0.95,
      })
        .bindTooltip('Votre position', { direction: 'top', offset: [0, -6] })
        .addTo(map);
      userPinRef.current = pin;
      map.flyTo([userCoords.lat, userCoords.lng], 11, { duration: 0.8 });
    }
  }, [userCoords]);

  const handleSelectFromList = (opt: ScoredOptician) => {
    setSelectedOptician(opt);
    if (mapRef.current) {
      mapRef.current.flyTo([opt.lat, opt.lng], 14, { duration: 0.65 });
    }
  };

  const handleGeolocate = () => {
    if (!('geolocation' in navigator)) {
      setGeoStatus('error');
      return;
    }
    setGeoStatus('locating');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setQuery('');
        setSelectedCity(null);
        setSelectedOptician(null);
        setVisibleCount(40);
        setGeoStatus('idle');
      },
      () => {
        setGeoStatus('error');
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const handleResetFrance = () => {
    setQuery('');
    setSelectedCity(null);
    setUserCoords(null);
    setSelectedOptician(null);
    setVisibleCount(40);
    if (mapRef.current) {
      mapRef.current.flyTo(FRANCE_CENTER, FRANCE_ZOOM, { duration: 0.7 });
    }
  };

  const activeScopeLabel = selectedCity
    ? selectedCity
    : query.trim()
      ? query.trim()
      : userCoords
        ? 'Autour de vous'
        : 'France entière';

  return (
    <div className="opt-page">
      {showMapIntro && (
        <div
          ref={introOverlayRef}
          className="opt-map-preloader"
          aria-hidden="true"
        >
          <video
            ref={introVideoRef}
            src="/videos/loadermap.mp4"
            className="opt-map-preloader-video"
            autoPlay
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => {
              e.currentTarget.playbackRate = 2.0;
            }}
            onPlay={(e) => {
              e.currentTarget.playbackRate = 2.0;
            }}
            onTimeUpdate={(e) => {
              const v = e.currentTarget;
              if (v.duration && v.duration - v.currentTime <= 0.45) {
                dismissMapIntro();
              }
            }}
            onEnded={dismissMapIntro}
            onError={dismissMapIntro}
          />
          <div ref={introCloudRef} className="opt-cloud-veil" aria-hidden="true">
            <div className="opt-cloud-bank opt-cloud-bank--mist" />
            <div className="opt-cloud-bank opt-cloud-bank--left" />
            <div className="opt-cloud-bank opt-cloud-bank--right" />
            <div className="opt-cloud-bank opt-cloud-bank--center" />
          </div>
        </div>
      )}

      {/* ── ACT 1: COMPACT OBSIDIAN HEADER + SEARCH BAR ───────────────────── */}
      <header className="section-dark opt-hero opt-hero--compact" data-header-theme="dark">
        <div className="opt-hero-scrim" aria-hidden="true" />

        <div className="shell opt-hero-top">
          <div className="opt-hero-heading">
            <p className="lens-hero-kicker">
              Réseau France · {opticians.length || 934} partenaires
            </p>
            <h1 className="display-hero opt-hero-title opt-hero-title--compact">
              OPTICIENS PARTENAIRES.
            </h1>
          </div>

          <div className="opt-hero-controls">
            <form
              className="opt-search-pill"
              onSubmit={(e) => {
                e.preventDefault();
                setSelectedOptician(null);
              }}
            >
              <svg
                className="opt-search-icon"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                className="opt-search-input"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedCity(null);
                  setSelectedOptician(null);
                  setVisibleCount(40);
                }}
                placeholder="Ville, code postal ou nom d’un opticien..."
                aria-label="Rechercher un opticien partenaire par ville ou code postal"
              />
              <button
                type="button"
                className="opt-geo-btn"
                onClick={handleGeolocate}
                disabled={geoStatus === 'locating'}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3" strokeLinecap="round" />
                </svg>
                <span>{geoStatus === 'locating' ? 'Localisation…' : 'Autour de moi'}</span>
              </button>
            </form>

            {geoStatus === 'error' && (
              <p className="opt-geo-msg">
                Géolocalisation indisponible — saisissez votre ville ou code postal.
              </p>
            )}

            <div className="opt-city-chips" aria-label="Raccourcis villes">
              <button
                type="button"
                className={`opt-city-chip ${!query && !userCoords ? 'is-active' : ''}`}
                onClick={handleResetFrance}
              >
                France entière
              </button>
              {QUICK_CITIES.map((city) => {
                const isActive =
                  selectedCity === city || normalizeText(query) === normalizeText(city);
                return (
                  <button
                    key={city}
                    type="button"
                    className={`opt-city-chip ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      setQuery(city);
                      setSelectedCity(city);
                      setUserCoords(null);
                      setSelectedOptician(null);
                      setVisibleCount(40);
                    }}
                  >
                    {city}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* ── ACT 2: FRANCE MAP CENTERPIECE + DIRECTORY DRAWER ──────────────── */}
      <section
        className="section-ivory opt-map-section"
        data-header-theme="light"
        aria-label="Carte interactive de France des opticiens partenaires"
      >
        <div className="opt-workspace">
          {/* Primary Centerpiece: Interactive Map of France */}
          <div className="opt-france-stage">
            <div ref={mapContainerRef} className="opt-leaflet-canvas" />

            <div className="opt-map-pill" aria-live="polite">
              <span className="opt-map-dot" aria-hidden="true" />
              {loading
                ? 'Chargement des partenaires…'
                : `${activeScopeLabel} · ${filtered.length} opticien${filtered.length > 1 ? 's' : ''}`}
            </div>

            {selectedOptician && (
              <div className="opt-float-card">
                <button
                  type="button"
                  className="opt-float-close"
                  onClick={() => setSelectedOptician(null)}
                  aria-label="Fermer la fiche"
                >
                  ✕
                </button>
                <span className="opt-selected-kicker">Opticien partenaire Ophtalmic</span>
                <h2 className="opt-selected-name">{selectedOptician.name}</h2>
                <p className="opt-selected-addr">
                  {selectedOptician.address}
                  <br />
                  {selectedOptician.zip} {selectedOptician.city}
                  {typeof selectedOptician.distanceKm === 'number' && (
                    <>
                      {' '}
                      ·{' '}
                      {selectedOptician.distanceKm < 10
                        ? `${selectedOptician.distanceKm.toFixed(1).replace('.', ',')} km`
                        : `${Math.round(selectedOptician.distanceKm)} km`}
                    </>
                  )}
                </p>
                <div className="opt-selected-actions">
                  {selectedOptician.phone && (
                    <a href={`tel:${selectedOptician.phone}`} className="btn-ghost-light">
                      {formatPhone(selectedOptician.phone)}
                    </a>
                  )}
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${selectedOptician.lat},${selectedOptician.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-solid-light"
                  >
                    Itinéraire <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Companion Panel: Scrollable Directory */}
          <aside className="opt-side-panel" aria-label="Liste des opticiens partenaires">
            <div className="opt-side-header">
              <div className="opt-side-heading">
                <span className="opt-side-city">{activeScopeLabel}</span>
                <span className="opt-side-count">
                  {loading
                    ? 'Chargement…'
                    : `${filtered.length} point${filtered.length > 1 ? 's' : ''} de vente`}
                </span>
              </div>
              {(query || selectedCity || userCoords) && (
                <button type="button" className="opt-side-reset" onClick={handleResetFrance}>
                  Vue France
                </button>
              )}
            </div>

            <div className="opt-side-scroll">
              {!loading && filtered.length === 0 ? (
                <div className="opt-empty">
                  <p className="opt-empty-title">Aucun résultat pour « {query} ».</p>
                  <p className="opt-empty-copy">
                    Essayez avec un code postal, un numéro de département ou une ville voisine.
                  </p>
                </div>
              ) : (
                <>
                  {filtered.slice(0, visibleCount).map((opt) => {
                    const isSelected = selectedOptician?.id === opt.id;
                    return (
                      <article
                        key={opt.id}
                        className={`opt-row ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => handleSelectFromList(opt)}
                      >
                        <div className="opt-row-top">
                          <h3 className="opt-row-name">{opt.name}</h3>
                          {typeof opt.distanceKm === 'number' && (
                            <span className="opt-card-dist">
                              {opt.distanceKm < 10
                                ? `${opt.distanceKm.toFixed(1).replace('.', ',')} km`
                                : `${Math.round(opt.distanceKm)} km`}
                            </span>
                          )}
                        </div>
                        <p className="opt-row-addr">
                          {opt.address} · <strong>{opt.zip} {opt.city}</strong>
                        </p>
                        <div className="opt-row-links">
                          {opt.phone && (
                            <a
                              href={`tel:${opt.phone}`}
                              className="opt-card-link"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {formatPhone(opt.phone)}
                            </a>
                          )}
                          <a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${opt.lat},${opt.lng}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="opt-card-dir"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Itinéraire ↗
                          </a>
                        </div>
                      </article>
                    );
                  })}

                  {filtered.length > visibleCount && (
                    <button
                      type="button"
                      className="opt-more-btn"
                      onClick={() => setVisibleCount((c) => c + 40)}
                    >
                      Afficher plus ({filtered.length - visibleCount} restants)
                    </button>
                  )}
                </>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* ── ACT 3: PROFESSIONAL NETWORK CLOSING BAND ──────────────────────── */}
      <section className="section-dark opt-pro-band" data-header-theme="dark">
        <div className="shell opt-pro-inner">
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            Professionnels de la vue
          </p>
          <h2 className="opt-pro-title">
            Rejoindre le réseau <em>Ophtalmic Compagnie.</em>
          </h2>
          <p className="opt-pro-copy">
            Vous êtes opticien et souhaitez proposer nos verres Origine France Garantie, nos
            lentilles de contact et nos solutions d’entretien à vos porteurs ?
          </p>
          <div className="opt-pro-actions">
            <button
              type="button"
              className="btn-solid-light"
              onClick={() => onNavigateTo('/contact')}
            >
              Contacter nos équipes <span aria-hidden="true">→</span>
            </button>
            <a
              href="https://www.ophtalmic-espace.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              Accéder à E-SPACE <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
