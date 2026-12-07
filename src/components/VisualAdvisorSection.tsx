import { useMemo, useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';

interface VisualAdvisorSectionProps {
  onNavigateTo: (selector: string) => void;
  standalone?: boolean;
}

type NeedId = 'presbytie' | 'ecrans' | 'myopie-enfant' | 'secheresse' | 'lentilles';
type ModeId = 'verres' | 'lentilles' | 'soin' | 'conseil';
type RhythmId = 'ecrans' | 'actif' | 'sensible' | 'sur-mesure';

interface Recommendation {
  badge: string;
  badgeEn: string;
  name: string;
  tagline: string;
  taglineEn: string;
  description: string;
  descriptionEn: string;
  highlights: { fr: string; en: string }[];
  href: string;
  image: string;
  companion?: {
    label: string;
    labelEn: string;
    href: string;
  };
}

function resolveRecommendation(need: NeedId, mode: ModeId, rhythm: RhythmId): Recommendation {
  if (need === 'myopie-enfant') {
    if (mode === 'lentilles') {
      return {
        badge: 'Contactologie · Freination myopique',
        badgeEn: 'Contactology · Myopia Management',
        name: 'Ophtalmic RX Universel MyoRelax',
        tagline: 'Lentilles souples mensuelles de freination myopique sur-mesure.',
        taglineEn: 'Bespoke monthly soft contact lenses for myopia management.',
        description:
          'Conçues pour accompagner la croissance visuelle des enfants et adolescents actifs, les lentilles RX Universel MyoRelax offrent une liberté totale au sport tout en contribuant à freiner l’évolution de la myopie.',
        descriptionEn:
          'Designed to support the visual growth of active children and teenagers, RX Universel MyoRelax lenses offer total freedom during sports while helping slow myopia progression.',
        highlights: [
          { fr: 'Géométrie optique dédiée à la freination myopique', en: 'Optical geometry dedicated to myopia control' },
          { fr: 'Fabrication sur-mesure adaptée à chaque cornée', en: 'Custom-made fit tailored to every cornea' },
          { fr: 'Suivi encadré par votre ophtalmologiste et opticien', en: 'Guided follow-up with your ophthalmologist & optician' },
        ],
        href: '/lentilles-de-contact/rx-universel-myorelax',
        image: '/images/verres/ophtalmic-myorelax.webp',
        companion: {
          label: 'Découvrir aussi les verres Ophtalmic MyoRelax',
          labelEn: 'Also explore Ophtalmic MyoRelax eyeglass lenses',
          href: '/verres-et-montures/ophtalmic-myorelax',
        },
      };
    }
    return {
      badge: 'Ophtalmic Vision · Origine France Garantie',
      badgeEn: 'Ophtalmic Vision · Origine France Garantie',
      name: 'Ophtalmic MyoRelax',
      tagline: 'Le verre conçu pour accompagner et freiner la myopie de l’enfant.',
      taglineEn: 'The eyeglass lens designed to support and manage childhood myopia.',
      description:
        'Façonnés dans notre laboratoire de Villepinte, les verres Ophtalmic MyoRelax allient vision nette au centre et zone de défocalisation périphérique douce pour soulager les efforts de près et accompagner la vue des plus jeunes.',
      descriptionEn:
        'Crafted in our Villepinte laboratory, Ophtalmic MyoRelax lenses combine sharp central vision with gentle peripheral defocus to ease near-vision strain and support young wearers.',
      highlights: [
        { fr: 'Technologie de freination myopique non invasive', en: 'Non-invasive myopia management technology' },
        { fr: 'Adaptation immédiate au quotidien scolaire et numérique', en: 'Effortless adaptation for school and digital life' },
        { fr: 'Fabrication française · Laboratoire de Villepinte', en: 'Crafted in France · Villepinte Laboratory' },
      ],
      href: '/verres-et-montures/ophtalmic-myorelax',
      image: '/images/verres/ophtalmic-myorelax.webp',
      companion: {
        label: 'Alternative lentilles : RX Universel MyoRelax',
        labelEn: 'Contact lens alternative: RX Universel MyoRelax',
        href: '/lentilles-de-contact/rx-universel-myorelax',
      },
    };
  }

  if (need === 'secheresse' || mode === 'soin') {
    return {
      badge: 'Ophtalmic Santé · Hydratation & Confort',
      badgeEn: 'Ophtalmic Santé · Hydration & Comfort',
      name: 'Ophtalmic Hydrofeel®',
      tagline: 'Hydratation oculaire sans conservateur et micronutrition ciblée.',
      taglineEn: 'Preservative-free ocular hydration and targeted micronutrition.',
      description:
        'Formulé pour apaiser durablement les yeux secs, fatigués ou exposés aux écrans et à la climatisation, le protocole Ophtalmic Hydrofeel® associe gouttes hydratantes sans conservateur, hygiène palpébrale et soutien nutritionnel.',
      descriptionEn:
        'Formulated to provide lasting relief for dry, tired eyes exposed to screens and air conditioning, the Ophtalmic Hydrofeel® protocol pairs preservative-free drops with eyelid care and nutritional support.',
      highlights: [
        { fr: 'Formules sans conservateur haute tolérance', en: 'High-tolerance preservative-free formulas' },
        { fr: 'Compatible avec le port de lentilles de contact', en: 'Compatible with contact lens wear' },
        { fr: 'Complémentaire d’une prise en charge RexonEye® en cabinet', en: 'Complements in-office RexonEye® care' },
      ],
      href: '/sante#hydrofeel',
      image: '/images/mega/mega-sante.webp',
      companion: {
        label: 'Découvrir le dispositif RexonEye® (QMR)',
        labelEn: 'Explore the RexonEye® (QMR) device',
        href: '/instruments#rexon-eye',
      },
    };
  }

  if (need === 'presbytie') {
    if (mode === 'lentilles') {
      return {
        badge: 'Ophtalmic Contactologie · Journalières',
        badgeEn: 'Ophtalmic Contactology · Daily Disposables',
        name: 'Ophtalmic Sweet 1 Day Progressive',
        tagline: 'La liberté des lentilles journalières à toutes distances.',
        taglineEn: 'Daily disposable freedom across near, intermediate, and far vision.',
        description:
          'Conçue pour les presbytes actifs, Sweet 1 Day Progressive offre une transition fluide entre vision de loin, écrans et lecture, avec le confort hygiénique d’une lentille neuve chaque matin.',
        descriptionEn:
          'Engineered for active presbyopes, Sweet 1 Day Progressive delivers smooth transitions between distance, screens, and reading with the fresh comfort of a new lens every morning.',
        highlights: [
          { fr: 'Vision nette de près, intermédiaire et de loin', en: 'Clear near, intermediate, and distance vision' },
          { fr: 'Zéro entretien · Une paire neuve chaque jour', en: 'Zero maintenance · A fresh pair every day' },
          { fr: 'Haute respirabilité et hydratation prolongée', en: 'High breathability and lasting hydration' },
        ],
        href: '/lentilles-de-contact/sweet-1-day-progressive',
        image: '/images/mega/mega-lentilles.webp',
        companion: {
          label: 'En lunettes : découvrir le verre progressif MIND®',
          labelEn: 'For glasses: explore MIND® progressive lenses',
          href: '/verres-et-montures/mind',
        },
      };
    }

    if (rhythm === 'sur-mesure') {
      return {
        badge: 'Ophtalmic Vision · Haute Précision 3D',
        badgeEn: 'Ophtalmic Vision · 3D High Precision',
        name: 'Ophtalmic Dynami OSM',
        tagline: 'Le verre progressif individualisé selon la dynamique de votre regard.',
        taglineEn: 'The bespoke progressive lens tailored to your gaze dynamics.',
        description:
          'Issu de la mesure dynamique 3D chez votre opticien partenaire, Ophtalmic Dynami OSM adapte chaque micron de la géométrie à votre posture naturelle et à vos mouvements oculaires.',
        descriptionEn:
          'Born from 3D dynamic measurement at your partner optician, Ophtalmic Dynami OSM tailors every micron of its geometry to your natural posture and eye movements.',
        highlights: [
          { fr: 'Personnalisation dynamique 3D de votre comportement visuel', en: '3D dynamic customisation of your visual behaviour' },
          { fr: 'Champs de vision élargis et adaptation naturelle', en: 'Expanded visual fields and natural adaptation' },
          { fr: 'Certifié Origine France Garantie · Villepinte', en: 'Origine France Garantie certified · Villepinte' },
        ],
        href: '/verres-et-montures/dynami-osm',
        image: '/images/verres/dynami-osm.webp',
        companion: {
          label: 'Découvrir aussi Ophtalmic MIND® Multi-Design®',
          labelEn: 'Also explore Ophtalmic MIND® Multi-Design®',
          href: '/verres-et-montures/mind',
        },
      };
    }

    return {
      badge: 'Ophtalmic Vision · Progressif Multi-Design®',
      badgeEn: 'Ophtalmic Vision · Multi-Design® Progressive',
      name: 'Ophtalmic MIND®',
      tagline: 'Le verre progressif pensé pour la fluidité de votre quotidien.',
      taglineEn: 'The progressive lens crafted for effortless everyday clarity.',
      description:
        'Grâce à sa conception Multi-Design®, Ophtalmic MIND® harmonise vision de près, écrans et vision lointaine avec une douceur remarquable, réduisant les effets de tangage dès les premiers instants.',
      descriptionEn:
        'With its Multi-Design® architecture, Ophtalmic MIND® harmonises near, screen, and distance vision with remarkable smoothness, minimising swim effects from the very first moment.',
      highlights: [
        { fr: 'Architecture Multi-Design® pour une adaptation intuitive', en: 'Multi-Design® architecture for intuitive adaptation' },
        { fr: 'Confort renforcé sur écrans et en lecture prolongée', en: 'Enhanced comfort on screens and extended reading' },
        { fr: 'Façonné en France au laboratoire de Villepinte', en: 'Crafted in France at the Villepinte laboratory' },
      ],
      href: '/verres-et-montures/mind',
      image: '/images/verres/mind.webp',
      companion: {
        label: 'Version lentilles : Sweet 1 Day Progressive',
        labelEn: 'Contact lens option: Sweet 1 Day Progressive',
        href: '/lentilles-de-contact/sweet-1-day-progressive',
      },
    };
  }

  if (need === 'lentilles' || mode === 'lentilles') {
    if (rhythm === 'sensible') {
      return {
        badge: 'Ophtalmic Contactologie · Haute Respirabilité',
        badgeEn: 'Ophtalmic Contactology · High Breathability',
        name: 'Ophtalmic HR Perfexion',
        tagline: 'Silicone-hydrogel mensuelle d’exception pour yeux exigeants.',
        taglineEn: 'Exceptional monthly silicone hydrogel for demanding eyes.',
        description:
          'Conçue pour un port prolongé tout en préservant l’oxygénation naturelle de la cornée, la gamme HR Perfexion conjugue haute transmissibilité à l’oxygène et confort soyeux du matin jusqu’au soir.',
        descriptionEn:
          'Engineered for extended wear while preserving natural corneal oxygenation, the HR Perfexion range blends high oxygen transmissibility with silky comfort from morning to night.',
        highlights: [
          { fr: 'Silicone-hydrogel nouvelle génération haute respirabilité', en: 'Next-generation high-breathability silicone hydrogel' },
          { fr: 'Disponible en sphérique, torique et progressive', en: 'Available in spherical, toric, and progressive' },
          { fr: 'Idéale en duo avec la solution Jazz Essentiel®', en: 'Ideal paired with Jazz Essentiel® lens care' },
        ],
        href: '/lentilles-de-contact/hr-perfexion-spheric',
        image: '/images/mega/ophtalmic-hr-monochrome.webp',
        companion: {
          label: 'Associer à la solution Jazz Essentiel®',
          labelEn: 'Pair with Jazz Essentiel® lens solution',
          href: '/solutions-dentretien#jazz-essentiel',
        },
      };
    }

    return {
      badge: 'Ophtalmic Contactologie · Journalières',
      badgeEn: 'Ophtalmic Contactology · Daily Disposables',
      name: 'Ophtalmic Sweet 1 Day',
      tagline: 'Douceur immédiate et liberté totale, chaque jour.',
      taglineEn: 'Instant softness and effortless freedom, every single day.',
      description:
        'Pensée pour un quotidien actif sans contrainte d’entretien, Sweet 1 Day associe un matériau biomimétique hautement hydratant à une pose intuitive et une vision cristalline.',
      descriptionEn:
        'Designed for active daily life with zero maintenance, Sweet 1 Day pairs a highly hydrating biomimetic material with effortless handling and crystal-clear vision.',
      highlights: [
        { fr: 'Confort hydratant dès la pose et jusqu’en fin de journée', en: 'Hydrating comfort from insertion through evening' },
        { fr: 'Hygiène irréprochable · Une lentille neuve chaque matin', en: 'Impeccable hygiene · A fresh lens every morning' },
        { fr: 'Filtre UV intégré pour vos activités extérieures', en: 'Integrated UV filter for outdoor activities' },
      ],
      href: '/lentilles-de-contact/sweet-1-day-spheric',
      image: '/images/mega/mega-lentilles.webp',
      companion: {
        label: 'Hydratation complémentaire : Ophtalmic Hydrofeel®',
        labelEn: 'Complementary hydration: Ophtalmic Hydrofeel®',
        href: '/sante#hydrofeel',
      },
    };
  }

  // Default: écrans & fatigue visuelle
  return {
    badge: 'Ophtalmic Vision · Confort Digital',
    badgeEn: 'Ophtalmic Vision · Digital Comfort',
    name: 'Ophtalmic Eyes 3',
    tagline: 'Une vision spatiale apaisée face aux écrans et à la fatigue visuelle.',
    taglineEn: 'Relaxed spatial vision against screens and digital eye strain.',
    description:
      'Optimisé pour les journées rythmées par les ordinateurs, smartphones et changements de distances, Ophtalmic Eyes 3 soutient l’accommodation naturelle de vos yeux et préserve votre netteté jusqu’au soir.',
    descriptionEn:
      'Optimised for days shaped by computers, smartphones, and shifting distances, Ophtalmic Eyes 3 supports natural eye accommodation and preserves crisp clarity well into the evening.',
    highlights: [
      { fr: 'Soulage la fatigue visuelle liée aux écrans', en: 'Relieves screen-induced visual fatigue' },
      { fr: 'Compatible avec nos traitements antireflets & lumière bleue', en: 'Compatible with our anti-reflective & blue-light coatings' },
      { fr: 'Fabrication française · Laboratoire de Villepinte', en: 'Crafted in France · Villepinte Laboratory' },
    ],
    href: '/verres-et-montures/eyes-3',
    image: '/images/verres/eyes-3.webp',
    companion: {
      label: 'En cas d’yeux secs : gamme Ophtalmic Hydrofeel®',
      labelEn: 'For dry eyes: Ophtalmic Hydrofeel® range',
      href: '/sante#hydrofeel',
    },
  };
}

export function VisualAdvisorSection({ onNavigateTo, standalone = false }: VisualAdvisorSectionProps) {
  const { t } = useLocale();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [need, setNeed] = useState<NeedId | null>(null);
  const [mode, setMode] = useState<ModeId | null>(null);
  const [rhythm, setRhythm] = useState<RhythmId | null>(null);

  const needs: { id: NeedId; title: string; desc: string }[] = [
    {
      id: 'presbytie',
      title: t('Presbytie & toutes distances', 'Presbyopia & all distances'),
      desc: t('Lecture, écrans et vision lointaine en douceur', 'Reading, screens and distance vision seamlessly'),
    },
    {
      id: 'ecrans',
      title: t('Écrans & fatigue visuelle', 'Screens & digital strain'),
      desc: t('Journées connectées, reflets et confort prolongé', 'Connected workdays, glare and lasting comfort'),
    },
    {
      id: 'myopie-enfant',
      title: t('Myopie de l’enfant', 'Childhood myopia'),
      desc: t('Accompagner et freiner l’évolution de la myopie', 'Support and manage myopia progression'),
    },
    {
      id: 'secheresse',
      title: t('Sécheresse oculaire', 'Dry eye & hydration'),
      desc: t('Apaiser les yeux secs, sensibles ou irrités', 'Soothe dry, sensitive or irritated eyes'),
    },
    {
      id: 'lentilles',
      title: t('Port de lentilles', 'Contact lens wear'),
      desc: t('Liberté au quotidien, sport et haute respirabilité', 'Everyday freedom, sports and high breathability'),
    },
  ];

  const modes: { id: ModeId; title: string; desc: string }[] = [
    {
      id: 'verres',
      title: t('Verres de lunettes', 'Eyeglass lenses'),
      desc: t('Précision optique façonnée en France', 'Optical precision crafted in France'),
    },
    {
      id: 'lentilles',
      title: t('Lentilles de contact', 'Contact lenses'),
      desc: t('Journalières ou mensuelles haute tolérance', 'High-tolerance daily or monthly lenses'),
    },
    {
      id: 'soin',
      title: t('Soin & hydratation', 'Ocular care & hydration'),
      desc: t('Gouttes sans conservateur et confort oculaire', 'Preservative-free drops and ocular comfort'),
    },
    {
      id: 'conseil',
      title: t('Laissez-vous guider', 'Guide me'),
      desc: t('La recommandation la plus adaptée à votre besoin', 'The most relevant solution for your need'),
    },
  ];

  const rhythms: { id: RhythmId; title: string; desc: string }[] = [
    {
      id: 'ecrans',
      title: t('Connecté & écrans', 'Connected & screens'),
      desc: t('Plusieurs heures par jour sur ordinateur ou mobile', 'Several hours a day on computer or mobile'),
    },
    {
      id: 'actif',
      title: t('Actif & extérieur', 'Active & outdoors'),
      desc: t('Déplacements fréquents, sport et lumière changeante', 'Frequent travel, sports and shifting light'),
    },
    {
      id: 'sensible',
      title: t('Yeux sensibles', 'Sensitive eyes'),
      desc: t('Recherche de douceur, d’hydratation et de tolérance', 'Seeking gentleness, hydration and high tolerance'),
    },
    {
      id: 'sur-mesure',
      title: t('Exigence sur-mesure', 'Bespoke precision'),
      desc: t('Personnalisation avancée et performance optique', 'Advanced personalisation and optical performance'),
    },
  ];

  const recommendation = useMemo(() => {
    if (!need || !mode || !rhythm) return null;
    return resolveRecommendation(need, mode, rhythm);
  }, [need, mode, rhythm]);

  const handleReset = () => {
    setStep(1);
    setNeed(null);
    setMode(null);
    setRhythm(null);
  };

  return (
    <section
      id="trouver-ma-solution"
      data-header-theme="light"
      className={`section-ivory advisor-section ${standalone ? 'advisor-section--standalone' : ''}`}
      aria-labelledby="advisor-heading"
    >
      <div className="shell advisor-shell">
        <div className="advisor-head">
          <div className="eyebrow eyebrow--light">
            <span className="eyebrow-rule" />
            {t('Conseil sur-mesure · 3 questions', 'Tailored Guidance · 3 Questions')}
          </div>
          <h2 id="advisor-heading" className="cartier-serif-editorial advisor-title">
            {t('Trouver ', 'Find ')}
            <em>{t('ma solution visuelle.', 'my visual solution.')}</em>
          </h2>
          <p className="advisor-lead">
            {t(
              'En quelques secondes, identifiez la gamme Ophtalmic la plus adaptée à votre quotidien avant d’en échanger avec un opticien partenaire proche de chez vous.',
              'In seconds, discover the Ophtalmic range best suited to your daily life before consulting a partner optician near you.'
            )}
          </p>
        </div>

        <div className="advisor-card">
          {/* Progress Rail */}
          <div className="advisor-progress" aria-label={t('Progression du guide', 'Guide progress')}>
            {[1, 2, 3].map((n) => {
              const isDone = step > n;
              const isCurrent = step === n;
              return (
                <button
                  key={n}
                  type="button"
                  className={`advisor-step-dot ${isCurrent ? 'is-current' : ''} ${isDone ? 'is-done' : ''}`}
                  disabled={n > step}
                  onClick={() => {
                    if (n < step) setStep(n as 1 | 2 | 3);
                  }}
                >
                  <span className="advisor-step-num">0{n}</span>
                  <span className="advisor-step-label">
                    {n === 1
                      ? t('Besoin', 'Need')
                      : n === 2
                      ? t('Format', 'Format')
                      : t('Quotidien', 'Lifestyle')}
                  </span>
                </button>
              );
            })}
            <div className={`advisor-step-dot ${step === 4 ? 'is-current' : ''}`}>
              <span className="advisor-step-num">04</span>
              <span className="advisor-step-label">{t('Recommandation', 'Recommendation')}</span>
            </div>
          </div>

          {/* Step 1 */}
          {step === 1 && (
            <div className="advisor-stage">
              <h3 className="advisor-question">
                {t('Quel est votre besoin visuel principal ?', 'What is your primary visual need?')}
              </h3>
              <div className="advisor-options advisor-options--5">
                {needs.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`advisor-option ${need === opt.id ? 'is-selected' : ''}`}
                    onClick={() => {
                      setNeed(opt.id);
                      setStep(2);
                    }}
                  >
                    <strong>{opt.title}</strong>
                    <span>{opt.desc}</span>
                    <em aria-hidden="true">→</em>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="advisor-stage">
              <div className="advisor-stage-top">
                <button type="button" className="advisor-back-btn" onClick={() => setStep(1)}>
                  ← {t('Retour', 'Back')}
                </button>
              </div>
              <h3 className="advisor-question">
                {t('Quelle solution préférez-vous au quotidien ?', 'Which solution do you prefer day to day?')}
              </h3>
              <div className="advisor-options advisor-options--4">
                {modes.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`advisor-option ${mode === opt.id ? 'is-selected' : ''}`}
                    onClick={() => {
                      setMode(opt.id);
                      setStep(3);
                    }}
                  >
                    <strong>{opt.title}</strong>
                    <span>{opt.desc}</span>
                    <em aria-hidden="true">→</em>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="advisor-stage">
              <div className="advisor-stage-top">
                <button type="button" className="advisor-back-btn" onClick={() => setStep(2)}>
                  ← {t('Retour', 'Back')}
                </button>
              </div>
              <h3 className="advisor-question">
                {t('Comment décririez-vous votre rythme de vie ?', 'How would you describe your daily lifestyle?')}
              </h3>
              <div className="advisor-options advisor-options--4">
                {rhythms.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`advisor-option ${rhythm === opt.id ? 'is-selected' : ''}`}
                    onClick={() => {
                      setRhythm(opt.id);
                      setStep(4);
                    }}
                  >
                    <strong>{opt.title}</strong>
                    <span>{opt.desc}</span>
                    <em aria-hidden="true">→</em>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Personalized Recommendation */}
          {step === 4 && recommendation && (
            <div className="advisor-result">
              <div className="advisor-result-media">
                <img src={recommendation.image} alt={recommendation.name} />
              </div>

              <div className="advisor-result-body">
                <span className="advisor-result-badge">
                  {t(recommendation.badge, recommendation.badgeEn)}
                </span>
                <h3 className="advisor-result-name">{recommendation.name}</h3>
                <p className="advisor-result-tagline">
                  {t(recommendation.tagline, recommendation.taglineEn)}
                </p>
                <p className="advisor-result-desc">
                  {t(recommendation.description, recommendation.descriptionEn)}
                </p>

                <ul className="advisor-result-points">
                  {recommendation.highlights.map((pt, i) => (
                    <li key={i}>{t(pt.fr, pt.en)}</li>
                  ))}
                </ul>

                <div className="advisor-result-actions">
                  <button
                    type="button"
                    className="cta-luxury cta-luxury--dark"
                    onClick={() => onNavigateTo(recommendation.href)}
                  >
                    <span>{t('Découvrir cette gamme', 'Explore this range')}</span>
                    <span className="cta-arrow" aria-hidden="true">→</span>
                  </button>
                  <button
                    type="button"
                    className="btn-lux btn-lux-ghost-dark"
                    onClick={() => onNavigateTo('/opticiens-partenaires')}
                  >
                    {t('Trouver un opticien partenaire →', 'Find a partner optician →')}
                  </button>
                </div>

                <div className="advisor-result-foot">
                  {recommendation.companion && (
                    <button
                      type="button"
                      className="advisor-companion-link"
                      onClick={() => onNavigateTo(recommendation.companion!.href)}
                    >
                      {t(recommendation.companion.label, recommendation.companion.labelEn)} →
                    </button>
                  )}
                  <button type="button" className="advisor-reset-btn" onClick={handleReset}>
                    ↺ {t('Recommencer', 'Start over')}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
