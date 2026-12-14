import { useEffect, useRef } from 'react';
import { useLocale } from '../i18n/LocaleContext';

interface RexonEyePageProps {
  onNavigateTo: (href: string) => void;
}

const OIS_URL = 'https://www.ophtalmic-ois.com/';
const SCIENTIFIC_DOC_URL = 'https://rexoneye.com/download-request/';

function RexonWordmark({ inline = false }: { inline?: boolean }) {
  return (
    <span className={inline ? 'rexon-wordmark rexon-wordmark--inline' : 'rexon-wordmark'}>
      Rexon&#8209;Eye<sup>®</sup>
    </span>
  );
}

function WhyIcon({ kind }: { kind: string }) {
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.25,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (kind) {
    case 'tfos':
      return (
        <svg {...props}>
          <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4z" />
          <path d="M9 9h6M9 13h6" />
        </svg>
      );
    case 'eye':
      return (
        <svg {...props}>
          <path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z" />
          <circle cx="12" cy="12" r="2.8" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...props}>
          <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
          <path d="M9.5 12l1.8 1.8L15 10" />
        </svg>
      );
    case 'regen':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <circle cx="12" cy="12" r="8.5" strokeDasharray="3 3" />
          <path d="M12 3.5V1.8M12 22.2v-1.7M3.5 12H1.8M22.2 12h-1.7" />
        </svg>
      );
    case 'calm':
      return (
        <svg {...props}>
          <path d="M12 3.5c-3.5 4.2-6 7.4-6 10.5a6 6 0 0 0 12 0c0-3.1-2.5-6.3-6-10.5z" />
          <path d="M9.5 14.5a2.8 2.8 0 0 0 2.5 2.5" />
        </svg>
      );
    case 'duration':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0 2 2 2 0" />
          <circle cx="12" cy="12" r="9" strokeOpacity="0.3" />
        </svg>
      );
  }
}

