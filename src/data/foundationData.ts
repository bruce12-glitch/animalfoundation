import type {
  AdoptablePet,
  CareBasketItem,
  HelplineEntry,
  LoveWallNote,
  ProgramItem,
  RecoveryStory,
  RescueCase,
  ShelterDayMoment,
} from '../types/foundation';

export const ASSET_PATHS = {
  heroSanctuary: '/src/assets/images/hero_rescue_sanctuary_1796146921529.jpg',
  vetClinic: '/src/assets/images/program_vet_clinic_1796146923282.jpg',
  petWaterBowls: '/src/assets/images/pet_water_bowls_1796148721942.jpg',
  pawsitiveCollar: '/src/assets/images/campaign_pawsitive_collar_1796146924562.jpg',
  adoptBruno: '/src/assets/images/adopt_indie_bruno_1796146924485.jpg',
  adoptKaju: '/src/assets/images/adopt_puppy_kaju_1796146925427.jpg',
  adoptMeera: '/src/assets/images/adopt_cat_meera_1796146927126.jpg',
  adoptTara: '/src/assets/images/adopt_kitten_tara_1796148717956.jpg',
  adoptSheru: '/src/assets/images/adopt_senior_sheru_1796148717496.jpg',
  volunteerFosterPup: '/src/assets/images/volunteer_foster_pup_1796148721927.jpg',
  storyChiku: '/src/assets/images/story_chiku_home_1796148719830.jpg',
  storySaket: '/src/assets/images/story_saket_pack_1796148721309.jpg',
} as const;

export const ORGANIZATION_INFO = {
  name: 'Animal Foundation',
  helplineDisplay: '+91 93159 82650',
  helplineHref: 'tel:+919315982650',
  email: 'care@animalfoundation.org.in',
  address: 'House No. 16, Upper Ground Floor, Near SBI, Sultanpur, New Delhi 110030',
  registrationNote: 'Registered Public Charitable Trust · 80G & 12A Tax Exempt · New Delhi',
  monthlyGoalInr: 250000,
  initialMonthlyRaisedInr: 168500,
  initialActiveVolunteers: 312,
} as const;

export const IMPACT_METRICS = [
  {
    value: '14,820',
    label: 'Animals cared for',
    context: 'Injured strays treated since 2019',
  },
  {
    value: '6,400',
    label: 'Vaccines & sterilizations',
    context: 'Keeping neighborhood packs healthy',
  },
  {
    value: '1,950',
    label: 'Found loving families',
    context: 'Rescued dogs and cats now at home',
  },
  {
    value: '24 hrs',
    label: 'Rescue desk open',
    context: 'Call +91 93159 82650 any time',
  },
] as const;

export const CORE_PROGRAMS: ProgramItem[] = [
  {
    number: '1',
    id: 'emergency-rescue',
    title: 'Roadside rescue & first aid',
    subtitle: 'Someone answers the phone, day or night',
    metric: 'Ambulances across Delhi NCR',
    description:
      'When a dog is hit on a busy road or a kitten is trapped in a drain, our para-vets bring pain relief, clean bandages, and a gentle stretcher right to the lane so no animal suffers alone.',
    highlights: [
      'Direct phone triage with a trained handler',
      'On-the-spot dressing for small wounds',
      'Safe transport to our Sultanpur clinic',
    ],
    actionLabel: 'Tell us about an injured animal',
    actionTarget: 'rescue',
  },
  {
    number: '2',
    id: 'medical-rehabilitation',
    title: 'A quiet hospital to heal',
    subtitle: 'Surgery, warm food, and patience',
    metric: 'In-patient care in Sultanpur',
    description:
      'Animals who need stitches, fracture surgery, or long rest stay in sunlit kennels where Dr. Sunita and our caretakers know them by name. Once strong, healthy street dogs return to their familiar lane while gentle ones wait for a family.',
    highlights: [
      'Clean surgical and quiet recovery rooms',
      'Freshly cooked rice, chicken, and curd meals',
      'Daily walks and soft human company',
    ],
    actionLabel: 'Help cover clinic bills',
    actionTarget: 'donate',
    imageUrl: ASSET_PATHS.vetClinic,
    imageAlt: 'Dr. Sunita gently listening to the heartbeat of a calm brown Indian street dog in our sunlit clinic',
  },
  {
    number: '3',
    id: 'abc-vaccination',
    title: 'Sterilization & rabies vaccines',
    subtitle: 'Kind, calm neighborhood prevention',
    metric: '1,240 dogs vaccinated this year',
    description:
      'We work side by side with local street feeders to gently spay, neuter, and vaccinate community dogs. Healthy, vaccinated packs live longer, quieter lives and help neighborhoods feel safe for everyone.',
    highlights: [
      'Gentle surgery with four days of rest',
      'Free annual anti-rabies shots on the street',
      'Careful release back to their own lane',
    ],
    actionLabel: 'Sponsor collars & vaccines',
    actionTarget: 'pawsitive',
  },
  {
    number: '4',
    id: 'disaster-monsoon',
    title: 'Summer water & winter warmth',
    subtitle: 'Looking out for them through harsh weather',
    metric: '850 bowls & coats shared',
    description:
      'Delhi summers burn paws and winter nights freeze older dogs. With neighborhood volunteers, we place shaded clay water bowls in May, dry bedding during monsoon rains, and stitched coats in December.',
    highlights: [
      'Shaded street water bowls refilled by locals',
      'Warm winter coats for senior dogs and pups',
      'Flood and rainstorm help near low-lying lanes',
    ],
    actionLabel: 'Join a weekend walk',
    actionTarget: 'volunteer',
    imageUrl: ASSET_PATHS.petWaterBowls,
    imageAlt: 'Two gentle Indian street dogs calmly drinking fresh water from earthen clay bowls under a shady neem tree',
  },
];

