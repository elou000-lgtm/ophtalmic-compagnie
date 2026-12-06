import type { FaqCategory, FaqItem } from '../faq';

export const FAQ_CATEGORY_LABELS_EN: Record<FaqCategory, string> = {
  'Toutes': 'All',
  'Verres & Solaire': 'Lenses & Sun',
  'Lentilles & Vision': 'Contact Lenses & Vision',
  'Port & Entretien': 'Wear & Care',
  'Santé Oculaire': 'Eye Health',
};

export const FAQ_ITEMS_EN: FaqItem[] = [
  {
    id: 'faq-01',
    index: '01',
    category: 'Verres & Solaire',
    question: 'Can I drive at night with Drivewear lenses?',
    answers: [
      'Drivewear lenses feature a Category 2 yellow-green base tint and are classified strictly as sun lenses. While their tint is ideal for overcast or low-sunlight conditions, driving at night with them is strictly prohibited. Only lightly tinted Category 0 lenses transmitting at least 75% of visible light are authorised for night driving.',
    ],
  },
  {
    id: 'faq-02',
    index: '02',
    category: 'Verres & Solaire',
    question: 'Which lenses should I choose for effective sun protection?',
    answers: [
      'First, choose a lens material that blocks 100% of harmful UVA and UVB rays. This is standard across all lens materials except basic 1.50 organic (CR-39) lenses, which require an added UV Care treatment.',
      'Next, select a tint category matched to your light exposure. Category 2 is suited to moderate sunlight and everyday urban wear, while Category 3 is the most versatile choice for bright, regular sun exposure.',
      'Category 4 lenses are designed for extreme glare—such as at sea or in high mountains—but because they are very dark and reduce contrast, they are strictly prohibited for both daytime and night-time driving. For intense sunlight without distorting vision, polarized lenses are the preferred choice.',
    ],
  },
  {
    id: 'faq-03',
    index: '03',
    category: 'Verres & Solaire',
    question: 'What is a Category 3 lens?',
    answers: [
      'A Category 3 lens is a sun lens tinted to filter between 82% and 92% of visible light. Category 3 lenses account for the vast majority of sunglasses, most commonly in brown, grey, or grey-green.',
      'Sun tint categories range from 0 to 4, with 0 being the lightest and 4 the darkest.',
      'Categories 0 and 1 are primarily comfort tints offering gentle filtration for eyes sensitive to natural or artificial light.',
      'Categories 2, 3, and 4 are sun tints engineered for outdoor wear.',
      'Category 4 filters over 92% of visible light and is reserved for intense sun exposure at sea or in the mountains; it is strictly prohibited for driving both day and night.',
    ],
  },
  {
    id: 'faq-04',
    index: '04',
    category: 'Verres & Solaire',
    question: 'Do photochromic lenses darken inside a car?',
    answers: [
      'Conventional photochromic lenses rely on UV rays to darken. Because a car windscreen blocks most UV radiation, standard photochromic lenses do not darken significantly inside a vehicle. Drivewear sun lenses offer a unique exception: they respond to visible light as well as UV, allowing them to adapt seamlessly behind the wheel.',
    ],
  },
  {
    id: 'faq-05',
    index: '05',
    category: 'Verres & Solaire',
    question: 'What is an organic lens?',
    answers: [
      'Ophthalmic lenses are crafted from two main families of materials: organic (polymer) lenses and mineral (glass) lenses.',
      'Organic lenses are lightweight and highly impact-resistant, making them by far the most widely worn choice in France. Mineral glass is roughly three times heavier and prone to shattering, making it less comfortable and less safe in the event of impact.',
    ],
  },
  {
    id: 'faq-06',
    index: '06',
    category: 'Verres & Solaire',
    question: 'Do Drivewear lenses protect against UV rays?',
    answers: [
      'Yes, all Drivewear lenses block 100% of UVA and UVB radiation.',
    ],
  },
  {
    id: 'faq-07',
    index: '07',
    category: 'Verres & Solaire',
    question: 'Are Drivewear lenses polarized or Transitions photochromic lenses?',
    answers: [
      'Drivewear lenses unite both technologies: they combine a NuPolar polarized film that eliminates blinding glare with Transitions photochromic technology that automatically adjusts the tint to outdoor light levels.',
    ],
  },
  {
    id: 'faq-08',
    index: '08',
    category: 'Verres & Solaire',
    question: 'What tint category are Drivewear lenses?',
    answers: [
      'In their base state, Drivewear lenses have a Category 2 yellow-green tint suited to low or moderate sunlight. In bright sunshine, they darken automatically to a rich Category 3 mahogany brown.',
    ],
  },
  {
    id: 'faq-09',
    index: '09',
    category: 'Verres & Solaire',
    question: 'What tint category are polarized lenses?',
    answers: [
      'Polarized lenses are always Category 3 sun lenses. Available shades—brown, grey, and grey-green—depend on the chosen lens material.',
    ],
  },
  {
    id: 'faq-10',
    index: '10',
    category: 'Verres & Solaire',
    question: 'What is point-by-point surfacing?',
    answers: [
      'Point-by-point surfacing is a computer-controlled 3D manufacturing process powered by Freeform technology, machining the lens surface to micron-level precision—five times more accurate than conventional surfacing.',
      'All of our progressive lenses are manufactured using this advanced technology.',
    ],
  },
  {
    id: 'faq-11',
    index: '11',
    category: 'Verres & Solaire',
    question: 'What is a progressive lens?',
    answers: [
      'A progressive lens provides clear, seamless vision at every distance—far, intermediate (such as a computer screen), and near—without the visible dividing line of bifocals. It is designed to correct presbyopia.',
      'The lens power increases smoothly from top to bottom: the upper zone delivers crisp distance vision, while the lower zone restores sharp near focus.',
      'For clear, natural sight after age 40, progressive lenses remain the benchmark solution for presbyopia.',
    ],
  },
  {
    id: 'faq-12',
    index: '12',
    category: 'Verres & Solaire',
    question: 'What is a single-vision lens?',
    answers: [
      'A single-vision lens features one uniform corrective power across its surface. It corrects a single refractive error—myopia, hyperopia, astigmatism—or dedicated near vision for presbyopia.',
    ],
  },
  {
    id: 'faq-13',
    index: '13',
    category: 'Verres & Solaire',
    question: 'What is an office (mid-distance) lens?',
    answers: [
      'An office or occupational lens is designed to correct presbyopia in indoor environments. It delivers crisp, effortless vision from close-up reading to intermediate distances of around 80 cm—ideal for computer screens and face-to-face conversations.',
    ],
  },
  {
    id: 'faq-14',
    index: '14',
    category: 'Lentilles & Vision',
    question: 'What is a photochromic (variable-tint) lens?',
    answers: [
      'A photochromic or variable-tint lens (such as Transitions) automatically adapts to ambient light—darkening outdoors in sunlight and swiftly returning to clear indoors. Thanks to integrated light-sensitive molecules, it provides effortless visual comfort for everyday wear. Ophtalmic Transitions lenses offer exceptional convenience alongside automatic, 100% UV protection in all lighting conditions.',
    ],
  },
  {
    id: 'faq-15',
    index: '15',
    category: 'Lentilles & Vision',
    question: 'What is a contact lens?',
    answers: [
      'A contact lens is a prescription medical device placed directly on the eye to correct refractive errors, including myopia, hyperopia, astigmatism, and presbyopia.',
    ],
  },
  {
    id: 'faq-16',
    index: '16',
    category: 'Lentilles & Vision',
    question: 'What is a soft contact lens?',
    answers: [
      'A soft contact lens is a medical device crafted from water-absorbing monomers that conform gently to the shape of the cornea.',
    ],
  },
  {
    id: 'faq-17',
    index: '17',
    category: 'Lentilles & Vision',
    question: 'What is a rigid contact lens?',
    answers: [
      'A rigid gas permeable (RGP) contact lens is a medical device containing no water, which gives it its firm structure. While it requires a longer adaptation period than a soft lens, it provides superior corneal oxygenation and exceptional optical clarity.',
    ],
  },
  {
    id: 'faq-18',
    index: '18',
    category: 'Lentilles & Vision',
    question: 'What is a silicone hydrogel contact lens?',
    answers: [
      'A silicone hydrogel contact lens is a soft lens crafted from a dual-phase material combining fluorosiloxane and hydrogel. The fluorosiloxane phase significantly increases oxygen transmissibility to the cornea, enhancing ocular health and wearing safety.',
    ],
  },
  {
    id: 'faq-19',
    index: '19',
    category: 'Lentilles & Vision',
    question: 'What is a spherical lens?',
    answers: [
      'A spherical contact lens is designed to correct myopia (short-sightedness) or hyperopia (long-sightedness).',
    ],
  },
  {
    id: 'faq-20',
    index: '20',
    category: 'Lentilles & Vision',
    question: 'What is a toric lens?',
    answers: [
      'A toric contact lens is specifically engineered to correct astigmatism.',
    ],
  },
  {
    id: 'faq-21',
    index: '21',
    category: 'Lentilles & Vision',
    question: 'What is a multifocal (progressive) contact lens?',
    answers: [
      'A multifocal or progressive contact lens is designed to correct presbyopia, providing clear vision across near, intermediate, and far distances.',
    ],
  },
  {
    id: 'faq-22',
    index: '22',
    category: 'Lentilles & Vision',
    question: 'What is myopia?',
    answers: [
      'A person with myopia (short-sightedness) sees distant objects as blurred while maintaining sharp near vision.',
      'A myopic eye is too long and/or has excessive optical power, causing light rays from distant objects to focus in front of the retina rather than directly on it. Myopia is corrected using concave spectacle or contact lenses with negative dioptric power.',
    ],
  },
  {
    id: 'faq-23',
    index: '23',
    category: 'Lentilles & Vision',
    question: 'What is hyperopia?',
    answers: [
      'A person with hyperopia (long-sightedness) experiences varying distance clarity depending on the degree of correction needed, alongside blurred or fatiguing near vision.',
      'A hyperopic eye is either too short or lacks sufficient optical power, causing images to focus behind the retina. Clear vision may still be achieved through continuous focusing effort by the crystalline lens—an involuntary process known as accommodation. The opposite of myopia, hyperopia is corrected with convex lenses of positive dioptric power.',
    ],
  },
  {
    id: 'faq-24',
    index: '24',
    category: 'Lentilles & Vision',
    question: 'What is presbyopia?',
    answers: [
      'A presbyopic wearer sees clearly at a distance when wearing their distance correction, but experiences blurred near vision. Presbyopia is the natural, gradual loss of elasticity of the crystalline lens and its focusing muscles, affecting everyone from around age 40–45. It is corrected by introducing a near add power through progressive spectacle lenses or multifocal contact lenses.',
    ],
  },
  {
    id: 'faq-25',
    index: '25',
    category: 'Port & Entretien',
    question: 'What is astigmatism?',
    answers: [
      'Astigmatism causes objects to appear distorted or stretched at both near and far distances, with certain lines looking sharper than others. It is most commonly due to an oval-shaped cornea—resembling a rugby ball rather than a sphere. Often accompanied by myopia or hyperopia, astigmatism is corrected using toric spectacle or contact lenses.',
    ],
  },
  {
    id: 'faq-26',
    index: '26',
    category: 'Port & Entretien',
    question: 'Which lens replacement schedule is right for me?',
    answers: [
      'Your ophthalmologist will prescribe the most appropriate replacement schedule based on your corneal health, lifestyle, and personal preferences.',
    ],
  },
  {
    id: 'faq-27',
    index: '27',
    category: 'Port & Entretien',
    question: 'Can I wear contact lenses past their expiry date?',
    answers: [
      'Never wear contact lenses beyond their expiry date, as doing so increases the risk of ocular infection. It is equally essential to follow the prescribed replacement schedule, which begins the moment the blister pack is opened.',
    ],
  },
  {
    id: 'faq-28',
    index: '28',
    category: 'Port & Entretien',
    question: 'Does wearing contact lenses eliminate the need for spectacles?',
    answers: [
      'Taking regular breaks from contact lenses is recommended to preserve long-term ocular health, and keeping an up-to-date backup pair of spectacles is essential. In the event of conjunctivitis, keratitis, or ocular allergies, your practitioner may temporarily advise against lens wear. Moreover, in France, drivers who require visual correction are legally obliged to carry a pair of prescription spectacles in their vehicle.',
    ],
  },
  {
    id: 'faq-29',
    index: '29',
    category: 'Port & Entretien',
    question: 'Do contact lenses protect against UV rays?',
    answers: [
      'Some contact lenses incorporate a UV filter that helps shield the cornea, crystalline lens, and retina from a portion of ultraviolet radiation. However, because contact lenses do not cover the sclera or eyelids, wearing UV-filtering sunglasses remains essential in bright sunlight.',
    ],
  },
  {
    id: 'faq-30',
    index: '30',
    category: 'Port & Entretien',
    question: 'Can I swim while wearing my contact lenses?',
    answers: [
      'Microorganisms and bacteria present in water can adhere to contact lenses and trigger serious ocular complications such as infections or keratitis. If you swim, it is strongly recommended to use:',
      '– Watertight eye protection (swimming goggles or a diving mask)',
      '– Daily disposable contact lenses, as the risk of contamination or lens loss is also high',
    ],
  },
  {
    id: 'faq-31',
    index: '31',
    category: 'Port & Entretien',
    question: 'Are contact lenses compatible with playing sports?',
    answers: [
      'Contact lenses are ideal for most sports, offering an unobstructed, optimal field of vision. For extreme or contact sports, daily disposable soft contact lenses are the safest and most practical choice.',
    ],
  },
  {
    id: 'faq-32',
    index: '32',
    category: 'Port & Entretien',
    question: 'Should I remove my contact lenses before showering?',
    answers: [
      'Tap water can carry amoebae and microbes capable of causing severe—though rare—ocular infections. It is best to insert your contact lenses in the morning after showering and remove them in the evening before showering.',
    ],
  },
  {
    id: 'faq-33',
    index: '33',
    category: 'Port & Entretien',
    question: 'Can I wear makeup with contact lenses?',
    answers: [
      'Yes—simply apply your makeup after inserting your contact lenses, and always remove your lenses before taking off your makeup.',
    ],
  },
  {
    id: 'faq-34',
    index: '34',
    category: 'Port & Entretien',
    question: 'What precautions should I take while wearing lenses?',
    answers: [
      'Remove your contact lenses immediately if you experience stinging, burning, itching, irritation, ocular pain, redness, excessive tearing, persistent or severe dry eye discomfort, or a sudden drop or blurriness in vision. Never insert a lens that is scratched, damaged, or torn, as it could injure your cornea.',
    ],
  },
  {
    id: 'faq-35',
    index: '35',
    category: 'Port & Entretien',
    question: 'Why is contact lens care essential?',
    answers: [
      'To protect your eye health, thorough daily care is indispensable for bi-weekly, monthly, or quarterly soft contact lenses. Proper cleaning eliminates microorganisms and surface deposits while preserving lasting wearing comfort.',
    ],
  },
  {
    id: 'faq-36',
    index: '36',
    category: 'Port & Entretien',
    question: 'How should I clean and disinfect my contact lenses?',
    answers: [
      'To clean and disinfect your lenses, use only hydrogen peroxide systems (which neutralise completely after disinfection) or multipurpose solutions, gently rubbing each side of the lens for approximately twenty seconds.',
    ],
  },
  {
    id: 'faq-37',
    index: '37',
    category: 'Port & Entretien',
    question: 'Which lens care solution should I choose?',
    answers: [
      'Your ophthalmologist has recommended a JAZZ lens care solution tailored to your lens material and individual needs—whether a multipurpose solution or a hydrogen peroxide system. Always follow the product instructions and your specialist’s guidance.',
    ],
  },
  {
    id: 'faq-38',
    index: '38',
    category: 'Santé Oculaire',
    question: 'What hygiene precautions should I follow with lens care solutions?',
    answers: [
      'Never use tap water, mineral water, or saliva to moisten, rinse, or store your contact lenses, and never use a care solution past its expiry date. Empty and air-dry your lens case every day, and never reuse solution left in the case.',
    ],
  },
  {
    id: 'faq-39',
    index: '39',
    category: 'Santé Oculaire',
    question: 'What is ocular ageing?',
    answers: [
      'Download the PDF',
    ],
  },
  {
    id: 'faq-40',
    index: '40',
    category: 'Santé Oculaire',
    question: 'How can I tell if I have an ocular condition?',
    answers: [
      'If you notice any visual disturbance, consult your ophthalmologist promptly.',
      'To help detect retinal conditions such as age-related macular degeneration (AMD) at an early stage, an Amsler Grid can be used as a simple self-monitoring tool.',
    ],
  },
  {
    id: 'faq-41',
    index: '41',
    category: 'Santé Oculaire',
    question: 'Are there contraindications or specific interactions to consider with supplements?',
    answers: [
      'Our nutritional supplements have been formulated by ophthalmologists and pharmacists specialising in micronutrition, grounded in clinical studies published in leading peer-reviewed medical journals.',
      'Nutrient bioavailability—an aspect frequently overlooked in dietary supplements—has been carefully optimised.',
      'Potential nutrient–medication interactions have also been thoroughly evaluated, a crucial consideration for older patients.',
    ],
  },
  {
    id: 'faq-42',
    index: '42',
    category: 'Santé Oculaire',
    question: 'What is a nutritional supplement?',
    answers: [
      'Read our article on nutritional supplements',
    ],
  },
];
