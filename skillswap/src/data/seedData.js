import {
  createOffsetMinutesISO,
  createRelativeSlotISO,
} from '../utils/dateUtils';

export const STARTING_CREDITS = 10;
export const MAX_ACTIVE_BOOKINGS = 3;

export const CATEGORIES = [
  'Programming',
  'Web Development',
  'Graphic Design',
  'Mathematics',
  'English Speaking',
  'Music',
  'Video Editing',
  'Photography',
  'Science',
  'Marketing',
];

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export const CATEGORY_META = {
  Programming: { emoji: '💻', color: '#7C5CFC', bg: 'bg-[#7C5CFC]/10', text: 'text-[#7C5CFC]' },
  'Web Development': { emoji: '🌐', color: '#58B8F5', bg: 'bg-[#58B8F5]/12', text: 'text-[#1F88CE]' },
  'Graphic Design': { emoji: '🎨', color: '#FFAA5C', bg: 'bg-[#FFAA5C]/15', text: 'text-[#D6721A]' },
  Mathematics: { emoji: '📐', color: '#54CBA5', bg: 'bg-[#54CBA5]/15', text: 'text-[#1E9A74]' },
  'English Speaking': { emoji: '🗣️', color: '#7C5CFC', bg: 'bg-[#7C5CFC]/10', text: 'text-[#7C5CFC]' },
  Music: { emoji: '🎸', color: '#FFAA5C', bg: 'bg-[#FFAA5C]/15', text: 'text-[#D6721A]' },
  'Video Editing': { emoji: '🎬', color: '#58B8F5', bg: 'bg-[#58B8F5]/12', text: 'text-[#1F88CE]' },
  Photography: { emoji: '📸', color: '#54CBA5', bg: 'bg-[#54CBA5]/15', text: 'text-[#1E9A74]' },
  Science: { emoji: '🧪', color: '#7C5CFC', bg: 'bg-[#7C5CFC]/10', text: 'text-[#7C5CFC]' },
  Marketing: { emoji: '📣', color: '#FFAA5C', bg: 'bg-[#FFAA5C]/15', text: 'text-[#D6721A]' },
};

function buildWeekSlots(prefix, includeSoonSlot = false) {
  const slots = [];
  if (includeSoonSlot) {
    slots.push({
      id: `${prefix}-s0`,
      startTime: createOffsetMinutesISO(75),
      isBooked: false,
      bookingId: null,
    });
    slots.push({
      id: `${prefix}-s0b`,
      startTime: createOffsetMinutesISO(210),
      isBooked: false,
      bookingId: null,
    });
  } else {
    slots.push({
      id: `${prefix}-s0b`,
      startTime: createOffsetMinutesISO(240),
      isBooked: false,
      bookingId: null,
    });
  }

  const dayPlans = [
    { day: 1, hours: [11, 16] },
    { day: 2, hours: [14, 18] },
    { day: 3, hours: [10, 17] },
    { day: 4, hours: [15] },
    { day: 5, hours: [12, 19] },
    { day: 6, hours: [11] },
  ];

  dayPlans.forEach(({ day, hours }) => {
    hours.forEach((hour, idx) => {
      slots.push({
        id: `${prefix}-d${day}-${idx}`,
        startTime: createRelativeSlotISO(day, hour, idx % 2 === 1 ? 30 : 0),
        isBooked: false,
        bookingId: null,
      });
    });
  });

  return slots;
}