export const INITIAL_PETS: AdoptablePet[] = [
  {
    id: 'pet-bruno',
    name: 'Bruno',
    category: 'dog',
    speciesLabel: 'Indian Pariah (Indie)',
    age: '1.5 years',
    gender: 'Male',
    location: 'Sultanpur Shelter',
    vaccinated: true,
    neutered: true,
    imageUrl: ASSET_PATHS.adoptBruno,
    imageAlt: 'Bruno, a gentle caramel-and-white Indian dog smiling softly on a sunny stone step',
    temperament: 'Soft-spoken, walks nicely on a leash, and leans against your knees for ear rubs.',
    story:
      'Bruno came to us in February with a bruised leg after a scooter bumped him near Mehrauli. He was shy for two days, then discovered warm rotis and belly rubs and has greeted every guest with a gentle tail wag since.',
    medicalNotes: '9-in-1 and Anti-Rabies vaccines complete · Neutered · Dewormed · Healthy 17 kg.',
  },
  {
    id: 'pet-kaju',
    name: 'Kaju',
    category: 'puppy',
    speciesLabel: 'Indie Puppy',
    age: '4 months',
    gender: 'Male',
    location: 'Vasant Kunj Foster Home',
    vaccinated: true,
    neutered: false,
    imageUrl: ASSET_PATHS.adoptKaju,
    imageAlt: 'Kaju, a sweet brown Indian puppy sitting peacefully on a woven cotton mat in morning sun',
    temperament: 'Playful in the morning, sleepy after lunch, and happiest curled beside someone’s feet.',
    story:
      'Found shivering beside a stack of bricks during an early rainstorm. His foster family says he already waits patiently by his bowl and loves chasing rolled-up cotton socks.',
    medicalNotes: 'First two puppy shots complete · Dewormed · Free sterilization included at 7 months.',
  },
  {
    id: 'pet-meera',
    name: 'Meera',
    category: 'cat',
    speciesLabel: 'Indian Tabby Cat',
    age: '11 months',
    gender: 'Female',
    location: 'Hauz Khas Foster Home',
    vaccinated: true,
    neutered: true,
    imageUrl: ASSET_PATHS.adoptMeera,
    imageAlt: 'Meera, a calm ginger-and-white tabby cat resting quietly on a sunny stone ledge',
    temperament: 'Quiet, litter-trained, loves sunny windowsills and soft afternoon brushing.',
    story:
      'A neighbor brought Meera in from a dark basement car park when she was a tiny kitten with a sore eye. She healed completely and is a calm, affectionate companion for a peaceful apartment.',
    medicalNotes: 'Tricat and Anti-Rabies complete · Spayed · Litter-trained indoor cat.',
  },
  {
    id: 'pet-tara',
    name: 'Tara',
    category: 'cat',
    speciesLabel: 'Calico Kitten',
    age: '5 months',
    gender: 'Female',
    location: 'Saket Foster Home',
    vaccinated: true,
    neutered: false,
    imageUrl: ASSET_PATHS.adoptTara,
    imageAlt: 'Tara, a sweet rescued calico kitten curled calmly on a warm oatmeal knitted blanket beside a sunny window',
    temperament: 'Gentle purrer, loves afternoon sunbeams, soft blankets, and quiet company.',
    story:
      'Rescued from a busy vegetable market lane as a tiny five-week-old kitten. She loves curling into warm knitted shawls and greets everyone at the door with soft little chirps.',
    medicalNotes: 'First Tricat & Anti-Rabies complete · Dewormed · Litter-trained · Free spay voucher included.',
  },
  {
    id: 'pet-sheru',
    name: 'Sheru',
    category: 'special-needs',
    speciesLabel: 'Senior Indie (Three-Legged)',
    age: '5 years',
    gender: 'Male',
    location: 'Sultanpur Recovery Wing',
    vaccinated: true,
    neutered: true,
    imageUrl: ASSET_PATHS.adoptSheru,
    imageAlt: 'Sheru, a gentle older caramel-brown Indian dog resting peacefully on a handwoven cotton rug in morning garden sunlight',
    temperament: 'Deeply loyal, slow-paced, loves gentle evening strolls and long naps in the shade.',
    story:
      'Sheru survived a tough highway accident that cost him his front-right leg, yet he never lost his sweetness. He walks happily on three legs and only asks for a soft mat and someone kind to sit beside.',
    medicalNotes: 'Completely healed · All vaccines current · Free lifetime checkups at our clinic.',
    featuredSpecialNeeds: true,
  },
];