export function RexonEyePage({ onNavigateTo }: RexonEyePageProps) {
  const { t } = useLocale();
  const heroStageRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const beatVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const protocolVideoRef = useRef<HTMLVideoElement>(null);

  const heroBeats = [
    {
      num: '01',
      kicker: t('Technologie QMR® brevetée · 4–64 MHz', 'Patented QMR® Technology · 4–64 MHz'),
      title: t('Résonance Moléculaire ', 'Quantum Molecular '),
      titleEm: t('Quantique.', 'Resonance.'),
      desc: t(
        'Un signal électrique haute fréquence non thermique qui module l’inflammation chronique en respectant l’intégrité tissulaire.',
        'A non-thermal high-frequency electrical signal that modulates chronic inflammation while preserving tissue integrity.'
      ),
      video: '/videos/rexon-resonance.mp4',
      poster: '/images/rexon/rexon-resonance-poster.jpg',
      side: 'left' as const,
    },
    {
      num: '02',
      kicker: t('Protocole mains libres · 4 × 20 min', 'Hands-Free Protocol · 4 × 20 min'),
      title: t('Non invasif. Indolore. ', 'Non-invasive. Painless. '),
      titleEm: t('Apaisant.', 'Soothing.'),
      desc: t(
        '4 séances de 20 minutes espacées d’une semaine : le patient se détend confortablement sans présence continue de l’opérateur.',
        '4 sessions of 20 minutes spaced one week apart: patients relax comfortably without continuous operator presence.'
      ),
      video: '/videos/rexon-noninvasif.mp4',
      poster: '/images/rexon/rexon-noninvasif-poster.jpg',
      side: 'right' as const,
    },
    {
      num: '03',
      kicker: t('TFOS DEWS III · Classe IIa MDR', 'TFOS DEWS III · Class IIa MDR'),
      title: t('Régénération cellulaire ', 'Lasting cellular '),
      titleEm: t('durable.', 'regeneration.'),
      desc: t(
        'Active les cellules souches mésenchymateuses (CSM) pour restaurer durablement le film lacrymal et la surface oculaire.',
        'Activates mesenchymal stem cells (MSCs) to sustainably restore the tear film and ocular surface.'
      ),
      video: '/videos/rexon-regeneration.mp4',
      poster: '/images/rexon/rexon-regeneration-poster.jpg',
      side: 'left' as const,
    },
  ];

  // Play each hero card video + protocol video only while visible in the viewport
  useEffect(() => {
    const videos = [
      ...beatVideoRefs.current,
      protocolVideoRef.current,
    ].filter((v): v is HTMLVideoElement => v !== null);
    if (videos.length === 0) return;

    const started = new WeakSet<HTMLVideoElement>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            if (!started.has(vid)) {
              vid.currentTime = 0;
              started.add(vid);
            }
            void vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      { threshold: 0.25 }
    );

    videos.forEach((v) => io.observe(v));
    return () => {
      io.disconnect();
      videos.forEach((v) => v.pause());
    };
  }, []);

  // Silky GPU zoom-out on the fixed looping hero video across the scrolling hero stage
  useEffect(() => {
    const stage = heroStageRef.current;
    const heroVideo = heroVideoRef.current;
    if (!stage || !heroVideo) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = stage.getBoundingClientRect();
      const totalScroll = Math.max(stage.offsetHeight - window.innerHeight * 0.4, 1);
      const p = Math.max(0, Math.min(1, -rect.top / totalScroll));
      const isMobile = window.innerWidth <= 768;
      const startScale = isMobile ? 1.06 : 1.12;
      const scale = startScale - p * (startScale - 1);
      const opacity = 1 - p * 0.18;
      heroVideo.style.transform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
      heroVideo.style.opacity = opacity.toFixed(3);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hasStarted = false;
    const io = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          if (!hasStarted) {
            video.currentTime = 0;
            hasStarted = true;
          }
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    io.observe(video);
    return () => {
      io.disconnect();
      video.pause();
    };
  }, []);

  const whyChoose = [
    {
      icon: 'tfos',
      title: t('Inclus dans le rapport TFOS DEWS III', 'Included in the TFOS DEWS III Report'),
      desc: t(
        'Référencé dans le rapport international de prise en charge et de traitement de la sécheresse oculaire.',
        'Referenced in the international Management & Therapy Report for Dry Eye Disease.'
      ),
    },
    {
      icon: 'eye',
      title: t('Adapté à tous les types de sécheresse oculaire', 'Suitable for all types of Dry Eye'),
      desc: t(
        'Efficace sur les formes évaporatives, hyposécrétives et mixtes de sécheresse oculaire.',
        'Effective across evaporative, aqueous-deficient, and mixed Dry Eye Disease.'
      ),
    },
    {
      icon: 'shield',
      title: t('Traitement non invasif & indolore', 'Non-invasive & painless treatment'),
      desc: t(
        'Prise en charge douce et sans contact invasif, offrant un confort remarquable en cabinet.',
        'Gentle in-office care designed for high patient comfort with zero invasive contact.'
      ),
    },
    {
      icon: 'regen',
      title: t('Stimule la régénération tissulaire', 'Stimulates tissue regeneration'),
      desc: t(
        'Réactive les mécanismes biologiques naturels de réparation de la surface oculaire.',
        'Reactivates the eye’s natural biological repair mechanisms across the ocular surface.'
      ),
    },
    {
      icon: 'calm',
      title: t('Effet anti-inflammatoire ciblé', 'Anti-inflammatory effect'),
      desc: t(
        'Réduit l’inflammation chronique en modulant l’activité des macrophages vers un profil apaisant.',
        'Reduces chronic inflammation by shifting macrophage activity toward an anti-inflammatory response.'
      ),
    },
    {
      icon: 'duration',
      title: t('Rémission prolongée des symptômes', 'Long-lasting symptoms remission'),
      desc: t(
        'Amélioration durable du confort oculaire et des paramètres objectifs du film lacrymal.',
        'Sustained improvement in both patient-reported symptoms and objective tear film parameters.'
      ),
    },
    {
      icon: 'qmr',
      title: t('Technologie QMR® brevetée', 'Patented QMR® Technology'),
      desc: t(
        'Résonance Moléculaire Quantique (4–64 MHz) non thermique développée par Telea Medical.',
        'Non-thermal Quantum Molecular Resonance (4–64 MHz) developed by Telea Medical.'
      ),
    },
  ];

  const idealPatients = [
    {
      num: '01',
      title: t('Tous les types de sécheresse oculaire', 'All types of Dry Eye Disease'),
      desc: t(
        'Formes mixtes, hyposécrétives et évaporatives — une solution transversale pour l’ensemble des profils patients.',
        'Mixed, aqueous-deficient (hyposecretive), and evaporative — a versatile solution across patient profiles.'
      ),
    },
    {
      num: '02',
      title: t('Douleur cornéenne neuropathique & régénération nerveuse', 'Neuropathic Corneal Pain & Nerve Regeneration'),
      desc: t(
        'Soutient les mécanismes neuro-régénératifs et contribue à l’apaisement des douleurs cornéennes neuropathiques.',
        'Supports neuro-regenerative pathways and helps alleviate neuropathic corneal pain.'
      ),
    },
    {
      num: '03',
      title: t('Optimisation pré- et post-opératoire', 'Pre- & postoperative ocular surface optimization'),
      desc: t(
        'Prépare et restaure la qualité de la surface oculaire avant et après chirurgie réfractive ou de la cataracte.',
        'Prepares and restores ocular surface quality before and after refractive or cataract surgery.'
      ),
    },
    {
      num: '04',
      title: t('Compatible avec tous les phototypes', 'Compatible with all skin phototypes'),
      desc: t(
        'Technologie électrique non thermique indépendante de la pigmentation cutanée, sans restriction de phototype.',
        'Non-thermal electrical resonance independent of skin pigmentation, safe across all phototypes.'
      ),
    },
  ];

  const bioStages = [
    {
      num: '01',
      kicker: t('Modulation immunitaire', 'Immune Modulation'),
      title: t('Libération de cytokines anti-inflammatoires', 'Anti-inflammatory cytokine release'),
      desc: t(
        'Le signal QMR® réoriente l’activité des macrophages vers un phénotype anti-inflammatoire, brisant le cercle vicieux de l’inflammation chronique.',
        'The QMR® signal shifts macrophage activity toward an anti-inflammatory phenotype, breaking the cycle of chronic inflammation.'
      ),
    },
    {
      num: '02',
      kicker: t('Régénération cellulaire', 'Cellular Regeneration'),
      title: t('Activation des cellules souches mésenchymateuses (CSM)', 'Activation of mesenchymal stem cells (MSCs)'),
      desc: t(
        'La stimulation par résonance active les cellules souches mésenchymateuses pour soutenir la régénération des tissus altérés et des glandes de Meibomius.',
        'Resonance stimulation activates mesenchymal stem cells (MSCs) to regenerate damaged ocular tissues and support gland function.'
      ),
    },
    {
      num: '03',
      kicker: t('Équilibre durable', 'Lasting Balance'),
      title: t('Restauration du film lacrymal et de la surface oculaire', 'Restoration of the tear film and ocular surface'),
      desc: t(
        'L’épithélium retrouve son intégrité et le film lacrymal se stabilise durablement, procurant un soulagement prolongé des symptômes.',
        'Epithelial integrity is restored and the tear film stabilizes over time, delivering long-lasting symptom relief.'
      ),
    },
  ];

  const techSpecs = [
    {
      label: t('Plage de fréquences QMR® brevetée', 'Patented QMR® frequency range'),
      value: '4–64 MHz',
      sub: t('Résonance Moléculaire Quantique non thermique', 'Non-thermal Quantum Molecular Resonance'),
    },
    {
      label: t('Alimentation électrique', 'Power supply'),
      value: '100–230 V | 50/60 Hz',
      sub: t('Compatible avec les installations cliniques standards', 'Standard clinical electrical compatibility'),
    },
    {
      label: t('Puissance de sortie maximale', 'Maximum output'),
      value: '20 W | 200 Ω',
      sub: t('Double canal synchronisé', 'Dual channel output'),
    },
    {
      label: t('Classification médicale', 'Medical device classification'),
      value: t('Classe IIa', 'Class IIa'),
      sub: t('Règlement Européen MDR (UE)', 'European MDR (EU) Regulation'),
    },
    {
      label: t('Poids du dispositif', 'Weight'),
      value: '9 kg',
      sub: t('Portable et facile à déplacer entre salles d’examen', 'Portable and easy to transport'),
    },
    {
      label: t('Dimensions', 'Dimensions'),
      value: '41 × 17 × 40 cm',
      sub: t('Format compact pour cabinet ophtalmologique', 'Compact footprint for clinical practices'),
    },
  ];

  return (
    <div className="rexon-page">
      {/* ── 0. FIXED LOOPING HERO VIDEO + SCROLLING EDITORIAL FEATURE BEATS ── */}
      <div ref={heroStageRef} className="rexon-banner-stage section-dark" data-header-theme="dark">
        <header className="rexon-banner-hero" aria-hidden="true">
          <video
            ref={heroVideoRef}
            src="/videos/rexon-hero-loop.mp4"
            poster="/images/rexon/rexon-hero-bust.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="rexon-banner-hero-img"
            aria-label={t(
              'Dispositif Rexon-Eye® — Technologie QMR® de Résonance Moléculaire Quantique',
              'Rexon-Eye® device — Quantum Molecular Resonance QMR® Technology'
            )}
          />
          <div className="rexon-banner-hero-scrim" />
        </header>

        <div className="rexon-banner-beats">
          {/* Initial opening cue at bottom of first screen so the bust & mask shine cleanly */}
          <div className="rexon-banner-opening shell">
            <div className="rexon-banner-opening-bar">
              <p className="rexon-banner-opening-brand">
                <RexonWordmark />
                <span>
                  {t(
                    'Traitement régénératif de la sécheresse oculaire',
                    'Regenerative treatment for dry eye disease'
                  )}
                </span>
              </p>
            </div>
          </div>

          {/* 3 Editorial Feature Beats with synchronized cinema videos gliding over the fixed hero */}
          {heroBeats.map((beat, idx) => (
            <div key={beat.num} className={`rexon-banner-beat shell is-${beat.side}`}>
              <article className="rexon-banner-beat-card">
                <div className="rexon-beat-media">
                  <video
                    ref={(el) => {
                      beatVideoRefs.current[idx] = el;
                    }}
                    src={beat.video}
                    poster={beat.poster}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={`${beat.title}${beat.titleEm}`}
                  />
                </div>
                <div className="rexon-beat-body">
                  <span className="rexon-banner-beat-kicker">{beat.kicker}</span>
                  <h2 className="cartier-serif-editorial rexon-banner-beat-title">
                    {beat.title}
                    <em>{beat.titleEm}</em>
                  </h2>
                  <p className="rexon-banner-beat-desc">{beat.desc}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* ── 1. DARK ARCHITECTURAL PRESENTATION & VIDEO ── */}
      <section className="rexon-hero section-dark" data-header-theme="dark">
        <div className="rexon-hero-glow" aria-hidden="true" />
        <div className="shell rexon-hero-inner">
          <div className="rexon-hero-grid">
            <div className="rexon-hero-copy">
              <div className="eyebrow eyebrow--dark">
                <span className="eyebrow-rule" />
                {t('Technologie QMR® brevetée · Telea Medical', 'Patented QMR® Technology · Telea Medical')}
              </div>

              <h1 className="cartier-serif-hero rexon-hero-title">
                <RexonWordmark />
                <span className="rexon-hero-subtitle">
                  {t('Traitement ', 'Regenerative ')}
                  <em>{t('régénératif', 'treatment')}</em>
                  {t(' de la sécheresse oculaire.', ' for dry eye disease.')}
                </span>
              </h1>

              <p className="rexon-hero-lead">
                {t(
                  'Un traitement non invasif et indolore propulsé par la Résonance Moléculaire Quantique (QMR®) brevetée. ',
                  'A non-invasive, painless regenerative treatment powered by patented Quantum Molecular Resonance (QMR®). '
                )}
                <RexonWordmark inline />
                {t(
                  ' réduit l’inflammation chronique et stimule la régénération naturelle de la surface oculaire pour un soulagement durable.',
                  ' reduces chronic inflammation and supports natural regeneration of the ocular surface for long-lasting symptom relief.'
                )}
              </p>

              <div className="rexon-hero-actions">
                <button
                  type="button"
                  className="cta-luxury"
                  onClick={() => onNavigateTo('/contact')}
                >
                  <span>{t('Demander une démonstration', 'Request a Demonstration')}</span>
                  <span className="cta-arrow" aria-hidden="true">→</span>
                </button>
                <a
                  href={OIS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lux btn-lux-ghost-light"
                >
                  {t('Site ophtalmic-ois.com ↗', 'Visit ophtalmic-ois.com ↗')}
                </a>
              </div>
            </div>

            <div className="rexon-hero-media">
              <div className="rexon-video-frame">
                <video
                  ref={videoRef}
                  src="/videos/rexon-eye.mp4?v=3"
                  poster="/images/ois/rexon-eye-poster.webp"
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={t(
                    'Présentation vidéo du dispositif Rexon-Eye®',
                    'Video presentation of the Rexon-Eye® device'
                  )}
                />
              </div>

              <div className="ois-rexon-cert-bar">
                <img
                  src="/images/ois/rexon-official-badge.png"
                  alt={t(
                    'Distribution officielle France · Technologie QMR brevetée',
                    'Official Distributor in France · Patented QMR Technology'
                  )}
                  className="ois-rexon-cert-seal"
                  loading="eager"
                  decoding="async"
                />
                <div className="ois-rexon-cert-copy">
                  <strong>
                    {t(
                      'Distribution officielle France · Ophtalmic Intelligence System',
                      'Official Distributor in France · Ophtalmic Intelligence System'
                    )}
                  </strong>
                  <span>
                    {t(
                      'Technologie QMR® brevetée · Accompagnement, formation et service après-vente par OIS.',
                      'Patented QMR® technology · Clinical onboarding, training, and dedicated support by OIS.'
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. KEY SPECS RIBBON ── */}
      <section className="section-ivory rexon-ribbon" data-header-theme="light">
        <div className="shell rexon-ribbon-grid">
          <div className="rexon-ribbon-item">
            <span className="rexon-ribbon-kicker">{t('01 · Technologie QMR®', '01 · QMR® Technology')}</span>
            <strong>4–64 MHz · {t('Non thermique', 'Non-thermal')}</strong>
            <p>{t('Signal électrique haute fréquence, basse intensité, respectueux de l’intégrité tissulaire.', 'Low-intensity, high-frequency signal that preserves biological tissue integrity.')}</p>
          </div>
          <div className="rexon-ribbon-item">
            <span className="rexon-ribbon-kicker">{t('02 · Référence internationale', '02 · Clinical Recognition')}</span>
            <strong>TFOS DEWS III</strong>
            <p>{t('Inclus dans le rapport international de référence sur la prise en charge et le traitement de la sécheresse oculaire.', 'Included in the international Management & Therapy Report for Dry Eye Disease.')}</p>
          </div>
          <div className="rexon-ribbon-item">
            <span className="rexon-ribbon-kicker">{t('03 · Protocole mains libres', '03 · Hands-Free Protocol')}</span>
            <strong>{t('4 séances · 20 min', '4 sessions · 20 min')}</strong>
            <p>{t('Un cycle confortable espacé d’une semaine, sans présence continue de l’opérateur médical.', 'A comfortable weekly cycle requiring no continuous presence of the medical operator.')}</p>
          </div>
        </div>
      </section>

      {/* ── 3. POWERED BY QMR® & WHY CHOOSE REXON-EYE® ── */}
      <section className="section-light rexon-why-section" data-header-theme="light">
        <div className="shell rexon-why-grid">
          <div className="rexon-why-left">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Propulsé par la technologie QMR®', 'Powered by QMR® Technology')}
            </div>

            <h2 className="cartier-serif-editorial rexon-section-title">
              {t('Pourquoi choisir', 'Why choose')}
              <br />
              <RexonWordmark /> ?
            </h2>

            <p className="rexon-body-lead">
              {t(
                'Conçu pour répondre aux défis cliniques de la sécheresse oculaire chronique, ',
                'Engineered to address the biological root causes of chronic Dry Eye Disease, '
              )}
              <RexonWordmark inline />
              {t(
                ' agit à la source biologique du dysfonctionnement plutôt que sur un simple soulagement transitoire.',
                ' goes beyond transient symptom relief to support durable tissue recovery.'
              )}
            </p>

            <p className="rexon-body-text">
              {t(
                'Inclus dans le rapport international TFOS DEWS III sur la prise en charge et le traitement de la sécheresse oculaire, le dispositif convient à l’ensemble des types de sécheresse oculaire et s’intègre également dans l’optimisation pré- et post-opératoire de la surface oculaire ainsi que dans d’autres applications régénératives.',
                'Included in the TFOS DEWS III Management & Therapy Report, the device is suitable for all types of Dry Eye Disease and supports pre- and postoperative ocular surface optimization as well as additional regenerative applications.'
              )}
            </p>

            <figure className="rexon-treatment-figure">
              <div className="rexon-treatment-frame">
                <img
                  src="/images/rexon/rexon-treatment.jpg"
                  alt={t(
                    'Patient recevant une séance de traitement Rexon-Eye® au cabinet ophtalmologique',
                    'Patient comfortably receiving a Rexon-Eye® treatment session in clinic'
                  )}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <span>{t('Expérience patient', 'Patient Experience')}</span>
                <strong>
                  {t(
                    'Une fois la séance lancée, le patient se détend confortablement avec le masque ',
                    'Once started, the patient relaxes comfortably wearing the dedicated '
                  )}
                  <RexonWordmark />
                  {t('.', ' mask.')}
                </strong>
              </figcaption>
            </figure>
          </div>

          <div className="rexon-why-right">
            <div className="rexon-why-list-head">
              <span>{t('07 bénéfices cliniques majeurs', '07 Key Clinical Pillars')}</span>
            </div>

            <div className="rexon-why-cards">
              {whyChoose.map((item) => (
                <article key={item.title} className="rexon-why-card">
                  <span className="rexon-why-icon">
                    <WhyIcon kind={item.icon} />
                  </span>
                  <div className="rexon-why-card-copy">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. IDEAL PATIENTS + HOW IT WORKS + HANDS-FREE PROTOCOL ── */}
      <section className="section-dark rexon-protocol-section" data-header-theme="dark">
        <div className="shell">
          <div className="rexon-patients-head">
            <div className="eyebrow eyebrow--dark">
              <span className="eyebrow-rule" />
              {t('Indications cliniques · Patients idéaux', 'Clinical Indications · Ideal Patients')}
            </div>
            <h2 className="cartier-serif-editorial rexon-dark-title">
              {t('Une réponse transversale pour ', 'A versatile solution for ')}
              <em>{t('chaque profil patient.', 'every clinical profile.')}</em>
            </h2>
          </div>

          <div className="rexon-patients-grid">
            {idealPatients.map((item) => (
              <article key={item.num} className="rexon-patient-card">
                <span className="rexon-patient-num">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>

          <div className="rexon-how-divider" />

          <div className="rexon-how-grid">
            <div className="rexon-how-copy">
              <div className="eyebrow eyebrow--dark">
                <span className="eyebrow-rule" />
                {t('Principe de fonctionnement · Traitement mains libres', 'How It Works · Hands-Free Treatment')}
              </div>

              <h2 className="cartier-serif-editorial rexon-dark-title">
                {t('Comment fonctionne', 'How does')}
                <br />
                <RexonWordmark /> ?
              </h2>

              <p className="rexon-dark-text">
                <RexonWordmark inline />
                {t(
                  ' délivre un signal électrique de faible intensité et de haute fréquence (4–64 MHz) à travers un masque de traitement spécifiquement conçu pour la zone péri-oculaire.',
                  ' delivers a low-intensity, high-frequency electrical signal (4–64 MHz) through a specially designed ocular treatment mask.'
                )}
              </p>

              <p className="rexon-dark-text">
                {t(
                  'Ce signal interagit avec les tissus biologiques sans générer de chaleur (action non thermique), activant les mécanismes naturels de régénération tout en préservant parfaitement l’intégrité tissulaire.',
                  'This signal interacts with biological tissues without generating heat (non-thermal), supporting the eye’s natural regenerative mechanisms while maintaining tissue integrity.'
                )}
              </p>

              <div className="rexon-handsfree-note">
                <strong>{t('Protocole mains libres', 'Hands-Free Workflow')}</strong>
                <p>
                  {t(
                    'Une fois la séance démarrée, le patient se détend sereinement sans nécessiter la présence continue de l’opérateur médical — optimisant le flux clinique du cabinet.',
                    'Once started, the patient relaxes comfortably without requiring the continuous presence of the medical operator — optimizing clinical workflow.'
                  )}
                </p>
              </div>
            </div>

            <div className="rexon-protocol-panel">
              <div className="rexon-protocol-visual-plate">
                <video
                  ref={protocolVideoRef}
                  src="/videos/rexon-protocol.mp4"
                  poster="/images/rexon/rexon-protocol-poster.jpg"
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={t(
                    'Protocole Rexon-Eye® : 4 séances de traitement, 20 minutes chacune, 1 semaine d’intervalle',
                    'Rexon-Eye® Protocol: 4 treatment sessions, 20 minutes each, 1 week interval'
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. BIOLOGICAL EFFECTS OF QMR® TECHNOLOGY ── */}
      <section className="section-light rexon-bio-section" data-header-theme="light">
        <div className="shell">
          <div className="rexon-bio-head">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Mécanisme biologique · Technologie QMR®', 'Biological Mechanism · QMR® Technology')}
            </div>
            <h2 className="cartier-serif-editorial rexon-section-title">
              {t('Effets biologiques de la ', 'Biological effects of ')}
              <em>{t('Résonance Moléculaire Quantique.', 'QMR® Technology.')}</em>
            </h2>
          </div>

          <div className="rexon-bio-split">
            <div className="rexon-bio-diagram">
              <img
                src="/images/rexon/rexon-regeneration.jpg"
                alt={t(
                  'Schéma des trois étapes de régénération cellulaire par technologie QMR® : modulation anti-inflammatoire, activation des cellules souches mésenchymateuses et restauration de la surface oculaire',
                  'Three-stage cellular regeneration diagram with QMR® technology: anti-inflammatory modulation, mesenchymal stem cell activation, and ocular surface restoration'
                )}
                loading="lazy"
                decoding="async"
              />
              <div className="rexon-bio-markers" aria-hidden="true">
                <span className="rexon-bio-marker">01</span>
                <span className="rexon-bio-marker">02</span>
                <span className="rexon-bio-marker">03</span>
              </div>
            </div>

            <div className="rexon-bio-stages">
              {bioStages.map((stage) => (
                <article key={stage.num} className="rexon-bio-card">
                  <div className="rexon-bio-card-top">
                    <span className="rexon-bio-num">{stage.num}</span>
                    <span className="rexon-bio-kicker">{stage.kicker}</span>
                  </div>
                  <h3>{stage.title}</h3>
                  <p>{stage.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. SCIENTIFIC EVIDENCE & TECHNICAL SPECIFICATIONS ── */}
      <section className="section-ivory rexon-specs-section" data-header-theme="light">
        <div className="shell">
          <div className="rexon-specs-layout">
            <div className="rexon-evidence-col">
              <div className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('Preuves scientifiques', 'Scientific Evidence')}
              </div>

              <h2 className="cartier-serif-editorial rexon-section-title">
                {t('Validé par la ', 'Supported by ')}
                <em>{t('recherche clinique.', 'clinical evidence.')}</em>
              </h2>

              <p className="rexon-body-text">
                <RexonWordmark inline />
                {t(
                  ' s’appuie sur un corpus croissant de publications cliniques démontrant une amélioration significative tant des symptômes rapportés par les patients que des paramètres objectifs de la surface oculaire.',
                  ' is supported by a growing body of published clinical evidence demonstrating significant improvements in both patient-reported symptoms and objective ocular surface parameters.'
                )}
              </p>

              <div className="rexon-evidence-actions">
                <a
                  href={SCIENTIFIC_DOC_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-luxury cta-luxury--solid"
                >
                  <span>
                    {t('Documentation scientifique', 'Scientific Documentation')}
                  </span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </a>
                <a
                  href={OIS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-luxury cta-luxury--dark"
                >
                  <span>{t('Catalogue OIS', 'OIS Catalogue')}</span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="rexon-specs-col">
              <div className="rexon-specs-head">
                <span>
                  {t('Spécifications techniques · ', 'Technical Specifications · ')}
                  <RexonWordmark inline />
                </span>
              </div>

              <div className="rexon-specs-grid">
                {techSpecs.map((spec) => (
                  <div key={spec.label} className="rexon-spec-cell">
                    <span className="rexon-spec-label">{spec.label}</span>
                    <strong className="rexon-spec-value">{spec.value}</strong>
                    <span className="rexon-spec-sub">{spec.sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="rexon-legal-note">
            <RexonWordmark inline />
            {t(
              ' est un dispositif médical de classe IIa marqué CE (règlement UE MDR), fabriqué par Telea Electronic Engineering S.r.l. et distribué officiellement en France par Ophtalmic Intelligence System (OIS). Dispositif réservé aux professionnels de santé. Lire attentivement la notice d’utilisation avant toute mise en service.',
              ' is a CE-marked Class IIa medical device (EU MDR), manufactured by Telea Electronic Engineering S.r.l. and officially distributed in France by Ophtalmic Intelligence System (OIS). Intended for healthcare professionals. Please read the instructions for use carefully before operation.'
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
