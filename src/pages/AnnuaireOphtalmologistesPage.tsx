import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useLocale } from '../i18n/LocaleContext';

interface AnnuaireOphtalmologistesPageProps {
  onNavigateTo: (selector: string) => void;
}

interface Ophthalmologist {
  id: string;
  name: string;
  address: string;
  zip: string;
  city: string;
  phone: string;
  lat: number | null;
  lng: number | null;
  profileUrl: string;
  lenses: string[];
}

interface ScoredOphthalmologist extends Ophthalmologist {
  distanceKm?: number;
}

const FRANCE_CENTER: [number, number] = [46.65, 2.35];
const FRANCE_ZOOM = 6;
const getFranceZoom = () =>
  typeof window !== 'undefined' && window.innerWidth <= 640 ? 5 : FRANCE_ZOOM;

const LENS_SPECIALTIES = [
  'Lentille souple',
  'Lentille rigide',
  'Orthokératologie',
  'Kératocône',
  'Lentille sclérale',
] as const;

const LENS_SPECIALTY_LABELS_EN: Record<string, string> = {
  'Lentille souple': 'Soft lens',
  'Lentille rigide': 'Rigid (RGP) lens',
  'Orthokératologie': 'Orthokeratology',
  'Kératocône': 'Keratoconus',
  'Lentille sclérale': 'Scleral lens',
};