export const INITIAL_RESCUE_CASES: RescueCase[] = [
  {
    id: 'RES-2026-418',
    animalType: 'Street Dog',
    urgency: 'Critical — Road Accident / Bleeding',
    location: 'MG Road Metro Pillar 42, Sultanpur, New Delhi',
    reporterName: 'Rohan Malhotra',
    phone: '9811245601',
    description: 'Brown dog limping near the service lane gate; drinking water and letting people sit near him.',
    status: 'Admitted to Shelter',
    reportedAt: '42 mins ago',
  },
  {
    id: 'RES-2026-417',
    animalType: 'Puppy',
    urgency: 'High — Illness / Dehydration',
    location: 'C-Block Park, Malviya Nagar, New Delhi',
    reporterName: 'Neha Verma',
    phone: '9871092344',
    description: 'Two small puppies resting in the shade and refusing milk or biscuits since morning.',
    status: 'Veterinarian Assigned',
    reportedAt: '2 hours ago',
  },
  {
    id: 'RES-2026-416',
    animalType: 'Cat / Kitten',
    urgency: 'Standard — Shelter / Vaccination',
    location: 'Pocket B Courtyard, Vasant Kunj, New Delhi',
    reporterName: 'Arvind Nair',
    phone: '9910451289',
    description: 'Small kitten stuck behind a dry courtyard grate; meowing loudly and unhurt.',
    status: 'Ambulance Dispatched',
    reportedAt: '3 hours ago',
  },
];

export const HELPLINE_DIRECTORY: HelplineEntry[] = [
  {
    id: 'hl-dl-1',
    state: 'Delhi NCR',
    city: 'New Delhi (Sultanpur)',
    organization: 'Animal Foundation Central Rescue Desk',
    phone: '+91 93159 82650',
    hours: 'Open 24 hours',
    specialty: 'Roadside ambulance, clinic & adoption',
  },
  {
    id: 'hl-dl-2',
    state: 'Delhi NCR',
    city: 'Noida & East Delhi',
    organization: 'Yamuna Corridor Mobile First-Aid Unit',
    phone: '+91 98104 71290',
    hours: '7:00 AM – 11:00 PM',
    specialty: 'Wound dressing, vaccines & monsoon rescue',
  },
  {
    id: 'hl-mh-1',
    state: 'Maharashtra',
    city: 'Mumbai (Andheri – Bandra)',
    organization: 'Sahyadri Street Animal Aid Network',
    phone: '+91 98201 64320',
    hours: 'Open 24 hours',
    specialty: 'Road injuries, cat rescue & fostering',
  },
  {
    id: 'hl-ka-1',
    state: 'Karnataka',
    city: 'Bengaluru (Indiranagar & South)',
    organization: 'Namma Paws Rescue & Vaccination Collective',
    phone: '+91 98450 38112',
    hours: '6:30 AM – 10:30 PM',
    specialty: 'Reflective collar walks, sterilization & ambulance',
  },
  {
    id: 'hl-tn-1',
    state: 'Tamil Nadu',
    city: 'Chennai (Adyar & Velachery)',
    organization: 'Coromandel Community Animal Trust',
    phone: '+91 94441 59023',
    hours: 'Open 24 hours',
    specialty: 'Heatstroke care, shelter recovery & adoption',
  },
  {
    id: 'hl-rj-1',
    state: 'Rajasthan',
    city: 'Jaipur (Malviya Nagar)',
    organization: 'Aravalli Compassionate Care Shelter',
    phone: '+91 98290 44175',
    hours: '7:00 AM – 9:00 PM',
    specialty: 'Large-animal & street dog surgery',
  },
  {
    id: 'hl-wb-1',
    state: 'West Bengal',
    city: 'Kolkata (Salt Lake & Ballygunge)',
    organization: 'Bengal Stray Welfare & First-Aid Circle',
    phone: '+91 98300 77418',
    hours: '8:00 AM – 10:00 PM',
    specialty: 'Vaccination camps, puppy care & first aid',
  },
];