export function createSeedData() {
  const members = [
    {
      id: 'member-aarav',
      name: 'Aarav Sharma',
      shortName: 'Aarav',
      tagline: 'Python & Java Mentor',
      university: 'B.Tech Computer Science • Year 3',
      bio: 'Passionate about algorithms, backend engineering, and helping peers crack coding fundamentals without stress.',
      skillsTeach: ['Python', 'Java', 'Data Structures'],
      skillsLearn: ['UI/UX Design', 'Video Editing', 'Public Speaking'],
      avatarGradient: 'from-[#7C5CFC] to-[#58B8F5]',
      initials: 'AS',
      isDemoUser: true,
      joinedAt: createRelativeSlotISO(-45, 10, 0),
    },
    {
      id: 'member-ananya',
      name: 'Ananya Patel',
      shortName: 'Ananya',
      tagline: 'Graphic Design & UI/UX',
      university: 'B.Des Visual Communication • Year 3',
      bio: 'Design lead for the campus tech club. I love breaking down Figma auto-layout, colour harmony, and crisp typography.',
      skillsTeach: ['Graphic Design', 'UI/UX', 'Figma'],
      skillsLearn: ['React', 'Marketing', 'Python'],
      avatarGradient: 'from-[#FFAA5C] to-[#7C5CFC]',
      initials: 'AP',
      isDemoUser: true,
      joinedAt: createRelativeSlotISO(-38, 12, 0),
    },
    {
      id: 'member-rohan',
      name: 'Rohan Verma',
      shortName: 'Rohan',
      tagline: 'Mathematics & Physics',
      university: 'B.Sc Physics Honors • Year 4',
      bio: 'Peer tutor for calculus, linear algebra, and classical mechanics. Visual intuition first, formulas second.',
      skillsTeach: ['Calculus', 'Linear Algebra', 'Physics'],
      skillsLearn: ['Python', 'Web Development', 'Guitar'],
      avatarGradient: 'from-[#54CBA5] to-[#58B8F5]',
      initials: 'RV',
      isDemoUser: true,
      joinedAt: createRelativeSlotISO(-52, 9, 0),
    },
    {
      id: 'member-priya',
      name: 'Priya Nair',
      shortName: 'Priya',
      tagline: 'English Speaking & Communication',
      university: 'B.A. Literature & Media • Year 3',
      bio: 'Debate society captain helping students speak fluently in interviews, presentations, and everyday conversations.',
      skillsTeach: ['English Speaking', 'Public Speaking', 'Storytelling'],
      skillsLearn: ['Photography', 'Graphic Design', 'Marketing'],
      avatarGradient: 'from-[#58B8F5] to-[#54CBA5]',
      initials: 'PN',
      isDemoUser: true,
      joinedAt: createRelativeSlotISO(-29, 14, 0),
    },
    {
      id: 'member-kabir',
      name: 'Kabir Mehta',
      shortName: 'Kabir',
      tagline: 'Full-Stack Web & Acoustic Guitar',
      university: 'B.E. Information Tech • Year 4',
      bio: 'Building React web apps by day and jamming acoustic indie chords by evening.',
      skillsTeach: ['React', 'Tailwind CSS', 'Acoustic Guitar'],
      skillsLearn: ['Graphic Design', 'Calculus'],
      avatarGradient: 'from-[#7C5CFC] to-[#54CBA5]',
      initials: 'KM',
      isDemoUser: false,
      joinedAt: createRelativeSlotISO(-60, 11, 0),
    },
    {
      id: 'member-meera',
      name: 'Meera Krishnan',
      shortName: 'Meera',
      tagline: 'Video Editing & Photography',
      university: 'B.A. Film & Media • Year 3',
      bio: 'Student filmmaker editing short-form reels, documentaries, and portrait shoots on campus.',
      skillsTeach: ['Video Editing', 'Portrait Photography', 'Color Grading'],
      skillsLearn: ['Python', 'English Speaking'],
      avatarGradient: 'from-[#FFAA5C] to-[#54CBA5]',
      initials: 'MK',
      isDemoUser: false,
      joinedAt: createRelativeSlotISO(-41, 15, 0),
    },
    {
      id: 'member-dev',
      name: 'Dev Kapoor',
      shortName: 'Dev',
      tagline: 'Science & Growth Marketing',
      university: 'B.Sc Biochemistry & Entrepreneurship • Year 3',
      bio: 'Turning tricky organic chemistry reactions into visual patterns and running campus startup campaigns.',
      skillsTeach: ['Organic Chemistry', 'Growth Marketing', 'Content Strategy'],
      skillsLearn: ['Public Speaking', 'Web Development'],
      avatarGradient: 'from-[#58B8F5] to-[#7C5CFC]',
      initials: 'DK',
      isDemoUser: false,
      joinedAt: createRelativeSlotISO(-33, 16, 0),
    },
  ];

  // Build slot lists and pre-occupy a few realistic slots
  const offer1Slots = buildWeekSlots('off1', true);
  offer1Slots[2].isBooked = true;
  offer1Slots[2].bookingId = 'BK-1001';

  const offer3Slots = buildWeekSlots('off3', true);
  offer3Slots[3].isBooked = true;
  offer3Slots[3].bookingId = 'BK-1002';

  const offer10Slots = [
    {
      id: 'off10-s1',
      startTime: createRelativeSlotISO(1, 18, 0),
      isBooked: true,
      bookingId: 'BK-1007',
    },
    {
      id: 'off10-s2',
      startTime: createRelativeSlotISO(3, 19, 0),
      isBooked: true,
      bookingId: 'BK-1008',
    },
  ];

  const offers = [
    {
      id: 'offer-1',
      mentorId: 'member-aarav',
      title: 'Python Fundamentals & Problem Solving',
      description:
        'Master variables, loops, functions, lists, dictionaries, and clean problem-solving patterns through live hands-on coding exercises.',
      category: 'Programming',
      level: 'Beginner',
      duration: 60,
      creditCost: 2,
      slots: offer1Slots,
      createdAt: createRelativeSlotISO(-20, 10, 0),
    },
    {
      id: 'offer-2',
      mentorId: 'member-aarav',
      title: 'Java OOP & Coding Interview Prep',
      description:
        'Deep dive into classes, inheritance, collections, recursion, and common campus placement coding problems with live code review.',
      category: 'Programming',
      level: 'Intermediate',
      duration: 60,
      creditCost: 3,
      slots: buildWeekSlots('off2', false),
      createdAt: createRelativeSlotISO(-18, 12, 0),
    },
    {
      id: 'offer-3',
      mentorId: 'member-ananya',
      title: 'Figma UI/UX Design Systems from Scratch',
      description:
        'Learn components, auto-layout, spacing grids, and pastel SaaS colour hierarchies by designing a real mobile dashboard screen together.',
      category: 'Graphic Design',
      level: 'Beginner',
      duration: 60,
      creditCost: 2,
      slots: offer3Slots,
      createdAt: createRelativeSlotISO(-17, 9, 0),
    },
    {
      id: 'offer-4',
      mentorId: 'member-ananya',
      title: 'Brand Identity, Posters & Visual Hierarchy',
      description:
        'Rapid 30-minute critique and hands-on workshop on typography pairing, poster layout, and social visuals that stand out.',
      category: 'Graphic Design',
      level: 'Intermediate',
      duration: 30,
      creditCost: 2,
      slots: buildWeekSlots('off4', true),
      createdAt: createRelativeSlotISO(-15, 11, 0),
    },
    {
      id: 'offer-5',
      mentorId: 'member-rohan',
      title: 'Calculus & Differential Equations Mastery',
      description:
        'Build crystal-clear intuition for limits, integration techniques, and differential equations with step-by-step exam problem strategies.',
      category: 'Mathematics',
      level: 'Intermediate',
      duration: 60,
      creditCost: 3,
      slots: buildWeekSlots('off5', false),
      createdAt: createRelativeSlotISO(-22, 14, 0),
    },
    {
      id: 'offer-6',
      mentorId: 'member-rohan',
      title: 'Mechanics & Electromagnetism Problem Lab',
      description:
        'Tackle challenging university physics problems using free-body diagrams, conservation laws, and Gauss law shortcuts.',
      category: 'Science',
      level: 'Advanced',
      duration: 60,
      creditCost: 4,
      slots: buildWeekSlots('off6', false),
      createdAt: createRelativeSlotISO(-16, 15, 0),
    },
    {
      id: 'offer-7',
      mentorId: 'member-priya',
      title: 'Fluent English Speaking & Interview Confidence',
      description:
        'Practice natural conversational English, pronunciation clarity, and structured answers for internships and club interviews.',
      category: 'English Speaking',
      level: 'Beginner',
      duration: 30,
      creditCost: 1,
      slots: buildWeekSlots('off7', true),
      createdAt: createRelativeSlotISO(-14, 16, 0),
    },
    {
      id: 'offer-8',
      mentorId: 'member-priya',
      title: 'Storytelling, Presentations & Debate Skills',
      description:
        'Transform technical ideas into compelling stage presentations with vocal pacing, slide storytelling, and Q&A handling.',
      category: 'English Speaking',
      level: 'Intermediate',
      duration: 60,
      creditCost: 2,
      slots: buildWeekSlots('off8', false),
      createdAt: createRelativeSlotISO(-12, 10, 0),
    },
    {
      id: 'offer-9',
      mentorId: 'member-kabir',
      title: 'React & Tailwind Modern Web Apps',
      description:
        'Learn component architecture, React hooks, state management, and responsive Tailwind CSS layouts by building a mini-project.',
      category: 'Web Development',
      level: 'Intermediate',
      duration: 60,
      creditCost: 3,
      slots: buildWeekSlots('off9', true),
      createdAt: createRelativeSlotISO(-19, 13, 0),
    },
    {
      id: 'offer-10',
      mentorId: 'member-kabir',
      title: 'Acoustic Guitar Chords & Fingerpicking',
      description:
        'Go from open chords and strumming patterns to smooth chord transitions and playing your first two indie songs.',
      category: 'Music',
      level: 'Beginner',
      duration: 30,
      creditCost: 2,
      slots: offer10Slots,
      createdAt: createRelativeSlotISO(-11, 18, 0),
    },
    {
      id: 'offer-11',
      mentorId: 'member-meera',
      title: 'Short-Form Reels & Premiere Pro Editing',
      description:
        'Learn pacing cuts, beat-synced transitions, kinetic captions, and clean colour grading for YouTube Shorts and Reels.',
      category: 'Video Editing',
      level: 'Beginner',
      duration: 60,
      creditCost: 2,
      slots: buildWeekSlots('off11', false),
      createdAt: createRelativeSlotISO(-10, 17, 0),
    },
    {
      id: 'offer-12',
      mentorId: 'member-meera',
      title: 'Portrait Photography & Natural Lighting',
      description:
        'Master framing, depth of field, golden-hour lighting, and Lightroom mobile presets using either a DSLR or smartphone.',
      category: 'Photography',
      level: 'Intermediate',
      duration: 30,
      creditCost: 2,
      slots: buildWeekSlots('off12', true),
      createdAt: createRelativeSlotISO(-9, 12, 0),
    },
    {
      id: 'offer-13',
      mentorId: 'member-dev',
      title: 'Organic Chemistry Mechanisms Made Visual',
      description:
        'Stop memorizing reactions blindly—learn electron-pushing logic, stereochemistry shortcuts, and synthesis planning.',
      category: 'Science',
      level: 'Intermediate',
      duration: 60,
      creditCost: 3,
      slots: buildWeekSlots('off13', false),
      createdAt: createRelativeSlotISO(-8, 11, 0),
    },
    {
      id: 'offer-14',
      mentorId: 'member-dev',
      title: 'Social Media Growth & Campus Marketing',
      description:
        'Craft viral hooks, content calendars, and zero-budget distribution funnels for student clubs and indie side projects.',
      category: 'Marketing',
      level: 'Beginner',
      duration: 30,
      creditCost: 1,
      slots: buildWeekSlots('off14', true),
      createdAt: createRelativeSlotISO(-7, 14, 0),
    },
    {
      id: 'offer-15',
      mentorId: 'member-rohan',
      title: 'Linear Algebra & Eigenvalues Intuition',
      description:
        'Understand matrices as transformations, vector spaces, eigenvalues, and SVD—ideal for ML and engineering students.',
      category: 'Mathematics',
      level: 'Advanced',
      duration: 60,
      creditCost: 5,
      slots: buildWeekSlots('off15', false),
      createdAt: createRelativeSlotISO(-6, 16, 0),
    },
  ];

  const bookings = [
    {
      id: 'BK-1001',
      offerId: 'offer-1',
      slotId: offer1Slots[2].id,
      skillTitle: 'Python Fundamentals & Problem Solving',
      learnerId: 'member-meera',
      mentorId: 'member-aarav',
      startTime: offer1Slots[2].startTime,
      duration: 60,
      credits: 2,
      status: 'Booked',
      createdAt: createRelativeSlotISO(-1, 14, 20),
    },
    {
      id: 'BK-1002',
      offerId: 'offer-3',
      slotId: offer3Slots[3].id,
      skillTitle: 'Figma UI/UX Design Systems from Scratch',
      learnerId: 'member-kabir',
      mentorId: 'member-ananya',
      startTime: offer3Slots[3].startTime,
      duration: 60,
      credits: 2,
      status: 'Booked',
      createdAt: createRelativeSlotISO(-1, 16, 10),
    },
    {
      id: 'BK-1003',
      offerId: 'offer-5',
      slotId: 'past-slot-1',
      skillTitle: 'Calculus & Differential Equations Mastery',
      learnerId: 'member-kabir',
      mentorId: 'member-rohan',
      startTime: createRelativeSlotISO(-5, 15, 0),
      duration: 60,
      credits: 3,
      status: 'Completed',
      createdAt: createRelativeSlotISO(-7, 11, 0),
    },
    {
      id: 'BK-1004',
      offerId: 'offer-9',
      slotId: 'past-slot-2',
      skillTitle: 'React & Tailwind Modern Web Apps',
      learnerId: 'member-rohan',
      mentorId: 'member-kabir',
      startTime: createRelativeSlotISO(-3, 17, 0),
      duration: 60,
      credits: 3,
      status: 'Completed',
      createdAt: createRelativeSlotISO(-4, 10, 30),
    },
    {
      id: 'BK-1005',
      offerId: 'offer-8',
      slotId: 'past-slot-3',
      skillTitle: 'Storytelling, Presentations & Debate Skills',
      learnerId: 'member-dev',
      mentorId: 'member-priya',
      startTime: createRelativeSlotISO(-4, 14, 0),
      duration: 60,
      credits: 2,
      status: 'Completed',
      createdAt: createRelativeSlotISO(-6, 9, 45),
    },
    {
      id: 'BK-1006',
      offerId: 'offer-11',
      slotId: 'past-slot-4',
      skillTitle: 'Short-Form Reels & Premiere Pro Editing',
      learnerId: 'member-priya',
      mentorId: 'member-meera',
      startTime: createRelativeSlotISO(-2, 16, 0),
      duration: 60,
      credits: 2,
      status: 'Completed',
      createdAt: createRelativeSlotISO(-3, 18, 15),
    },
    {
      id: 'BK-1007',
      offerId: 'offer-10',
      slotId: 'off10-s1',
      skillTitle: 'Acoustic Guitar Chords & Fingerpicking',
      learnerId: 'member-meera',
      mentorId: 'member-kabir',
      startTime: offer10Slots[0].startTime,
      duration: 30,
      credits: 2,
      status: 'Booked',
      createdAt: createRelativeSlotISO(-1, 11, 0),
    },
    {
      id: 'BK-1008',
      offerId: 'offer-10',
      slotId: 'off10-s2',
      skillTitle: 'Acoustic Guitar Chords & Fingerpicking',
      learnerId: 'member-dev',
      mentorId: 'member-kabir',
      startTime: offer10Slots[1].startTime,
      duration: 30,
      credits: 2,
      status: 'Booked',
      createdAt: createRelativeSlotISO(-1, 12, 30),
    },
  ];

  // Every ledger entry keeps Starting (10) + Sum(Member Ledger) strictly accurate!
  // Aarav: 10 + 0 = 10
  // Ananya: 10 + 0 = 10
  // Rohan: 10 + 3 (BK-1003) - 3 (BK-1004) = 10
  // Priya: 10 + 2 (BK-1005) - 2 (BK-1006) = 10
  const transactions = [
    {
      id: 'TX-9001',
      memberId: 'member-meera',
      type: 'Booking',
      amount: -2,
      bookingId: 'BK-1001',
      description: 'Booked Python Fundamentals & Problem Solving',
      createdAt: createRelativeSlotISO(-1, 14, 20),
    },
    {
      id: 'TX-9002',
      memberId: 'member-kabir',
      type: 'Booking',
      amount: -2,
      bookingId: 'BK-1002',
      description: 'Booked Figma UI/UX Design Systems from Scratch',
      createdAt: createRelativeSlotISO(-1, 16, 10),
    },
    {
      id: 'TX-9003',
      memberId: 'member-kabir',
      type: 'Booking',
      amount: -3,
      bookingId: 'BK-1003',
      description: 'Booked Calculus & Differential Equations Mastery',
      createdAt: createRelativeSlotISO(-7, 11, 0),
    },
    {
      id: 'TX-9004',
      memberId: 'member-rohan',
      type: 'Earning',
      amount: 3,
      bookingId: 'BK-1003',
      description: 'Completed teaching Calculus & Differential Equations Mastery',
      createdAt: createRelativeSlotISO(-5, 16, 5),
    },
    {
      id: 'TX-9005',
      memberId: 'member-rohan',
      type: 'Booking',
      amount: -3,
      bookingId: 'BK-1004',
      description: 'Booked React & Tailwind Modern Web Apps',
      createdAt: createRelativeSlotISO(-4, 10, 30),
    },
    {
      id: 'TX-9006',
      memberId: 'member-kabir',
      type: 'Earning',
      amount: 3,
      bookingId: 'BK-1004',
      description: 'Completed teaching React & Tailwind Modern Web Apps',
      createdAt: createRelativeSlotISO(-3, 18, 10),
    },
    {
      id: 'TX-9007',
      memberId: 'member-dev',
      type: 'Booking',
      amount: -2,
      bookingId: 'BK-1005',
      description: 'Booked Storytelling, Presentations & Debate Skills',
      createdAt: createRelativeSlotISO(-6, 9, 45),
    },
    {
      id: 'TX-9008',
      memberId: 'member-priya',
      type: 'Earning',
      amount: 2,
      bookingId: 'BK-1005',
      description: 'Completed teaching Storytelling, Presentations & Debate Skills',
      createdAt: createRelativeSlotISO(-4, 15, 5),
    },
    {
      id: 'TX-9009',
      memberId: 'member-priya',
      type: 'Booking',
      amount: -2,
      bookingId: 'BK-1006',
      description: 'Booked Short-Form Reels & Premiere Pro Editing',
      createdAt: createRelativeSlotISO(-3, 18, 15),
    },
    {
      id: 'TX-9010',
      memberId: 'member-meera',
      type: 'Earning',
      amount: 2,
      bookingId: 'BK-1006',
      description: 'Completed teaching Short-Form Reels & Premiere Pro Editing',
      createdAt: createRelativeSlotISO(-2, 17, 10),
    },
    {
      id: 'TX-9011',
      memberId: 'member-meera',
      type: 'Booking',
      amount: -2,
      bookingId: 'BK-1007',
      description: 'Booked Acoustic Guitar Chords & Fingerpicking',
      createdAt: createRelativeSlotISO(-1, 11, 0),
    },
    {
      id: 'TX-9012',
      memberId: 'member-dev',
      type: 'Booking',
      amount: -2,
      bookingId: 'BK-1008',
      description: 'Booked Acoustic Guitar Chords & Fingerpicking',
      createdAt: createRelativeSlotISO(-1, 12, 30),
    },
  ];

  const reviews = [
    {
      id: 'RV-5001',
      offerId: 'offer-9',
      bookingId: 'BK-1004',
      learnerId: 'member-rohan',
      learnerName: 'Rohan Verma',
      rating: 5,
      comment:
        'Kabir explained React state and Tailwind utilities super clearly. We built a working widget in one hour!',
      createdAt: createRelativeSlotISO(-3, 19, 0),
    },
    {
      id: 'RV-5002',
      offerId: 'offer-5',
      bookingId: 'BK-1003',
      learnerId: 'member-kabir',
      learnerName: 'Kabir Mehta',
      rating: 5,
      comment:
        'Rohan made integration by parts finally click. Best peer session I have had all semester.',
      createdAt: createRelativeSlotISO(-5, 17, 15),
    },
    {
      id: 'RV-5003',
      offerId: 'offer-8',
      bookingId: 'BK-1005',
      learnerId: 'member-dev',
      learnerName: 'Dev Kapoor',
      rating: 5,
      comment:
        'Priya gave actionable feedback on my pitch deck delivery and helped me cut filler words in half.',
      createdAt: createRelativeSlotISO(-4, 16, 20),
    },
    {
      id: 'RV-5004',
      offerId: 'offer-1',
      bookingId: 'BK-SEED-1',
      learnerId: 'member-kabir',
      learnerName: 'Kabir Mehta',
      rating: 5,
      comment:
        'Aarav walks through Python loops and dictionaries with great real-world examples. Super patient mentor!',
      createdAt: createRelativeSlotISO(-12, 18, 0),
    },
    {
      id: 'RV-5005',
      offerId: 'offer-3',
      bookingId: 'BK-SEED-2',
      learnerId: 'member-dev',
      learnerName: 'Dev Kapoor',
      rating: 5,
      comment:
        'Learned Figma auto-layout and colour tokens in 60 minutes. Ananya makes UI design approachable for coders.',
      createdAt: createRelativeSlotISO(-10, 15, 0),
    },
    {
      id: 'RV-5006',
      offerId: 'offer-7',
      bookingId: 'BK-SEED-3',
      learnerId: 'member-meera',
      learnerName: 'Meera Krishnan',
      rating: 4,
      comment:
        'Great 30-minute mock interview drill! Left with clear notes on pacing and confident framing.',
      createdAt: createRelativeSlotISO(-8, 12, 30),
    },
  ];

  return {
    version: 1,
    currentMemberId: 'member-aarav',
    members,
    offers,
    bookings,
    transactions,
    reviews,
    settings: {
      emailDigest: true,
      sessionReminders: true,
      compactCards: false,
    },
  };
}