function normalizeText(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) {
    return digits.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
  }
  return phone;
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function AnnuaireOphtalmologistesPage({
  onNavigateTo,
}: AnnuaireOphtalmologistesPageProps) {
  const { isEn, t } = useLocale();
  const [practitioners, setPractitioners] = useState<Ophthalmologist[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [selectedLens, setSelectedLens] = useState<string | null>(null);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<'idle' | 'locating' | 'error'>('idle');
  const [selectedDoc, setSelectedDoc] = useState<ScoredOphthalmologist | null>(null);
  const [mobileView, setMobileView] = useState<'map' | 'list'>('map');

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const activePinRef = useRef<L.CircleMarker | null>(null);
  const userPinRef = useRef<L.CircleMarker | null>(null);
  const canvasRendererRef = useRef<L.Canvas | null>(null);

  // Fetch official SFOALC contactology-fitting ophthalmologists directory
  useEffect(() => {
    let active = true;
    fetch('/data/annuaire-ophtalmologistes.json')
      .then((res) => res.json())
      .then((data: Ophthalmologist[]) => {
        if (!active) return;
        setPractitioners(data);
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
      zoom: getFranceZoom(),
      minZoom: 5,
      maxZoom: 18,
      zoomControl: false,
      scrollWheelZoom: true,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    const canvasRenderer = L.canvas({ padding: 0.5 });
    canvasRendererRef.current = canvasRenderer;
    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    const resizeTimer = window.setTimeout(() => map.invalidateSize(), 180);

    return () => {
      window.clearTimeout(resizeTimer);
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      activePinRef.current = null;
      userPinRef.current = null;
    };
  }, []);

  const filtered = useMemo<ScoredOphthalmologist[]>(() => {
    const q = normalizeText(query);

    let list: ScoredOphthalmologist[] = practitioners.map((doc) => ({
      ...doc,
      distanceKm:
        userCoords && doc.lat !== null && doc.lng !== null
          ? haversineKm(userCoords.lat, userCoords.lng, doc.lat, doc.lng)
          : undefined,
    }));

    if (selectedLens) {
      list = list.filter((doc) => doc.lenses.includes(selectedLens));
    }

    if (q) {
      const tokens = q.split(/\s+/).filter(Boolean);
      list = list.filter((doc) => {
        const translatedLenses = doc.lenses.map((l) => LENS_SPECIALTY_LABELS_EN[l] ?? l).join(' ');
        const haystack = normalizeText(
          `${doc.name} ${doc.city} ${doc.zip} ${doc.address} ${doc.lenses.join(' ')} ${translatedLenses}`
        );
        return tokens.every((tok) => haystack.includes(tok));
      });
    }

    if (userCoords) {
      list.sort((a, b) => (a.distanceKm ?? 99999) - (b.distanceKm ?? 99999));
    }

    return list;
  }, [practitioners, query, selectedLens, userCoords]);

  // Render markers on the Leaflet canvas layer whenever filtered list changes
  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    const renderer = canvasRendererRef.current;
    if (!map || !layer || !renderer) return;

    layer.clearLayers();

    const mappable = filtered.filter(
      (doc): doc is ScoredOphthalmologist & { lat: number; lng: number } =>
        typeof doc.lat === 'number' && typeof doc.lng === 'number'
    );

    mappable.forEach((doc) => {
      const marker = L.circleMarker([doc.lat, doc.lng], {
        renderer,
        radius: 6.5,
        color: '#e8c17a',
        weight: 1.75,
        fillColor: '#0f1115',
        fillOpacity: 0.9,
      });

      marker.bindTooltip(doc.city ? `${doc.name} · ${doc.city}` : doc.name, {
        direction: 'top',
        offset: [0, -8],
        className: 'opt-map-tooltip',
      });

      marker.on('click', () => {
        setSelectedDoc(doc);
        map.flyTo([doc.lat, doc.lng], Math.max(map.getZoom(), 13), { duration: 0.7 });
      });

      marker.addTo(layer);
    });

    if ((query.trim() || selectedLens) && mappable.length > 0) {
      if (mappable.length === 1) {
        map.flyTo([mappable[0].lat, mappable[0].lng], 13, { duration: 0.75 });
      } else {
        const bounds = L.latLngBounds(
          mappable.map((d) => [d.lat, d.lng] as [number, number])
        );
        map.flyToBounds(bounds, { padding: [48, 48], maxZoom: 12, duration: 0.75 });
      }
    } else if (!query.trim() && !selectedLens && !userCoords) {
      map.flyTo(FRANCE_CENTER, getFranceZoom(), { duration: 0.7 });
    }
  }, [filtered, query, selectedLens, userCoords]);

  // Highlight selected practitioner pin
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (activePinRef.current) {
      activePinRef.current.remove();
      activePinRef.current = null;
    }

    if (selectedDoc && typeof selectedDoc.lat === 'number' && typeof selectedDoc.lng === 'number') {
      activePinRef.current = L.circleMarker([selectedDoc.lat, selectedDoc.lng], {
        radius: 10.5,
        color: '#ffffff',
        weight: 2.5,
        fillColor: '#e8c17a',
        fillOpacity: 1,
      }).addTo(map);
    }
  }, [selectedDoc]);

  // User geolocation pin
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (userPinRef.current) {
      userPinRef.current.remove();
      userPinRef.current = null;
    }

    if (userCoords) {
      userPinRef.current = L.circleMarker([userCoords.lat, userCoords.lng], {
        radius: 9,
        color: '#ffffff',
        weight: 3,
        fillColor: '#3d94eb',
        fillOpacity: 1,
      })
        .bindTooltip(t('Votre position', 'Your location'), {
          direction: 'top',
          className: 'opt-map-tooltip',
        })
        .addTo(map);
    }
  }, [userCoords, t]);

  const handleSelectFromList = (doc: ScoredOphthalmologist) => {
    setSelectedDoc(doc);
    if (window.innerWidth <= 900) {
      setMobileView('map');
      window.setTimeout(() => {
        mapRef.current?.invalidateSize();
        if (typeof doc.lat === 'number' && typeof doc.lng === 'number') {
          mapRef.current?.flyTo([doc.lat, doc.lng], 13, { duration: 0.65 });
        }
      }, 100);
      return;
    }
    if (mapRef.current && typeof doc.lat === 'number' && typeof doc.lng === 'number') {
      mapRef.current.flyTo([doc.lat, doc.lng], 13, { duration: 0.65 });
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
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserCoords(coords);
        setGeoStatus('idle');
        setSelectedDoc(null);
        if (mapRef.current) {
          mapRef.current.flyTo([coords.lat, coords.lng], 10, { duration: 0.9 });
        }
      },
      () => setGeoStatus('error'),
      { enableHighAccuracy: false, timeout: 9000 }
    );
  };

  const handleReset = () => {
    setQuery('');
    setSelectedLens(null);
    setUserCoords(null);
    setSelectedDoc(null);
    if (mapRef.current) {
      mapRef.current.flyTo(FRANCE_CENTER, getFranceZoom(), { duration: 0.7 });
    }
  };

  const formatLensLabel = (lens: string) =>
    isEn ? (LENS_SPECIALTY_LABELS_EN[lens] ?? lens) : lens;

  const formatDistance = (km: number) =>
    km < 10
      ? `${isEn ? km.toFixed(1) : km.toFixed(1).replace('.', ',')} km`
      : `${Math.round(km)} km`;

  const activeScopeLabel = selectedLens
    ? formatLensLabel(selectedLens)
    : query.trim()
      ? query.trim()
      : userCoords
        ? t('Autour de vous', 'Near you')
        : t('France entière', 'All of France');

  return (
    <div className="opt-page">
      {/* ── ACT 1: COMPACT OBSIDIAN HEADER + SEARCH & LENS SPECIALTIES ────── */}
      <header className="section-dark opt-hero opt-hero--compact" data-header-theme="dark">
        <div className="opt-hero-scrim" aria-hidden="true" />

        <div className="shell opt-hero-top">
          <div className="opt-hero-heading">
            <p className="lens-hero-kicker">
              {t(
                `Annuaire SFOALC · ${practitioners.length || 136} ophtalmologistes adaptateurs`,
                `SFOALC Directory · ${practitioners.length || 136} contact lens fitting ophthalmologists`
              )}
            </p>
            <h1 className="display-hero opt-hero-title opt-hero-title--compact">
              {t('ANNUAIRE OPHTALMOLOGISTES.', 'OPHTHALMOLOGISTS DIRECTORY.')}
            </h1>
          </div>

          <div className="opt-hero-controls">
            <form
              className="opt-search-pill"
              onSubmit={(e) => {
                e.preventDefault();
                setSelectedDoc(null);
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
                  setSelectedDoc(null);
                }}
                placeholder={t(
                  'Nom du praticien, ville ou code postal...',
                  'Practitioner name, city, or postcode...'
                )}
                aria-label={t(
                  'Rechercher un ophtalmologiste adaptateur par nom, ville ou code postal',
                  'Search for a contact lens fitting ophthalmologist by name, city, or postcode'
                )}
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
                <span>
                  {geoStatus === 'locating'
                    ? t('Localisation…', 'Locating…')
                    : t('Autour de moi', 'Near me')}
                </span>
              </button>
            </form>

            {geoStatus === 'error' && (
              <p className="opt-geo-msg">
                {t(
                  'Géolocalisation indisponible — saisissez votre ville ou code postal.',
                  'Geolocation unavailable — please enter your city or postcode.'
                )}
              </p>
            )}

            {/* Official SFOALC Lens-Type Specialty Filters */}
            <div
              className="opt-city-chips"
              role="group"
              aria-label={t('Filtrer par type de lentille', 'Filter by lens specialty')}
            >
              <button
                type="button"
                className={`opt-city-chip ${!selectedLens && !query && !userCoords ? 'is-active' : ''}`}
                onClick={handleReset}
              >
                {t('Toutes les lentilles', 'All lens types')}
              </button>
              {LENS_SPECIALTIES.map((lens) => {
                const isActive = selectedLens === lens;
                return (
                  <button
                    key={lens}
                    type="button"
                    className={`opt-city-chip ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      setSelectedLens(isActive ? null : lens);
                      setSelectedDoc(null);
                    }}
                  >
                    {formatLensLabel(lens)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* ── ACT 2: FRANCE MAP CENTERPIECE + PRACTITIONER DIRECTORY ─────────── */}
      <section
        className="section-ivory opt-map-section"
        data-header-theme="light"
        aria-label={t(
          'Carte interactive des ophtalmologistes adaptateurs de lentilles de contact',
          'Interactive map of contact lens fitting ophthalmologists'
        )}
      >
        <div
          className="opt-mobile-switch"
          role="tablist"
          aria-label={t('Affichage mobile', 'Mobile view')}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === 'map'}
            className={`opt-mobile-tab ${mobileView === 'map' ? 'is-active' : ''}`}
            onClick={() => {
              setMobileView('map');
              window.setTimeout(() => mapRef.current?.invalidateSize(), 80);
            }}
          >
            {t('Carte', 'Map')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === 'list'}
            className={`opt-mobile-tab ${mobileView === 'list' ? 'is-active' : ''}`}
            onClick={() => setMobileView('list')}
          >
            {t('Liste', 'List')} ({loading ? '…' : filtered.length})
          </button>
        </div>

        <div className={`opt-workspace opt-workspace--mobile-${mobileView}`}>
          {/* Primary Centerpiece: Interactive Map of France */}
          <div className="opt-france-stage">
            <div ref={mapContainerRef} className="opt-leaflet-canvas" />

            <div className="opt-map-pill" aria-live="polite">
              <span className="opt-map-dot opt-map-dot--gold" aria-hidden="true" />
              {loading
                ? t('Chargement de l’annuaire…', 'Loading directory…')
                : isEn
                  ? `${activeScopeLabel} · ${filtered.length} practitioner${filtered.length !== 1 ? 's' : ''}`
                  : `${activeScopeLabel} · ${filtered.length} praticien${filtered.length > 1 ? 's' : ''}`}
            </div>

            {selectedDoc && (
              <div className="opt-float-card">
                <button
                  type="button"
                  className="opt-float-close"
                  onClick={() => setSelectedDoc(null)}
                  aria-label={t('Fermer la fiche', 'Close details')}
                >
                  ✕
                </button>
                <span className="opt-selected-kicker">
                  {t(
                    'Ophtalmologiste adaptateur · SFOALC',
                    'Contact Lens Fitting Ophthalmologist · SFOALC'
                  )}
                </span>
                <h2 className="opt-selected-name">{selectedDoc.name}</h2>
                <p className="opt-selected-addr">
                  {selectedDoc.address}
                  {typeof selectedDoc.distanceKm === 'number' && (
                    <> · {formatDistance(selectedDoc.distanceKm)}</>
                  )}
                </p>

                {selectedDoc.lenses.length > 0 && (
                  <div className="oph-lens-tags oph-lens-tags--dark">
                    {selectedDoc.lenses.map((l) => (
                      <span key={l} className="oph-lens-tag">
                        {formatLensLabel(l)}
                      </span>
                    ))}
                  </div>
                )}

                <div className="opt-selected-actions">
                  {selectedDoc.phone && (
                    <a
                      href={`tel:${selectedDoc.phone}`}
                      className="btn-ghost-light"
                      aria-label={t(`Appeler ${selectedDoc.name}`, `Call ${selectedDoc.name}`)}
                    >
                      {formatPhone(selectedDoc.phone)}
                    </a>
                  )}
                  {typeof selectedDoc.lat === 'number' && typeof selectedDoc.lng === 'number' && (
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${selectedDoc.lat},${selectedDoc.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-solid-light"
                    >
                      {t('Itinéraire', 'Directions')} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {selectedDoc.profileUrl && (
                    <a
                      href={selectedDoc.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost-light"
                    >
                      {t('Fiche SFOALC', 'SFOALC Profile')} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Companion Panel: Scrollable Directory */}
          <aside
            className="opt-side-panel"
            aria-label={t(
              'Liste des ophtalmologistes adaptateurs',
              'List of contact lens fitting ophthalmologists'
            )}
          >
            <div className="opt-side-header">
              <div className="opt-side-heading">
                <span className="opt-side-city">{activeScopeLabel}</span>
                <span className="opt-side-count">
                  {loading
                    ? t('Chargement…', 'Loading…')
                    : isEn
                      ? `${filtered.length} listed practitioner${filtered.length !== 1 ? 's' : ''}`
                      : `${filtered.length} praticien${filtered.length > 1 ? 's' : ''} référencé${filtered.length > 1 ? 's' : ''}`}
                </span>
              </div>
              {(query || selectedLens || userCoords) && (
                <button type="button" className="opt-side-reset" onClick={handleReset}>
                  {t('Tout voir', 'Show all')}
                </button>
              )}
            </div>

            <div className="opt-side-scroll" data-lenis-prevent>
              {!loading && filtered.length === 0 ? (
                <div className="opt-empty">
                  <p className="opt-empty-title">
                    {t('Aucun praticien trouvé.', 'No practitioners found.')}
                  </p>
                  <p className="opt-empty-copy">
                    {t(
                      'Essayez avec un autre nom, code postal ou réinitialisez le filtre lentilles.',
                      'Try another name or postcode, or reset the lens specialty filter.'
                    )}
                  </p>
                </div>
              ) : (
                filtered.map((doc) => {
                  const isSelected = selectedDoc?.id === doc.id;
                  return (
                    <article
                      key={doc.id}
                      className={`opt-row ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => handleSelectFromList(doc)}
                    >
                      <div className="opt-row-top">
                        <h3 className="opt-row-name">{doc.name}</h3>
                        {typeof doc.distanceKm === 'number' && (
                          <span className="opt-card-dist">
                            {formatDistance(doc.distanceKm)}
                          </span>
                        )}
                      </div>

                      <p className="opt-row-addr">{doc.address}</p>

                      {doc.lenses.length > 0 && (
                        <div className="oph-lens-tags">
                          {doc.lenses.map((l) => (
                            <span key={l} className="oph-lens-tag">
                              {formatLensLabel(l)}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="opt-row-links">
                        {doc.phone ? (
                          <a
                            href={`tel:${doc.phone}`}
                            className="opt-card-phone"
                            aria-label={t(`Appeler ${doc.name}`, `Call ${doc.name}`)}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {formatPhone(doc.phone)}
                          </a>
                        ) : (
                          <span className="opt-card-phone opt-card-phone--muted">
                            {t('Fiche praticien', 'Practitioner profile')}
                          </span>
                        )}
                        {doc.profileUrl && (
                          <a
                            href={doc.profileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="opt-card-dir"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {t('Fiche SFOALC', 'SFOALC Profile')} <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* ── ACT 3: SFOALC ATTRIBUTION & CROSS-NAVIGATION BAND ─────────────── */}
      <section className="section-ivory oph-source-band" data-header-theme="light">
        <div className="shell oph-source-inner">
          <div className="oph-source-copy">
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Source officielle · SFOALC', 'Official Source · SFOALC')}
            </span>
            <p className="oph-source-text">
              {isEn ? (
                <>
                  This directory lists contact lens fitting ophthalmologists who are registered
                  members of the{' '}
                  <a
                    href="https://sfo-alc.fr/annuaire-des-ophtalmologistes-adaptateurs-de-lentilles-de-contact/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    French Society of Contact Lens Fitting Ophthalmologists (SFOALC)
                  </a>
                  .
                </>
              ) : (
                <>
                  Cet annuaire recense les ophtalmologistes membres adaptateurs de lentilles de
                  contact référencés par la{' '}
                  <a
                    href="https://sfo-alc.fr/annuaire-des-ophtalmologistes-adaptateurs-de-lentilles-de-contact/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Société Française des Ophtalmologistes Adaptateurs de Lentilles de Contact
                    (SFOALC)
                  </a>
                  .
                </>
              )}
            </p>
          </div>

          <div className="oph-source-actions">
            <button
              type="button"
              className="btn-lux btn-lux-dark"
              onClick={() => onNavigateTo('/lentilles-de-contact')}
            >
              {t('Nos lentilles de contact', 'Our contact lenses')} <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-dark"
              onClick={() => onNavigateTo('/opticiens-partenaires')}
            >
              {t('Opticiens partenaires', 'Partner opticians')} <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