export const RECOVERY_STORIES: RecoveryStory[] = [
  {
    id: 'story-1',
    title: 'Chiku’s journey from a midnight roadside injury to a sunny porch',
    dateLabel: 'October 2026 · Gurugram',
    beforeSummary:
      'Brought in late at night with a broken back leg and badly dehydrated after a highway hit-and-run.',
    outcomeSummary:
      'After six quiet weeks of surgery, gentle walks, and warm meals, he healed completely and found his family.',
    quote:
      'The doctors patiently showed us every X-ray and taught us how to help him settle in. Today Chiku sleeps across our living room rug and runs happily in the park every morning.',
    authorName: 'Ananya & Siddharth Kulkarni',
    authorRole: 'Adopted Chiku · Gurugram',
    imageUrl: ASSET_PATHS.storyChiku,
    imageAlt: 'Chiku, a recovered brown-and-white Indian dog napping contentedly on a sunny verandah rug beside his rope toy',
  },
  {
    id: 'story-2',
    title: 'Quiet, safe evenings across 14 lanes in Saket and Mehrauli',
    dateLabel: 'September 2026 · South Delhi',
    beforeSummary:
      'Dark residential turnings had caused six heartbreaking night accidents during a single winter.',
    outcomeSummary:
      'Over two calm Sunday mornings, 28 neighbors helped collar and vaccinate 94 local street dogs.',
    quote:
      'Cars slow down the moment headlights catch the glowing collars. Neighbors who were once hesitant around street dogs now refill their water bowls every afternoon.',
    authorName: 'Dr. Kavita Deshmukh',
    authorRole: 'Neighborhood Volunteer · Saket, New Delhi',
    imageUrl: ASSET_PATHS.storySaket,
    imageAlt: 'Three calm neighborhood street dogs resting peacefully in tree shade beside freshly filled clay water bowls',
  },
];

export const CARE_BASKET_ITEMS: CareBasketItem[] = [
  {
    id: 'basket-bowl',
    name: 'Warm Rice & Chicken Bowl',
    subtitle: 'Freshly cooked morning meal for one hungry dog or puppy',
    unitPriceInr: 80,
    iconKey: 'bowl',
    designation: 'Daily Street Food Bowl',
  },
  {
    id: 'basket-coat',
    name: 'Cozy Winter Knit Coat',
    subtitle: 'Soft stitched fleece jacket for senior street dogs on cold nights',
    unitPriceInr: 350,
    iconKey: 'coat',
    designation: 'Medical Shelter & Surgery',
  },
  {
    id: 'basket-blanket',
    name: 'Soft Cotton Nap Blanket',
    subtitle: 'Washable padded bedding for a recovering shelter kennel',
    unitPriceInr: 250,
    iconKey: 'blanket',
    designation: 'Medical Shelter & Surgery',
  },
  {
    id: 'basket-collar',
    name: 'Glow-in-Dark Night Collar',
    subtitle: 'High-visibility reflective collar with gentle buckle',
    unitPriceInr: 120,
    iconKey: 'collar',
    designation: 'Pawsitive Protectors (Collars & ARV)',
  },
  {
    id: 'basket-clinic',
    name: 'Gentle Wound & Vet Kit',
    subtitle: 'Clean dressings, antiseptic wash, and soothing pain relief',
    unitPriceInr: 450,
    iconKey: 'clinic',
    designation: 'Emergency Rescue & Ambulance',
  },
  {
    id: 'basket-matka',
    name: 'Shaded Clay Water Matka',
    subtitle: 'Cool earthen drinking bowl placed under neighborhood neem trees',
    unitPriceInr: 150,
    iconKey: 'matka',
    designation: 'Daily Street Food Bowl',
  },
];

