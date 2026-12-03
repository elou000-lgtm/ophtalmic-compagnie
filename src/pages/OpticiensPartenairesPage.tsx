import { useEffect, useMemo, useState } from 'react';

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

const QUICK_CITIES = [
  'Paris',
  'Lyon',
  'Marseille',
  'Bordeaux',
  'Lille',
  'Toulouse',
  'Nantes',
  'Nice',
  'Strasbourg',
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

function buildOsmEmbedUrl(lat: number, lng: number): string {
  const deltaLat = 0.012;
  const deltaLng = 0.018;
  const bbox = `${(lng - deltaLng).toFixed(5)},${(lat - deltaLat).toFixed(5)},${(lng + deltaLng).toFixed(5)},${(lat + deltaLat).toFixed(5)}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat.toFixed(6)},${lng.toFixed(6)}`;
}

export function OpticiensPartenairesPage({ onNavigateTo }: OpticiensPartenairesPageProps) {
  const [opticians, setOpticians] = useState<PartnerOptician[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<'idle' | 'locating' | 'error'>('idle');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(30);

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

  const filtered = useMemo<ScoredOptician[]>(() => {
    const q = normalizeText(query);
    let list: ScoredOptician[] = opticians.map((o) =>
      userCoords
        ? { ...o, distanceKm: haversineKm(userCoords.lat, userCoords.lng, o.lat, o.lng) }
        : o
    );

    if (q) {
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
  }, [opticians, query, userCoords]);

  const activeOptician = useMemo<ScoredOptician | null>(() => {
    if (!filtered.length) return null;
    if (selectedId) {
      const found = filtered.find((o) => o.id === selectedId);
      if (found) return found;
    }
    return filtered[0];
  }, [filtered, selectedId]);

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
        setSelectedId(null);
        setVisibleCount(30);
        setGeoStatus('idle');
      },
      () => {
        setGeoStatus('error');
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const handleCityChip = (city: string) => {
    setQuery(city);
    setSelectedId(null);
    setVisibleCount(30);
  };

  const mapSrc = activeOptician
    ? buildOsmEmbedUrl(activeOptician.lat, activeOptician.lng)
    : buildOsmEmbedUrl(48.8566, 2.3522);

  return (
    <div className="opt-page">
      {/* ── ACT 1: OBSIDIAN OPTICAL SEARCH HERO ───────────────────────────── */}
      <header className="section-dark opt-hero" data-header-theme="dark">
        <div className="opt-hero-scrim" aria-hidden="true" />

        <div className="shell opt-hero-inner">
          <p className="lens-hero-kicker">La Compagnie · Réseau France</p>
          <h1 className="display-hero opt-hero-title">
            OPTICIENS
            <br />
            PARTENAIRES.
          </h1>
          <p className="opt-hero-lead">
            Trouvez facilement un opticien partenaire Ophtalmic près de chez vous parmi nos{' '}
            {opticians.length > 0 ? opticians.length : 934} points de vente en France.
          </p>

          <form
            className="opt-search-bar"
            onSubmit={(e) => {
              e.preventDefault();
              setSelectedId(null);
            }}
          >
            <input
              type="search"
              className="opt-search-input"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedId(null);
                setVisibleCount(30);
              }}
              placeholder="Saisissez votre ville, code postal ou le nom d’un opticien..."
              aria-label="Rechercher un opticien partenaire par ville ou code postal"
            />
            <button
              type="button"
              className="opt-geo-btn"
              onClick={handleGeolocate}
              disabled={geoStatus === 'locating'}
            >
              {geoStatus === 'locating' ? 'Localisation…' : 'Autour de moi'}
            </button>
          </form>

          {geoStatus === 'error' && (
            <p className="opt-geo-msg">
              Impossible d’accéder à votre position. Saisissez votre ville ou votre code postal
              ci-dessus.
            </p>
          )}

          <div className="opt-city-chips" aria-label="Villes principales">
            {QUICK_CITIES.map((city) => {
              const isActive = normalizeText(query) === normalizeText(city);
              return (
                <button
                  key={city}
                  type="button"
                  className={`opt-city-chip ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleCityChip(city)}
                >
                  {city}
                </button>
              );
            })}
            {(query || userCoords) && (
              <button
                type="button"
                className="opt-city-chip opt-city-chip--reset"
                onClick={() => {
                  setQuery('');
                  setUserCoords(null);
                  setSelectedId(null);
                  setVisibleCount(30);
                }}
              >
                Tout afficher ✕
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ── ACT 2: INTERACTIVE DIRECTORY + LIVE MAP (IVORY) ───────────────── */}
      <section
        className="section-ivory opt-locator-section"
        data-header-theme="light"
        aria-label="Annuaire et carte des opticiens partenaires"
      >
        <div className="shell">
          <div className="opt-results-bar">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {loading
                ? 'Chargement de l’annuaire…'
                : `${filtered.length} opticien${filtered.length > 1 ? 's' : ''} partenaire${filtered.length > 1 ? 's' : ''}${userCoords && !query ? ' · triés par proximité' : ''}`}
            </p>
          </div>

          <div className="opt-locator-grid">
            {/* Left: Scrollable Directory List */}
            <div className="opt-list-col">
              {!loading && filtered.length === 0 ? (
                <div className="opt-empty">
                  <p className="opt-empty-title">Aucun opticien trouvé pour « {query} ».</p>
                  <p className="opt-empty-copy">
                    Essayez avec un code postal (ex. 75008, 69002), un numéro de département ou une
                    ville voisine.
                  </p>
                </div>
              ) : (
                <>
                  <div className="opt-list">
                    {filtered.slice(0, visibleCount).map((opt) => {
                      const isSelected = activeOptician?.id === opt.id;
                      return (
                        <article
                          key={opt.id}
                          className={`opt-card ${isSelected ? 'is-selected' : ''}`}
                          onClick={() => setSelectedId(opt.id)}
                        >
                          <div className="opt-card-top">
                            <h2 className="opt-card-name">{opt.name}</h2>
                            {typeof opt.distanceKm === 'number' && (
                              <span className="opt-card-dist">
                                {opt.distanceKm < 10
                                  ? `${opt.distanceKm.toFixed(1).replace('.', ',')} km`
                                  : `${Math.round(opt.distanceKm)} km`}
                              </span>
                            )}
                          </div>

                          <p className="opt-card-addr">
                            {opt.address}
                            <br />
                            <strong>
                              {opt.zip} {opt.city}
                            </strong>
                          </p>

                          <div className="opt-card-actions">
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
                              Itinéraire <span aria-hidden="true">↗</span>
                            </a>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {filtered.length > visibleCount && (
                    <button
                      type="button"
                      className="opt-more-btn"
                      onClick={() => setVisibleCount((c) => c + 30)}
                    >
                      Afficher plus d’opticiens ({filtered.length - visibleCount} restants)
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Right: Sticky Interactive Map + Selected Card */}
            <div className="opt-map-col">
              <div className="opt-map-sticky">
                <div className="opt-map-frame">
                  <iframe
                    key={mapSrc}
                    src={mapSrc}
                    title={
                      activeOptician
                        ? `Localisation de ${activeOptician.name}`
                        : 'Carte des opticiens partenaires Ophtalmic'
                    }
                    loading="lazy"
                  />
                </div>

                {activeOptician && (
                  <div className="opt-selected-banner">
                    <div className="opt-selected-info">
                      <span className="opt-selected-kicker">Opticien sélectionné</span>
                      <h3 className="opt-selected-name">{activeOptician.name}</h3>
                      <p className="opt-selected-addr">
                        {activeOptician.address} · {activeOptician.zip} {activeOptician.city}
                      </p>
                    </div>
                    <div className="opt-selected-actions">
                      {activeOptician.phone && (
                        <a href={`tel:${activeOptician.phone}`} className="btn-ghost-light">
                          {formatPhone(activeOptician.phone)}
                        </a>
                      )}
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${activeOptician.lat},${activeOptician.lng}`}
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
            </div>
          </div>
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