export const SHELTER_DAY_MOMENTS: ShelterDayMoment[] = [
  {
    id: 'day-morning',
    timeLabel: '6:30 AM',
    title: 'Warm bowls & happy tail wags',
    highlight: '110+ freshly cooked meals served',
    description:
      'Before the city wakes up, our kitchen simmers rice, pumpkin, curd, and soft chicken. Every shy newcomer gets their bowl set gently beside their mat so they never have to rush.',
    iconKey: 'morning-bowl',
    actionLabel: 'Sponsor morning food bowls',
    actionTarget: 'donate',
    presetAmountInr: 500,
    presetDesignation: 'Daily Street Food Bowl',
  },
  {
    id: 'day-clinic',
    timeLabel: '9:30 AM',
    title: 'Clinic rounds & gentle bandages',
    highlight: 'Dr. Sunita checks every recovering animal',
    description:
      'Clean cotton wraps, soft voices, and patience. We take extra time with nervous roadside rescues so they learn that human hands bring relief, not fear.',
    iconKey: 'clinic-rounds',
    actionLabel: 'Support medical care',
    actionTarget: 'donate',
    presetAmountInr: 1500,
    presetDesignation: 'Medical Shelter & Surgery',
  },
  {
    id: 'day-nap',
    timeLabel: '1:00 PM',
    title: 'Sunlit courtyard naps',
    highlight: 'Quiet hours across all recovery wings',
    description:
      'When the afternoon warms up, fans hum softly and puppies curl together on cotton rugs. Volunteers sit nearby reading or brushing older dogs like Sheru.',
    iconKey: 'courtyard-nap',
    actionLabel: 'Spend a Sunday at the shelter',
    actionTarget: 'volunteer',
  },
  {
    id: 'day-walk',
    timeLabel: '5:30 PM',
    title: 'Evening collar & vaccine walks',
    highlight: 'Neighbors walking Saket & Mehrauli lanes',
    description:
      'Small neighborhood teams stroll out with treats, glowing reflective collars, and anti-rabies shots—helping community dogs stay safe and visible once headlights come on.',
    iconKey: 'evening-walk',
    actionLabel: 'Sponsor reflective collars',
    actionTarget: 'pawsitive',
  },
  {
    id: 'day-night',
    timeLabel: '10:00 PM',
    title: 'Night helpline & ambulance watch',
    highlight: '24-hour phone answered by a real handler',
    description:
      'Even after the courtyard lights dim, one ambulance stays fuelled and ready with warm blankets, stretchers, and first-aid kits for any midnight roadside call.',
    iconKey: 'night-watch',
    actionLabel: 'See our 24-hour rescue desk',
    actionTarget: 'rescue',
  },
];

export const INITIAL_LOVE_NOTES: LoveWallNote[] = [
  {
    id: 'note-1',
    authorName: 'Rhea Kapoor',
    cityOrPet: 'For Sheru · New Delhi',
    message: 'Sending the gentlest ear scratches to Sheru! Your calm little smile made my whole week brighter.',
    stamp: 'dog-ear',
    createdAtLabel: 'Today',
  },
  {
    id: 'note-2',
    authorName: 'Vikram & Megha',
    cityOrPet: 'Adopted Ginger · Noida',
    message: 'Three years since we brought home our little indie pup from Sultanpur—she still greets every morning with happy zooms.',
    stamp: 'heart-paw',
    createdAtLabel: '2 days ago',
  },
  {
    id: 'note-3',
    authorName: 'Aditi Sen',
    cityOrPet: 'For Tara & Meera · Gurugram',
    message: 'Wishing both sweet kitties sunny windowsills, soft blankets, and forever families who adore their afternoon purrs.',
    stamp: 'cat-whisker',
    createdAtLabel: '4 days ago',
  },
  {
    id: 'note-4',
    authorName: 'Pranav Joshi',
    cityOrPet: 'Sunday Collar Walker · Saket',
    message: 'Seeing all the street dogs in our lane glow safely in their collars last night felt so peaceful. Thank you to the whole team.',
    stamp: 'sleeping-pup',
    createdAtLabel: 'Last week',
  },
];

