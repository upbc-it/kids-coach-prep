// ==========================================
// EMBEDDED TOOLKIT DATA & CONFIGURATION
// Source: 500-KidsMentorActivityToolkit-REF-001-RA + Collection 2 (Ages 7-11)
// ==========================================

// Official Kids COACH Check-In Form Endpoint (Microsoft Forms or Google Forms)
const CHECKIN_FORM_BASE_URL = "";
const IDEA_FORM_BASE_URL = "";
const MS_FORM_FIELDS = {
  mentorName: "r58065c29ddff48e092e61bc89d37b520",
  participantInitials: "r33c33df6e5b4466ba7b3a363f147f78b",
  school: "r967d65fd8db948e2adbfbcf812d10b80",
  teacherName: "rede062b360be44dbb12c3a2e791996c1",
  meetingDate: "rf58bbace3c9f494e8f631b1f5aed5407",
  SessionRating: "rb67034c90bda493a9edbeac5273f7555",
  activities: "rd8bee3aee08a40fd902e19937898af41",
  updates: "r6e2bd5ab829a43ecbee9e45419bed37b",
  risks: "rad89b26656234704925eca48aeb02791",
  emotionalCheckIn: "r270a847c89b043fe8e5e663419a28a79",
  supportRating: "rfae4990fdc414031a394db4983de9b6c",
  equippedRating: "r6c7942a94e94427b855e6aec8e1cdc3f",
  anythingElse: "rd0824613595f4149897a392d8e7ce4ca"
};

// Google Forms Parameter IDs (Matches Kids COACH Google Form Check-In)
const GOOGLE_FORM_FIELDS = {
  mentorName: "entry.1091680533",
  participantInitials: "entry.479763600",
  school: "entry.1628379393",
  teacherName: "entry.450003650",
  meetingDate: "entry.433912260",
  SessionRating: "entry.1373827576",
  activities: "entry.137246771",
  updates: "entry.683909346",
  risks: "entry.1323445959",
  emotionalCheckIn: "entry.1294294284",
  supportRating: "entry.2055262890",
  equippedRating: "entry.1264360299",
  anythingElse: "entry.1237006724"
};

// Published Google Sheet CSV Endpoint (Kids COACH Local Resource Bank)
const DEFAULT_SHEET_CSV_URL = "";

// Mentor Passions & Strengths (Up to 3)
const MENTOR_STRENGTHS = [
  { id: "Sport & Active", label: "Sport & Active", icon: "fa-basketball" },
  { id: "Art & Making", label: "Art & Making", icon: "fa-palette" },
  { id: "Board & Card Games", label: "Board & Card Games", icon: "fa-dice" },
  { id: "Music & Rhythm", label: "Music & Rhythm", icon: "fa-music" },
  { id: "STEM & Lego", label: "STEM & Lego", icon: "fa-cubes" },
  { id: "Stories & Drama", label: "Stories & Drama", icon: "fa-book-open" }
];

// Mentee Emerging Interests (Up to 3)
const MENTEE_INTERESTS = [
  { id: "Gaming & Tech", label: "Gaming & Tech", icon: "fa-gamepad" },
  { id: "Animals & Nature", label: "Animals & Nature", icon: "fa-paw" },
  { id: "Sport & Movement", label: "Sport & Movement", icon: "fa-person-running" },
  { id: "Art & Building", label: "Art & Building", icon: "fa-shapes" },
  { id: "Stories & Music", label: "Stories & Music", icon: "fa-headphones" },
  { id: "Still Exploring", label: "Still Exploring", icon: "fa-compass" }
];

// Session Stages, Energy Levels & Gear
const STAGES = [
  { id: "Weeks 1-3", label: "Weeks 1–3", sub: "Trust & Rapport" },
  { id: "Weeks 4-7", label: "Weeks 4–7", sub: "Strengths & Goals" },
  { id: "Weeks 8+", label: "Weeks 8+", sub: "Momentum & Resilience" }
];

const ENERGIES = [
  { id: "High", label: "Energetic / Restless", sub: "Needs movement", icon: "fa-bolt", color: "text-amber-600" },
  { id: "Flat", label: "Flat / Guarded", sub: "Parallel play", icon: "fa-feather", color: "text-sky-600" },
  { id: "Ready", label: "Ready to Talk", sub: "Focused & open", icon: "fa-comments", color: "text-emerald-600" }
];

const GEARS = [
  { id: "any", label: "Any Gear" },
  { id: "No Gear", label: "No Gear" },
  { id: "Cards & Games", label: "Cards & Games" },
  { id: "Art & Paper", label: "Art & Paper" },
  { id: "Ball / Outdoor", label: "Ball / Outdoor" },
  { id: "STEM & Lego", label: "STEM & Lego" }
];

// Official 6 Toolkit Themes + Local Mentor Bank
const LIBRARY_THEMES = [
  "All",
  "Connect",
  "Play",
  "Create & Discover",
  "School & Friends",
  "Feelings & Challenges",
  "Calm & Reset",
  "Local Mentor Bank"
];

// Multi-Select Emotional Check-In Options (Matches MS Form Schema)
const EMOTIONAL_CHECKIN_OPTIONS = [
  "Frustration or anger about your participant",
  "Intimidation, threats or physical assault by your participant",
  "Strong anxiety about your participant",
  "Uncertainty about boundaries or next steps"
];

// Coordinator Triage Alerts
const COORDINATOR_ALERTS = [
  { id: "Routine Check-In", label: "All Good / Routine", color: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  { id: "Goal Milestone", label: "Goal Win / Milestone", color: "bg-sky-50 text-sky-800 border-sky-200" },
  { id: "Need Ideas", label: "Need Activity Ideas", color: "bg-amber-50 text-amber-800 border-amber-200" },
  { id: "Follow-Up Needed", label: "Follow-Up Needed", color: "bg-orange-50 text-orange-800 border-orange-200" },
  { id: "Safeguarding Check-In", label: "Safeguarding / Call Coord", color: "bg-rose-50 text-rose-800 border-rose-300 font-bold" }
];

// ==========================================
// COMPLETE 48 TOOLKIT ACTIVITIES (Collection 1: 1-24 | Collection 2: 25-48)
// ==========================================
const CORE_TOOLKIT_ACTIVITIES = [
  {
    id: "tk_01",
    title: "High, Low & Looking Forward",
    theme: "Connect",
    slot: "Connect",
    duration: "5–10 min",
    stage: ["All"],
    energy: ["All"],
    gear: "No Gear",
    mentorStrengths: ["Stories & Drama"],
    menteeInterests: ["Still Exploring", "Stories & Music"],
    challenge: "Think about your week. Can you find a HIGH, a LOW and something you are LOOKING FORWARD TO?",
    instructions: "1. Choose a HIGH: something good, fun or interesting. 2. Choose a LOW: something tricky, boring or disappointing. 3. Choose something you are LOOKING FORWARD TO. 4. Take turns with your mentor. Tell as much or as little as you want. You can pass.",
    prompts: {
      easy: "What made your HIGH good?",
      connect: "What helped with your LOW?",
      grow: "What is one thing that could make next week even better?"
    },
    mentorTip: "Have a turn too. If the child shares something difficult, listen before trying to fix it. Do not pressure the child to explain.",
    source: "toolkit"
  },
  {
    id: "tk_02",
    title: "Would You Rather?",
    theme: "Connect",
    slot: "Connect",
    duration: "10–15 min",
    stage: ["Weeks 1-3", "All"],
    energy: ["Flat", "Ready", "All"],
    gear: "No Gear",
    mentorStrengths: ["Stories & Drama"],
    menteeInterests: ["Still Exploring", "Animals & Nature", "Gaming & Tech"],
    challenge: "Two choices. You have to pick one. Which would you rather?",
    instructions: "Take turns picking a question and choosing one option: Fly or breathe underwater? Visit space or explore the deep ocean? Talk to animals or speak every language? Amazing at drawing or music? Super fast or super strong? Discover or invent something new? Invite the child to make up their own 'Would you rather...' questions.",
    prompts: {
      easy: "Why did you pick that one?",
      connect: "Was it easy or hard to choose? Why?",
      grow: "What does your choice tell us about things you like?"
    },
    mentorTip: "Keep this playful. Interesting conversation might happen, but it does not need to. Invite the child to invent questions for you.",
    source: "toolkit"
  },
  {
    id: "tk_03",
    title: "Teach Me Something",
    theme: "Connect",
    slot: "Core",
    duration: "15–30 min",
    stage: ["Weeks 1-3", "Weeks 4-7", "All"],
    energy: ["Ready", "Flat", "All"],
    gear: "No Gear",
    mentorStrengths: ["Art & Making", "STEM & Lego", "Sport & Active", "Board & Card Games"],
    menteeInterests: ["Gaming & Tech", "Art & Building", "Sport & Movement", "Animals & Nature"],
    challenge: "What do you know that your mentor does not? Today, YOU are the expert!",
    instructions: "1. Child chooses something they know or enjoy (a drawing trick, card game, sports skill, game knowledge, or building trick). 2. Child tells mentor what they need to know and shows how to do it. 3. Mentor has a try while child gives tips. 4. Child gives an Expert Rating (1–5) and names what mentor should practise next.",
    prompts: {
      easy: "How did you learn this?",
      connect: "What do you enjoy about it?",
      grow: "What did you have to practise to get better?"
    },
    mentorTip: "Be willing to be the beginner. Let the child lead. Notice strengths such as patience, knowledge, creativity or persistence.",
    source: "toolkit"
  },
  {
    id: "tk_04",
    title: "Question Pick",
    theme: "Connect",
    slot: "Connect",
    duration: "10–20 min",
    stage: ["Weeks 1-3", "All"],
    energy: ["Flat", "Ready", "All"],
    gear: "Cards & Games",
    mentorStrengths: ["Board & Card Games"],
    menteeInterests: ["Still Exploring", "Animals & Nature", "Stories & Music"],
    challenge: "Pick a question. Both of you can answer. You can answer a lot, a little, or pass.",
    instructions: "Roll a die, pull numbered Jenga blocks, or pick randomly from 12 fun prompts: What are you really good at? What always makes you laugh? Where would you visit? What could you talk about for ages? Perfect meal? Favorite animal pet? One superpower? Make up your own question.",
    prompts: {
      easy: "Which question was the most fun?",
      connect: "Did you learn something new about each other?",
      grow: "Is there something you would like to know more about?"
    },
    mentorTip: "Answer questions too. This should feel like a two-way conversation, not an interview. The child can always pass.",
    source: "toolkit"
  },
  {
    id: "tk_05",
    title: "Beat Your Best!",
    theme: "Play",
    slot: "Connect",
    duration: "10–20 min",
    stage: ["All"],
    energy: ["High", "All"],
    gear: "Ball / Outdoor",
    mentorStrengths: ["Sport & Active", "Board & Card Games"],
    menteeInterests: ["Sport & Movement", "Gaming & Tech"],
    challenge: "How many can you do? Then try again and see if you can beat your own best!",
    instructions: "1. Pick a challenge: Cup stack, Target toss (paper balls/beanbags), Card tower height, or Partner catch count. 2. Have your first try and record the score. 3. Think of one thing to try differently. 4. Try again and record your next score. Celebrate having a go regardless of score.",
    prompts: {
      easy: "What was the most fun?",
      connect: "What did you change between your tries?",
      grow: "What helps you keep going when something is tricky?"
    },
    mentorTip: "Compete against the previous result, not each other. Celebrate experimenting, effort and persistence, not just a higher score.",
    source: "toolkit"
  },
  {
    id: "tk_06",
    title: "Mirror Challenge",
    theme: "Play",
    slot: "Connect",
    duration: "5–10 min",
    stage: ["Weeks 1-3", "All"],
    energy: ["High", "Flat"],
    gear: "No Gear",
    mentorStrengths: ["Sport & Active", "Stories & Drama", "Music & Rhythm"],
    menteeInterests: ["Sport & Movement", "Still Exploring"],
    challenge: "Can you move like a mirror? One person leads. The other person copies every move.",
    instructions: "1. Face each other with enough room to move safely (standing or sitting). 2. Leader starts moving slowly while the other copies like a mirror. 3. Swap leaders. Level up: super slow, no talking, sitting down, silly moves, or swap leaders without talking.",
    prompts: {
      easy: "Which move was hardest to copy?",
      connect: "Did you prefer leading or following?",
      grow: "What helps two people work well together?"
    },
    mentorTip: "Keep movements safe and comfortable. Children can participate sitting or standing and adapt movements to their abilities.",
    source: "toolkit"
  },
  {
    id: "tk_07",
    title: "Team Tower",
    theme: "Play",
    slot: "Core",
    duration: "15–25 min",
    stage: ["Weeks 1-3", "Weeks 4-7", "All"],
    energy: ["Flat", "High", "All"],
    gear: "STEM & Lego",
    mentorStrengths: ["STEM & Lego", "Art & Making"],
    menteeInterests: ["Art & Building", "Gaming & Tech"],
    challenge: "You and your mentor are a team. Can you build something amazing together?",
    instructions: "1. PLAN (1 min): choose a mission (tallest tower, strongest tower, bridge, doorway, or hold a small toy). 2. BUILD together using paper cups, playing cards, blocks, or recycled cardboard. 3. TEST if it works. 4. IMPROVE design and try again. Optional bonus: build without talking or with one hand each.",
    prompts: {
      easy: "What was your favourite part of the build?",
      connect: "How did you decide whose idea to try?",
      grow: "What did you do when something did not work?"
    },
    mentorTip: "Do not become the engineer. Let the child test ideas, experience small failures and suggest changes. Share decisions rather than taking control.",
    source: "toolkit"
  },
  {
    id: "tk_08",
    title: "Invent a Game",
    theme: "Play",
    slot: "Core",
    duration: "20–30 min",
    stage: ["Weeks 4-7", "Weeks 8+", "All"],
    energy: ["High", "Ready"],
    gear: "Ball / Outdoor",
    mentorStrengths: ["Sport & Active", "Board & Card Games"],
    menteeInterests: ["Sport & Movement", "Gaming & Tech"],
    challenge: "You have played games before. Now it is your turn to invent one!",
    instructions: "1. Choose 2–3 safe pieces of equipment (soft ball, beanbags, hoops, paper cups, dice). 2. Decide the goal and how players score. 3. Make three simple rules and give the game a name. 4. Play one round together, then keep it or tweak a rule.",
    prompts: {
      easy: "What is the best part of your game?",
      connect: "What makes a game fair?",
      grow: "What can players do when they disagree about a rule?"
    },
    mentorTip: "The child does not need to create a brilliant game. The fun is inventing, testing and changing it together. Use school-approved equipment and spaces.",
    source: "toolkit"
  },
  {
    id: "tk_09",
    title: "Draw It Together",
    theme: "Create & Discover",
    slot: "Core",
    duration: "10–20 min",
    stage: ["Weeks 1-3", "All"],
    energy: ["Flat", "Ready", "All"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making"],
    menteeInterests: ["Art & Building", "Stories & Music", "Animals & Nature"],
    challenge: "Can two people create one picture together without knowing exactly how it will turn out?",
    instructions: "1. One person draws just one thing, then swaps. 2. The other person adds something. 3. Keep swapping until finished—no one is the boss of the picture. 4. Give the masterpiece a name. Level up: draw without talking, 30-second turns, strange creature, or imaginary world.",
    prompts: {
      easy: "What is your favourite part of the picture?",
      connect: "Did the picture turn out how you expected?",
      grow: "What helps when two people have different ideas?"
    },
    mentorTip: "Follow the child’s ideas rather than trying to make the picture look right. Model flexibility when the drawing goes somewhere unexpected.",
    source: "toolkit"
  },
  {
    id: "tk_10",
    title: "Roll a Story",
    theme: "Create & Discover",
    slot: "Core",
    duration: "15–25 min",
    stage: ["Weeks 1-3", "Weeks 4-7", "All"],
    energy: ["Flat", "Ready"],
    gear: "Cards & Games",
    mentorStrengths: ["Stories & Drama", "Board & Card Games"],
    menteeInterests: ["Stories & Music", "Gaming & Tech", "Animals & Nature"],
    challenge: "You are going to make a story together, but the die decides what happens next!",
    instructions: "Take turns rolling a die and adding the matching story part: 1 = Character, 2 = New Place, 3 = Problem, 4 = Helper arrives, 5 = Surprise, 6 = Ending. Start with 'One morning...' or 'Behind the old door...'. You may re-roll once or swap categories.",
    prompts: {
      easy: "Who was your favourite character?",
      connect: "What was the biggest surprise?",
      grow: "What helped your character when things went wrong?"
    },
    mentorTip: "Do not worry about making a sensible story. Follow the child’s humour and imagination. Avoid turning fictional problems into personal questions unless the child introduces that conversation.",
    source: "toolkit"
  },
  {
    id: "tk_11",
    title: "Discover Me",
    theme: "Create & Discover",
    slot: "Core",
    duration: "20–30 min",
    stage: ["Weeks 1-3", "Weeks 4-7"],
    energy: ["Flat", "Ready"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making"],
    menteeInterests: ["Art & Building", "Still Exploring"],
    challenge: "There are lots of things that make you YOU. Make a map of some of them.",
    instructions: "Write your name, nickname, picture or symbol in the middle of a page. Add any branches you want using words, symbols or colours: Things I love, Things I enjoy, Things I am good at, Things I am curious about, Things I would like to try, Things that matter to me.",
    prompts: {
      easy: "Which part of your map was most fun to make?",
      connect: "What is something you would like your mentor to know about you?",
      grow: "Is there something on your map you would like to explore together sometime?"
    },
    mentorTip: "The child chooses what goes on the map. Do not ask the child to fill every section. Follow interests that emerge naturally.",
    source: "toolkit"
  },
  {
    id: "tk_12",
    title: "Interest Radar",
    theme: "Create & Discover",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 1-3", "Weeks 4-7"],
    energy: ["Ready", "Flat"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making", "STEM & Lego"],
    menteeInterests: ["Still Exploring", "Gaming & Tech", "Animals & Nature", "Art & Building"],
    challenge: "What makes you think, 'That sounds interesting'? Discover what you enjoy.",
    instructions: "Rate 14 interest areas (Animals, Art, Building, Tech, Cooking, Helping, Music, Nature, Books, Science, Sport, Acting, Games, Photos) as NOT FOR ME, MAYBE, I LIKE IT, or LOVE IT. Add missing interests, then pick ONE thing to explore together in a future session.",
    prompts: {
      easy: "Which one did you choose LOVE IT for?",
      connect: "What can you happily spend ages doing?",
      grow: "What is something you have never tried but would really like to?"
    },
    mentorTip: "Curiosity is the goal, not finding a future career or talent. Do not steer the child towards interests you think are more worthwhile.",
    source: "toolkit"
  },
  {
    id: "tk_13",
    title: "Friendship Recipe",
    theme: "School & Friends",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Ready", "Flat"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making", "Stories & Drama"],
    menteeInterests: ["Art & Building", "Stories & Music"],
    challenge: "What are the ingredients for a great friendship? Invent a recipe.",
    instructions: "Choose friendship ingredients (Kindness, Fun, Listening, Honesty, Fairness, Trust, Patience, Space). Decide measurements (e.g. '2 cups of fun, 3 giant scoops of kindness'), draw them in a big mixing bowl, and list any ingredients that could spoil a friendship.",
    prompts: {
      easy: "Which ingredient would you add the most of?",
      connect: "Can good friends disagree sometimes?",
      grow: "What can help when friends have an argument?"
    },
    mentorTip: "Keep this mostly about friendship in general. Do not ask the child to name friends or describe personal conflicts. Follow their lead if they choose to share.",
    source: "toolkit"
  },
  {
    id: "tk_14",
    title: "Friendship Traffic Lights",
    theme: "School & Friends",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Ready"],
    gear: "Cards & Games",
    mentorStrengths: ["Board & Card Games"],
    menteeInterests: ["Stories & Music", "Still Exploring"],
    challenge: "Use Green (feels OK), Orange (stop & think), and Red (stop & get help) to sort friendship situations.",
    instructions: "Read sample situations together (e.g. 'A friend wants to play with someone else today', 'Someone listens when you ask them to stop', 'Someone keeps hiding belongings after being asked to stop', 'Someone threatens another person not to tell'). Sort into Green, Orange, or Red.",
    prompts: {
      easy: "Which ones were easiest to choose?",
      connect: "Can the same situation ever change colour?",
      grow: "When is it important to get an adult to help?"
    },
    mentorTip: "There is not always one perfect answer. Ask, 'What makes you think that?' If a child shares a real safety concern, stop, listen calmly and follow safeguarding procedures.",
    source: "toolkit"
  },
  {
    id: "tk_15",
    title: "Friendship Repair Shop",
    theme: "School & Friends",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Ready"],
    gear: "Cards & Games",
    mentorStrengths: ["Stories & Drama", "STEM & Lego"],
    menteeInterests: ["Art & Building", "Stories & Music"],
    challenge: "Something has gone wrong between two friends. Can you work out how they might repair the friendship?",
    instructions: "Pick a fictional repair job (angry over game choice, arguing over whose turn, hurtful joke) and choose from 7 Repair Tools: Calm Down, Listen, Explain without attacking, Real Apology, Fix/Return it, Try Again, or Get Help from a trusted adult.",
    prompts: {
      easy: "Which repair tool would you use first?",
      connect: "What makes an apology a good apology?",
      grow: "What could you do if you try to fix a friendship but the problem keeps happening?"
    },
    mentorTip: "Do not suggest that every friendship must be repaired. Sometimes the healthy next step is getting help, creating space or respecting another person’s boundaries.",
    source: "toolkit"
  },
  {
    id: "tk_16",
    title: "Map Your School Day",
    theme: "School & Friends",
    slot: "Core",
    duration: "20–30 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Flat", "Ready"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making"],
    menteeInterests: ["Art & Building", "Still Exploring"],
    challenge: "Your school day has lots of different parts. Make a map from arriving at school to going home.",
    instructions: "Draw a path from ARRIVING AT SCHOOL to GOING HOME adding classes, recess, lunch, and activities. Mark parts with symbols: STAR (I like this), TICK (OK), QUESTION (not sure), EXCLAMATION (can be tricky). Brainstorm one small thing that could help with a tricky part.",
    prompts: {
      easy: "What is your favourite part of your school day?",
      connect: "Where at school do you feel most comfortable or confident?",
      grow: "What is one part you would like to make a little easier?"
    },
    mentorTip: "This is a conversation activity, not an assessment of the school. Let the child decide how much detail to include. Do not use the map to question them about particular people.",
    source: "toolkit"
  },
  {
    id: "tk_17",
    title: "How Big Is the Problem?",
    theme: "Feelings & Challenges",
    slot: "Core",
    duration: "10–20 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Ready", "Flat"],
    gear: "Cards & Games",
    mentorStrengths: ["Board & Card Games"],
    menteeInterests: ["Gaming & Tech", "Still Exploring"],
    challenge: "Decide whether a situation is a LITTLE DEAL (can handle), MEDIUM DEAL (might need help), or BIG DEAL (need trusted adult).",
    instructions: "Sort fictional situations (forgot pencil, friend plays with someone else, laughed at for wrong answer, someone keeps taking things, someone threatens to hurt you). Remember: a little problem can still create a BIG feeling, and people may view sizes differently.",
    prompts: {
      easy: "Which situation was easiest to choose?",
      connect: "Could the same problem feel different to different people?",
      grow: "How can you tell when it is time to get help from an adult?"
    },
    mentorTip: "Do not focus on getting the correct answer. Ask what makes the child think that. Safety concerns always need appropriate adult help.",
    source: "toolkit"
  },
  {
    id: "tk_18",
    title: "Feelings Thermometer",
    theme: "Feelings & Challenges",
    slot: "Core",
    duration: "10–20 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Ready", "Flat"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making"],
    menteeInterests: ["Art & Building", "Still Exploring"],
    challenge: "Feelings can be tiny, medium, strong or HUGE. Build a thermometer to show how a feeling can grow.",
    instructions: "Pick a feeling (Worried, Angry, Frustrated, Excited, Embarrassed). Describe what it looks like from 1–3 (just starting) up to 10 (very strong). Brainstorm what could help at 2–3, at 5–6, and name a trusted adult who can help at 8–10.",
    prompts: {
      easy: "Which feeling was easiest to imagine?",
      connect: "How might your body tell you a feeling is getting stronger?",
      grow: "What could you do before the feeling reaches 10?"
    },
    mentorTip: "Children experience feelings differently. Do not tell the child what a number should feel like. Focus on noticing signals and finding safe responses.",
    source: "toolkit"
  },
  {
    id: "tk_19",
    title: "Plan A, Plan B, Plan C",
    theme: "Feelings & Challenges",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Ready"],
    gear: "Art & Paper",
    mentorStrengths: ["STEM & Lego", "Stories & Drama"],
    menteeInterests: ["Gaming & Tech", "Art & Building"],
    challenge: "Sometimes your first idea works. Sometimes it does not. Good problem-solvers can try another plan.",
    instructions: "Pick an imaginary challenge (joining a game already started, forgetting class gear, usual partner away). Write or draw Plan A, Plan B, and Plan C. Run each through the Detective Test: Is it SAFE? Is it FAIR? Could it HELP? Include 'Ask someone for help' as an option.",
    prompts: {
      easy: "Which plan would you try first?",
      connect: "Which plan has the best chance of working?",
      grow: "Why is changing your plan different from giving up?"
    },
    mentorTip: "Resist supplying Plan B immediately. Give the child time to generate ideas, even unusual ones, then explore likely consequences together.",
    source: "toolkit"
  },
  {
    id: "tk_20",
    title: "Strengths Shield",
    theme: "Feelings & Challenges",
    slot: "Core",
    duration: "20–30 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Flat", "Ready"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making"],
    menteeInterests: ["Art & Building", "Gaming & Tech", "Stories & Music"],
    challenge: "Create a four-part shield showing strengths that make you YOU, plus a personal motto.",
    instructions: "Divide a shield into four parts: 1) Something I enjoy, 2) Something I am good at, 3) Something I have worked hard to learn, 4) Something I bring to other people. Add a personal symbol in the middle and finish the motto: 'I CAN...'",
    prompts: {
      easy: "Which part of your shield do you like best?",
      connect: "Which strength are you most proud of?",
      grow: "Which strength could help when something gets difficult?"
    },
    mentorTip: "Notice strengths with evidence. Try, 'You kept experimenting when the first idea did not work. I noticed your persistence.'",
    source: "toolkit"
  },
  {
    id: "tk_21",
    title: "5-Senses Reset",
    theme: "Calm & Reset",
    slot: "Wrap-Up",
    duration: "3–5 min",
    stage: ["All"],
    energy: ["High", "Flat", "All"],
    gear: "No Gear",
    mentorStrengths: ["Music & Rhythm"],
    menteeInterests: ["Animals & Nature", "Still Exploring"],
    challenge: "Stop for a moment and notice what is around you right now.",
    instructions: "Do together calmly: Find 5 things you can SEE. Notice 4 things you can FEEL (feet on floor, chair). Listen for 3 things you can HEAR. Notice 2 things you can SMELL (or two smells you like). Take 1 slow breath in and out.",
    prompts: {
      easy: "What was easiest to notice?",
      connect: "Which sense helped you focus the most?",
      grow: "When could taking a short reset be useful?"
    },
    mentorTip: "Do the activity alongside the child. Never insist that a child close their eyes. If any part is uncomfortable or impractical, skip it.",
    source: "toolkit"
  },
  {
    id: "tk_22",
    title: "Finger Breathing",
    theme: "Calm & Reset",
    slot: "Wrap-Up",
    duration: "2–5 min",
    stage: ["All"],
    energy: ["High", "Flat", "All"],
    gear: "No Gear",
    mentorStrengths: ["Art & Making"],
    menteeInterests: ["Art & Building", "Still Exploring"],
    challenge: "Can you slow down your breathing using just your hand?",
    instructions: "Hold one hand open. Use a finger from your other hand to trace around it: breathe IN slowly going UP each finger, breathe OUT slowly going DOWN each finger. Continue all the way around, or trace a hand/shape drawn on paper.",
    prompts: {
      easy: "Was it easy or tricky to trace slowly?",
      connect: "Did you notice anything changing while you slowed down?",
      grow: "Where could you use this when you wanted a quick reset?"
    },
    mentorTip: "Do not tell the child this will make them calm. Different strategies work for different people. Let them decide whether it is useful.",
    source: "toolkit"
  },
  {
    id: "tk_23",
    title: "Push & Release",
    theme: "Calm & Reset",
    slot: "Wrap-Up",
    duration: "3–5 min",
    stage: ["All"],
    energy: ["High", "All"],
    gear: "No Gear",
    mentorStrengths: ["Sport & Active"],
    menteeInterests: ["Sport & Movement"],
    challenge: "Sometimes moving your muscles can help your body reset. Try PUSH & RELEASE.",
    instructions: "Stand facing a strong, clear wall with safe space (or squeeze hands together). Place both hands flat against the wall, push firmly but comfortably while counting slowly to five, then stop pushing and let arms relax. Notice how shoulders and arms feel.",
    prompts: {
      easy: "Which muscles did you notice?",
      connect: "What felt different after you stopped pushing?",
      grow: "When might movement be a useful reset for you?"
    },
    mentorTip: "Check that the location is appropriate. Pushing should be controlled and comfortable, never competitive or painful. Stop if there is discomfort.",
    source: "toolkit"
  },
  {
    id: "tk_24",
    title: "Build Your Calm Toolbox",
    theme: "Calm & Reset",
    slot: "Core",
    duration: "20–30 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Flat", "Ready"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making"],
    menteeInterests: ["Art & Building", "Still Exploring"],
    challenge: "Different things work for different people. Sort tool ideas to discover what might work for YOU.",
    instructions: "Look at 10 tool ideas (Slow breathing, Drawing, Walking, Listening to sounds, Hands-on fidgeting, Counting, Drink of water, Talking, Quiet time, Asking a trusted adult). Sort into HELPS ME, I COULD TRY IT, or NOT FOR ME. Pick one safe strategy to test together.",
    prompts: {
      easy: "Which tool would you choose first?",
      connect: "How can you tell when something is helping you reset?",
      grow: "Who could you talk to when your own tools are not enough?"
    },
    mentorTip: "This is not a prescribed calming plan. Help the child experiment and notice what works. Follow normal school and program procedures if support beyond mentoring is needed.",
    source: "toolkit"
  },

  // ==========================================
  // COLLECTION 2: ACTIVITIES 25–48
  // ==========================================
  {
    id: "tk_25",
    title: "Mystery Object Stories",
    theme: "Connect",
    slot: "Connect",
    duration: "10–15 min",
    stage: ["Weeks 1-3", "Weeks 4-7", "All"],
    energy: ["Flat", "Ready", "All"],
    gear: "No Gear",
    mentorStrengths: ["Stories & Drama"],
    menteeInterests: ["Still Exploring", "Stories & Music"],
    challenge: "What's hiding in the mystery bag? Pick an object and invent an amazing story about it!",
    instructions: "1. Close your eyes and pick an everyday object from a mystery bag. 2. Look at it carefully and invent a story about where it came from. 3. Your mentor adds something unexpected to the story. 4. Keep taking turns until you reach a funny or surprising ending. Level up: tell it as a mystery, comedy, space adventure, or superhero story.",
    prompts: {
      easy: "What was the funniest part of your story?",
      connect: "Do you have an object that's special to you?",
      grow: "What helped you think of new ideas?"
    },
    mentorTip: "Choose safe, familiar objects. Encourage imagination rather than correcting details. Let the child decide whether to share anything personal.",
    source: "toolkit"
  },
  {
    id: "tk_26",
    title: "Guess My Top Three",
    theme: "Connect",
    slot: "Connect",
    duration: "10–15 min",
    stage: ["Weeks 1-3", "All"],
    energy: ["Flat", "Ready", "All"],
    gear: "Art & Paper",
    mentorStrengths: ["Stories & Drama", "Board & Card Games"],
    menteeInterests: ["Still Exploring", "Animals & Nature", "Gaming & Tech"],
    challenge: "Can you guess your mentor's favourite things? Can your mentor guess yours?",
    instructions: "1. Choose a category (favourite foods, animals, games, places, activities, or things you'd love to try). 2. Secretly write or draw your top three. 3. Your mentor guesses what you chose, then reveal your answers. 4. Swap roles! Bonus: try guessing the exact order.",
    prompts: {
      easy: "Which answer surprised you?",
      connect: "What did you discover about each other?",
      grow: "What's something new you'd like to try together?"
    },
    mentorTip: "Make your own guesses and share your preferences. The goal is mutual discovery, not testing how well you know the child.",
    source: "toolkit"
  },
  {
    id: "tk_27",
    title: "The Silly Interview",
    theme: "Connect",
    slot: "Connect",
    duration: "10–20 min",
    stage: ["Weeks 1-3", "All"],
    energy: ["Ready", "High", "All"],
    gear: "No Gear",
    mentorStrengths: ["Stories & Drama"],
    menteeInterests: ["Stories & Music", "Still Exploring"],
    challenge: "You're a famous interviewer! Your mission is to ask the world's most ridiculous questions.",
    instructions: "1. Pretend you're hosting a TV show and invent a name for your show. 2. Interview your mentor with funny questions (e.g. 'If you were a vegetable, what would you be?', 'What animal would make the worst teacher?', 'If your shoes could talk, what would they say?'). 3. Invent your own questions, then swap roles.",
    prompts: {
      easy: "Which answer made you laugh?",
      connect: "What's something surprising about you?",
      grow: "What makes someone a good listener?"
    },
    mentorTip: "Be playful and willing to look silly. Keep questions light. Children may skip any question.",
    source: "toolkit"
  },
  {
    id: "tk_28",
    title: "Our Amazing Adventure",
    theme: "Connect",
    slot: "Connect",
    duration: "15–20 min",
    stage: ["Weeks 1-3", "Weeks 4-7", "All"],
    energy: ["Flat", "Ready", "All"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making", "Stories & Drama"],
    menteeInterests: ["Art & Building", "Animals & Nature", "Stories & Music"],
    challenge: "You and your mentor are going on an imaginary adventure! Where will you go?",
    instructions: "1. Choose somewhere amazing to visit (another planet, secret island, bottom of the ocean, dinosaur jungle, cloud castle, or somewhere you invent). 2. Decide how you'll travel there and pack five unusual things. 3. Imagine three surprises along the way and draw a map of your adventure.",
    prompts: {
      easy: "What would be the funniest thing to pack?",
      connect: "Where would you love to visit one day?",
      grow: "How would we solve a problem during our adventure?"
    },
    mentorTip: "Build the adventure together. Follow the child's imagination rather than making the story realistic.",
    source: "toolkit"
  },
  {
    id: "tk_29",
    title: "Secret Mission Challenge",
    theme: "Play",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 1-3", "Weeks 4-7", "All"],
    energy: ["High", "Flat", "All"],
    gear: "STEM & Lego",
    mentorStrengths: ["STEM & Lego", "Sport & Active"],
    menteeInterests: ["Art & Building", "Gaming & Tech", "Sport & Movement"],
    challenge: "You've been given a secret mission! Can you complete it?",
    instructions: "1. Pick a mission: move a paper ball across the table without touching it, build a bridge using six pieces of paper, move a beanbag without hands, balance five objects in an unusual way, or invent your own mission. 2. Gather simple materials, test your plan, and tweak it if it doesn't work yet.",
    prompts: {
      easy: "Which mission was the most fun?",
      connect: "What was the trickiest part?",
      grow: "What helped you find another solution?"
    },
    mentorTip: "Encourage experimentation. Use only safe, school-approved materials and allow children to modify missions.",
    source: "toolkit"
  },
  {
    id: "tk_30",
    title: "The Floor Is Lava!",
    theme: "Play",
    slot: "Core",
    duration: "10–20 min",
    stage: ["Weeks 1-3", "All"],
    energy: ["High", "All"],
    gear: "Ball / Outdoor",
    mentorStrengths: ["Sport & Active"],
    menteeInterests: ["Sport & Movement", "Gaming & Tech"],
    challenge: "The floor has turned into lava! Can you reach the other side safely?",
    instructions: "1. Place safe paper markers or approved floor spots between a start and finish line. 2. Plan your route and move between spots without touching the floor. 3. Level up by using fewer spots, taking a new route, or helping your mentor across. Alternative: create a tabletop lava challenge with counters and paper squares.",
    prompts: {
      easy: "Which part was hardest?",
      connect: "What was your plan?",
      grow: "What did you change when your first idea didn't work?"
    },
    mentorTip: "Use only approved floor space. No jumping between furniture, climbing or unsafe balancing. Offer a seated or tabletop version.",
    source: "toolkit"
  },
  {
    id: "tk_31",
    title: "One-Minute Olympics",
    theme: "Play",
    slot: "Core",
    duration: "15–25 min",
    stage: ["All"],
    energy: ["High", "Ready", "All"],
    gear: "Ball / Outdoor",
    mentorStrengths: ["Sport & Active", "Board & Card Games"],
    menteeInterests: ["Sport & Movement", "Gaming & Tech"],
    challenge: "Welcome to the One-Minute Olympics! Can you invent and complete some amazing events?",
    instructions: "1. Choose three events (paper-ball target toss, cup-stacking, pencil-balancing, paper aeroplane folding, longest paper chain, or your own event). 2. Decide the rules and set a timer for one minute. 3. Take turns trying each event, then invent funny awards like Most Creative Attempt or Best Teamwork.",
    prompts: {
      easy: "Which event should become a real Olympic sport?",
      connect: "What makes a competition fun?",
      grow: "How can we encourage someone who doesn't win?"
    },
    mentorTip: "Make participation and enjoyment more important than winning. Avoid comparing the child's performance with others.",
    source: "toolkit"
  },
  {
    id: "tk_32",
    title: "Back-to-Back Builders",
    theme: "Play",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 4-7", "Weeks 8+", "All"],
    energy: ["Flat", "Ready"],
    gear: "STEM & Lego",
    mentorStrengths: ["STEM & Lego"],
    menteeInterests: ["Art & Building", "Gaming & Tech"],
    challenge: "Can you build something without seeing the instructions?",
    instructions: "1. Sit back-to-back with matching LEGO pieces or blocks. 2. One person builds a small model and describes how to build it step by step without showing it. 3. The other person tries to copy it from the instructions alone. 4. Compare your models and swap roles.",
    prompts: {
      easy: "How close were your models?",
      connect: "Which instructions helped most?",
      grow: "What makes someone a good listener?"
    },
    mentorTip: "Use simple models first. Encourage clear communication and patient listening. Celebrate misunderstandings as opportunities to improve.",
    source: "toolkit"
  },
  {
    id: "tk_33",
    title: "Invent Something Ridiculous",
    theme: "Create & Discover",
    slot: "Core",
    duration: "20–30 min",
    stage: ["Weeks 1-3", "Weeks 4-7", "All"],
    energy: ["Flat", "Ready", "All"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making", "STEM & Lego"],
    menteeInterests: ["Art & Building", "Gaming & Tech"],
    challenge: "Invent something nobody knew they needed! The stranger, the better.",
    instructions: "1. Think of a silly everyday problem (e.g. shoes that make breakfast, a backpack that finds lost homework, or a dog-bark translator). 2. Invent and draw a machine to solve it. 3. Give your invention a name and explain its funniest feature and how it works.",
    prompts: {
      easy: "What's the silliest part of your invention?",
      connect: "What everyday problem would you love to solve?",
      grow: "How could you improve your invention?"
    },
    mentorTip: "Encourage imagination rather than judging whether the invention is possible. Let the child explain their ideas.",
    source: "toolkit"
  },
  {
    id: "tk_34",
    title: "The Curiosity Challenge",
    theme: "Create & Discover",
    slot: "Core",
    duration: "15–25 min",
    stage: ["Weeks 1-3", "Weeks 4-7", "All"],
    energy: ["Ready", "Flat"],
    gear: "Art & Paper",
    mentorStrengths: ["STEM & Lego", "Stories & Drama"],
    menteeInterests: ["Animals & Nature", "Gaming & Tech", "Still Exploring"],
    challenge: "How many interesting questions can you invent?",
    instructions: "1. Think of a topic you're curious about and write or draw as many 'Why does...?', 'What would happen if...?', or 'I wonder whether...?' questions as possible. 2. Choose your top three favourites. 3. Pick one question together and brainstorm how you could investigate or find an answer.",
    prompts: {
      easy: "Which question is the strangest?",
      connect: "What have you always wondered about?",
      grow: "What could you do when you don't know an answer?"
    },
    mentorTip: "Curiosity matters more than knowing the answer. It's fine to say, “I don't know. How could we find out?”",
    source: "toolkit"
  },
  {
    id: "tk_35",
    title: "Create a Comic Hero",
    theme: "Create & Discover",
    slot: "Core",
    duration: "20–30 min",
    stage: ["Weeks 1-3", "Weeks 4-7", "All"],
    energy: ["Flat", "Ready"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making", "Stories & Drama"],
    menteeInterests: ["Art & Building", "Stories & Music", "Gaming & Tech"],
    challenge: "Create a superhero nobody has ever seen before!",
    instructions: "1. Invent your hero's name, special ability, and something they find tricky. 2. Create a big problem they must solve and decide who helps them. 3. Draw a four-box comic strip: The Beginning, The Problem, The Challenge, and The Ending.",
    prompts: {
      easy: "What's your hero's funniest power?",
      connect: "What makes someone a hero?",
      grow: "Can someone be brave and scared at the same time?"
    },
    mentorTip: "Keep the story fictional. Don't turn the hero's problems into questions about the child's personal experiences.",
    source: "toolkit"
  },
  {
    id: "tk_36",
    title: "My Adventure Passport",
    theme: "Create & Discover",
    slot: "Core",
    duration: "20–30 min",
    stage: ["Weeks 1-3", "Weeks 4-7"],
    energy: ["Flat", "Ready"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making"],
    menteeInterests: ["Art & Building", "Still Exploring"],
    challenge: "Create a passport for amazing things you'd love to try!",
    instructions: "1. Fold paper into a small booklet and design your passport cover. 2. Choose adventures you'd like to try (learn a new skill, make something, teach someone, solve a tricky problem) and give each its own page. 3. Add a stamp, drawing, or sticker whenever you try one across sessions.",
    prompts: {
      easy: "Which adventure sounds most exciting?",
      connect: "What's something you've always wanted to try?",
      grow: "What's one small step you could take?"
    },
    mentorTip: "Celebrate trying, not just succeeding. The passport can be revisited across mentoring sessions. Follow school procedures for storing or taking home personal work.",
    source: "toolkit"
  },
  {
    id: "tk_37",
    title: "Join the Game",
    theme: "School & Friends",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Ready"],
    gear: "Cards & Games",
    mentorStrengths: ["Stories & Drama", "Board & Card Games"],
    menteeInterests: ["Sport & Movement", "Still Exploring"],
    challenge: "Imagine some children are playing a game. How could someone join in?",
    instructions: "1. Choose an imaginary playground game and imagine someone wants to join. 2. Think of three friendly ways they could ask (e.g. 'Can I join the next round?', 'Do you need another player?'). 3. Practise one together and brainstorm backup options if the answer is no.",
    prompts: {
      easy: "Which game would you choose?",
      connect: "What makes it easier to join a group?",
      grow: "What could someone do if their first idea doesn't work?"
    },
    mentorTip: "Practise with fictional situations. Don't suggest that repeated exclusion is the child's fault or that they must keep approaching an unwelcoming group.",
    source: "toolkit"
  },
  {
    id: "tk_38",
    title: "The Fairness Detective",
    theme: "School & Friends",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Ready"],
    gear: "Cards & Games",
    mentorStrengths: ["Board & Card Games"],
    menteeInterests: ["Gaming & Tech", "Still Exploring"],
    challenge: "You're a fairness detective! Can you find a fair solution?",
    instructions: "1. Pick a fictional case (two people want the same toy, someone waited longer for a turn, one person needs extra help, players have different abilities, or two friends disagree about rules). 2. Consider what each person wants, invent two solutions, and explain which seems fairest.",
    prompts: {
      easy: "Which case was easiest?",
      connect: "Does fair always mean everyone gets exactly the same thing?",
      grow: "How can people disagree respectfully?"
    },
    mentorTip: "Encourage perspective-taking. Fairness sometimes means different people need different kinds of support.",
    source: "toolkit"
  },
  {
    id: "tk_39",
    title: "Friendship Superpowers",
    theme: "School & Friends",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Ready", "Flat"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making", "Stories & Drama"],
    menteeInterests: ["Art & Building", "Stories & Music"],
    challenge: "Create a team of friendship superheroes!",
    instructions: "1. Choose three friendship powers (Listening, Encouraging, Including others, Being honest, Forgiving, Respecting boundaries, Asking for help). 2. Invent a superhero and name for each power. 3. Create an imaginary friendship problem and decide which heroes could team up to help.",
    prompts: {
      easy: "Which superhero has the funniest name?",
      connect: "Which friendship power is most useful?",
      grow: "How could someone use that power at school?"
    },
    mentorTip: "Focus on positive friendship skills. Reinforce that respecting boundaries and getting adult help can be just as important as kindness or forgiveness.",
    source: "toolkit"
  },
  {
    id: "tk_40",
    title: "The Words We Choose",
    theme: "School & Friends",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Ready"],
    gear: "Cards & Games",
    mentorStrengths: ["Stories & Drama"],
    menteeInterests: ["Stories & Music", "Still Exploring"],
    challenge: "Can you say something in a way that's clear AND respectful?",
    instructions: "1. Pick an unhelpful phrase ('That's stupid!', 'You're doing it wrong!', 'Go away!', 'It's not fair!'). 2. Think about how those words might affect others. 3. Invent a clearer, more respectful way to say the same message and practise saying it together.",
    prompts: {
      easy: "Which phrase was hardest to change?",
      connect: "Can people disagree without being unkind?",
      grow: "How can you speak up when something isn't OK?"
    },
    mentorTip: "Assertive communication is valuable, but children are not responsible for managing threatening or unsafe behaviour through polite words. Encourage seeking adult help when needed.",
    source: "toolkit"
  },
  {
    id: "tk_41",
    title: "The Worry Backpack",
    theme: "Feelings & Challenges",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Flat", "Ready"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making"],
    menteeInterests: ["Art & Building", "Still Exploring"],
    challenge: "Imagine someone carrying a backpack full of worries. What might be inside?",
    instructions: "1. Draw a large backpack for an imaginary character. 2. Write or draw fictional worries inside (a difficult test, making a mistake, trying something new, speaking in front of others). 3. Around the outside, add ideas that could make the backpack feel lighter.",
    prompts: {
      easy: "What would you put in a backpack for a fun adventure?",
      connect: "What could help the imaginary character?",
      grow: "Who could the character ask for help?"
    },
    mentorTip: "Keep the activity about a fictional character unless the child chooses otherwise. Don't ask children to list their personal worries.",
    source: "toolkit"
  },
  {
    id: "tk_42",
    title: "The Courage Ladder",
    theme: "Feelings & Challenges",
    slot: "Core",
    duration: "20–25 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Ready", "Flat"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making", "STEM & Lego"],
    menteeInterests: ["Art & Building", "Sport & Movement"],
    challenge: "Help an imaginary character do something brave!",
    instructions: "1. Invent a character and pick a challenge they want to try (learning to swim, joining a new club, speaking to a group, learning a tricky skill). 2. Draw a five-step ladder with the big goal at Step 5 and an easy first step at Step 1. 3. Fill in Steps 2–4 and name who could help.",
    prompts: {
      easy: "Which challenge did you choose?",
      connect: "Does being brave mean never feeling scared?",
      grow: "Why might small steps make a challenge easier?"
    },
    mentorTip: "Use imaginary situations. Don't pressure children to confront real fears or take risks. Emphasise choice, preparation and appropriate support.",
    source: "toolkit"
  },
  {
    id: "tk_43",
    title: "Mistake Museum",
    theme: "Feelings & Challenges",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 1-3", "Weeks 4-7", "Weeks 8+", "All"],
    energy: ["Flat", "Ready", "All"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making", "Stories & Drama"],
    menteeInterests: ["Art & Building", "Gaming & Tech"],
    challenge: "Welcome to the world's strangest museum! Every exhibit is a mistake.",
    instructions: "1. Invent a funny fictional mistake (a cake that turned into a pancake, a bicycle with square wheels, a robot that walks backwards). 2. Draw it as a museum exhibit with a ridiculous name. 3. Write an exhibit label explaining what went wrong, what someone could learn, and what to try next.",
    prompts: {
      easy: "Which mistake is the funniest?",
      connect: "Can mistakes sometimes be useful?",
      grow: "What makes it easier to try again?"
    },
    mentorTip: "Keep mistakes funny and fictional. Avoid asking children to reveal embarrassing experiences. Model that learning often involves experimenting and trying again.",
    source: "toolkit"
  },
  {
    id: "tk_44",
    title: "Choice Detective",
    theme: "Feelings & Challenges",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Ready"],
    gear: "Cards & Games",
    mentorStrengths: ["Board & Card Games"],
    menteeInterests: ["Gaming & Tech", "Still Exploring"],
    challenge: "A character has a tricky choice to make. Can you help them think it through?",
    instructions: "1. Pick a fictional case (afraid to tell the truth after a mistake, friends pressuring someone, wanting to join a new activity, two friends disagreeing). 2. Brainstorm two or three choices and what might happen next. 3. Decide which choice is safest and most helpful, and who could help.",
    prompts: {
      easy: "Which case was most interesting?",
      connect: "Why are some choices difficult?",
      grow: "Can two different choices both be reasonable?"
    },
    mentorTip: "Help the child explore consequences rather than supplying every answer. Reinforce that unsafe situations require appropriate adult help.",
    source: "toolkit"
  },
  {
    id: "tk_45",
    title: "Sound Detective",
    theme: "Calm & Reset",
    slot: "Wrap-Up",
    duration: "5–10 min",
    stage: ["All"],
    energy: ["High", "Flat", "All"],
    gear: "Art & Paper",
    mentorStrengths: ["Music & Rhythm"],
    menteeInterests: ["Animals & Nature", "Still Exploring"],
    challenge: "How many sounds can you discover?",
    instructions: "1. Sit somewhere comfortable and listen quietly for one minute (eyes open is fine). 2. Draw yourself in the middle of a page and map the sounds you noticed around you. 3. Compare discoveries with your mentor, then try again to spot the quietest or furthest sound.",
    prompts: {
      easy: "What was the strangest sound?",
      connect: "Was listening quietly easy or tricky?",
      grow: "When might stopping to notice things be helpful?"
    },
    mentorTip: "Keep the activity short and comfortable. Children can listen with eyes open. Don't insist on silence if it causes discomfort.",
    source: "toolkit"
  },
  {
    id: "tk_46",
    title: "Slow-Motion Challenge",
    theme: "Calm & Reset",
    slot: "Wrap-Up",
    duration: "5–10 min",
    stage: ["All"],
    energy: ["High", "All"],
    gear: "No Gear",
    mentorStrengths: ["Sport & Active", "Stories & Drama"],
    menteeInterests: ["Sport & Movement", "Still Exploring"],
    challenge: "Can you move in SUPER SLOW MOTION?",
    instructions: "1. Choose a simple movement (walking, moving your arms, pretending to throw a ball, picking up a pencil, or making a funny face). 2. Do it as slowly as possible and notice which muscles you're using. 3. Try moving normally again, then swap turns with your mentor.",
    prompts: {
      easy: "Which movement was funniest?",
      connect: "Which movement was hardest to slow down?",
      grow: "When might slowing down help you focus?"
    },
    mentorTip: "Offer seated alternatives and allow children to choose comfortable movements. This is a playful attention activity, not a requirement to become calm.",
    source: "toolkit"
  },
  {
    id: "tk_47",
    title: "Pattern Power",
    theme: "Calm & Reset",
    slot: "Wrap-Up",
    duration: "10–20 min",
    stage: ["Weeks 1-3", "Weeks 4-7", "All"],
    energy: ["Flat", "Ready", "All"],
    gear: "STEM & Lego",
    mentorStrengths: ["STEM & Lego", "Art & Making"],
    menteeInterests: ["Art & Building", "Gaming & Tech"],
    challenge: "Can you create a pattern that keeps going?",
    instructions: "1. Choose pencils, blocks, or counters and make a simple repeating pattern (shapes, colours, lines, or numbers). 2. Ask your mentor to continue it. 3. Make a harder pattern and swap roles. Super challenge: create a pattern your mentor finds tricky to solve!",
    prompts: {
      easy: "Which pattern looks the most interesting?",
      connect: "What helped you spot the pattern?",
      grow: "Did repeating something help you focus?"
    },
    mentorTip: "Let the child choose the difficulty. The purpose is enjoyable, focused attention rather than completing a maths task.",
    source: "toolkit"
  },
  {
    id: "tk_48",
    title: "My Reset Menu",
    theme: "Calm & Reset",
    slot: "Core",
    duration: "15–20 min",
    stage: ["Weeks 4-7", "Weeks 8+"],
    energy: ["Flat", "Ready"],
    gear: "Art & Paper",
    mentorStrengths: ["Art & Making"],
    menteeInterests: ["Art & Building", "Still Exploring"],
    challenge: "Create your own menu of things you enjoy doing when you need a break!",
    instructions: "1. Sort break ideas by how long they take: Quick Bites (~1 min: stretching, slow breathing, water, window look), Main Courses (5–10 min: drawing, walking, puzzle, reading, quiet game), and Special Treats (longer: playing outside, talking, making something). 2. Add your favourites, decorate your menu, and pick one to try.",
    prompts: {
      easy: "What would you choose from your menu today?",
      connect: "Which activities help you feel settled?",
      grow: "What could you do when you need a break but don't have much time?"
    },
    mentorTip: "Let the child decide what works for them. Don't assume that quiet activities are always better than movement. Encourage safe, practical choices.",
    source: "toolkit"
  },
  {
    id: "tk_49",
    title: "Funny & Random",
    theme: "Connect",
    slot: "Connect",
    duration: "5–15 min",
    stage: ["Weeks 1-3", "Weeks 4-7", "Weeks 8+", "All"],
    energy: ["Flat", "Ready", "High", "All"],
    gear: "Cards & Games",
    mentorStrengths: ["Board & Card Games", "Stories & Drama"],
    menteeInterests: ["Still Exploring", "Stories & Music", "Gaming & Tech"],
    challenge: "Pick a card. Answer the ridiculous question. Try not to laugh!",
    instructions: "1. Choose a question card (or pick without looking for Surprise Me!). 2. Read the question and give your answer—explain your choice if you want, or pass and pick another. 3. Let your mentor answer too. Bonus rules: Double Trouble (both answer), Change It (make the question even sillier), or Surprise Me!",
    prompts: {
      easy: "Which question was the most ridiculous?",
      connect: "Did we have similar answers or completely different ones?",
      grow: "Can you invent an even sillier question for next time?"
    },
    mentorTip: "The purpose is laughter and connection. Don't turn every funny answer into a serious conversation. Sometimes the best mentoring moment is simply laughing together.",
    source: "toolkit"
  }
];

// ==========================================
// TRICKY SITUATIONS DECK (Collection 1: 1-12 | Collection 2: 13-22)
// ==========================================
const TRICKY_SITUATIONS = [
  { id: 1, text: "Someone changes the rules because they are losing." },
  { id: 2, text: "Your friend wants to play with somebody else today." },
  { id: 3, text: "Someone laughs when another child makes a mistake." },
  { id: 4, text: "A group says a child cannot join their game." },
  { id: 5, text: "Someone repeatedly takes another child’s belongings." },
  { id: 6, text: "Two friends want the same seat." },
  { id: 7, text: "You accidentally hurt someone’s feelings." },
  { id: 8, text: "Someone sends an unkind message during an online game." },
  { id: 9, text: "You see a child sitting alone." },
  { id: 10, text: "You ask someone to stop, but the behaviour continues." },
  { id: 11, text: "You are worried you will get into trouble for telling the truth." },
  { id: 12, text: "You are stuck on schoolwork and feel embarrassed about asking for help." },
  { id: 13, text: "You're playing a game and someone keeps changing the rules. What could you do?" },
  { id: 14, text: "Two friends invite you to different activities at the same time. How could you decide?" },
  { id: 15, text: "Someone tells a joke about another child. Everyone laughs, but that child doesn't. What could you do?" },
  { id: 16, text: "You're working in a group, but one person wants to make every decision. What could you try?" },
  { id: 17, text: "You accidentally break something that belongs to someone else. What could you do next?" },
  { id: 18, text: "Your friend wants you to keep a secret that might mean someone gets hurt. What should you do?" },
  { id: 19, text: "Someone new joins your class and doesn't know anyone. How could you help them feel welcome?" },
  { id: 20, text: "You try something new and other children seem much better at it. What could help you keep going?" },
  { id: 21, text: "A friend wants you to join in something you know is against the rules. What choices do you have?" },
  { id: 22, text: "You've asked someone to stop doing something that bothers you, but they keep doing it. What could you do next?" }
];

// ==========================================
// DISCOVER ME PROMPT CARDS (Collection 1: dm_1-dm_16 | Collection 2: dm_17-dm_26)
// ==========================================
const DISCOVER_ME_CARDS = [
  { id: "dm_1", category: "Light", text: "Something I could talk about for ages..." },
  { id: "dm_2", category: "Light", text: "Something that always makes me laugh..." },
  { id: "dm_3", category: "Light", text: "Something I would love to try..." },
  { id: "dm_4", category: "Light", text: "If I could become amazing at one thing..." },
  { id: "dm_5", category: "Discover", text: "Something I am better at than I think..." },
  { id: "dm_6", category: "Discover", text: "Something other people ask me for help with..." },
  { id: "dm_7", category: "Discover", text: "Something that is important to me..." },
  { id: "dm_8", category: "Discover", text: "Something I have worked hard to learn..." },
  { id: "dm_9", category: "Dream", text: "One adventure I would love to have..." },
  { id: "dm_10", category: "Dream", text: "Something I would like to make..." },
  { id: "dm_11", category: "Dream", text: "Something I would like to change..." },
  { id: "dm_12", category: "Dream", text: "Someone I would like to help..." },
  { id: "dm_13", category: "Grow", text: "Something I want to get better at..." },
  { id: "dm_14", category: "Grow", text: "Something that feels hard right now..." },
  { id: "dm_15", category: "Grow", text: "One tiny step I could try..." },
  { id: "dm_16", category: "Grow", text: "Someone who could help me..." },
  { id: "dm_17", category: "Light", text: "What's something you could talk about for an entire hour?" },
  { id: "dm_18", category: "Light", text: "What's something that always makes you smile?" },
  { id: "dm_19", category: "Light", text: "If you could become an expert at any game or hobby, what would you choose?" },
  { id: "dm_20", category: "Discover", text: "What's something you're good at that people might not know about?" },
  { id: "dm_21", category: "Discover", text: "What's something you've learned that was difficult at first?" },
  { id: "dm_22", category: "Discover", text: "What is something you really enjoy doing with other people?" },
  { id: "dm_23", category: "Dream", text: "If you could invent something to make the world better, what would it be?" },
  { id: "dm_24", category: "Dream", text: "What's an adventure you'd love to have one day?" },
  { id: "dm_25", category: "Grow", text: "What's something you'd like to be brave enough to try?" },
  { id: "dm_26", category: "Grow", text: "What's something you'd love to learn how to do?" }
];

// ==========================================
// FUNNY & RANDOM CARD DECK
// ==========================================
const FUNNY_RANDOM_CARDS = [
  // Category 1: Totally Ridiculous (20 cards)
  { id: "fr_01", category: "Totally Ridiculous", text: "If you could talk to one type of insect, which would you choose and what would you ask?" },
  { id: "fr_02", category: "Totally Ridiculous", text: "If you had a clone, what silly competition would you challenge them to?" },
  { id: "fr_03", category: "Totally Ridiculous", text: "If music played whenever you entered a room, what song would be funniest?" },
  { id: "fr_04", category: "Totally Ridiculous", text: "If you had to hide a giraffe for a day, where would you put it?" },
  { id: "fr_05", category: "Totally Ridiculous", text: "If your bedroom became a spaceship, what three things would you take and why?" },
  { id: "fr_06", category: "Totally Ridiculous", text: "If you entered a talent show tomorrow, what ridiculous talent would you perform?" },
  { id: "fr_07", category: "Totally Ridiculous", text: "If you had to wear one costume every day, which would you choose?" },
  { id: "fr_08", category: "Totally Ridiculous", text: "If your shoes could talk, what would they complain about?" },
  { id: "fr_09", category: "Totally Ridiculous", text: "If you could replace the school bell with any sound, what would you choose?" },
  { id: "fr_10", category: "Totally Ridiculous", text: "If you woke up tomorrow and your bed could fly, where would you go first?" },
  { id: "fr_11", category: "Totally Ridiculous", text: "If you had a pet cloud, what would you name it?" },
  { id: "fr_12", category: "Totally Ridiculous", text: "If you could make one vegetable illegal for a day, which would you choose?" },
  { id: "fr_13", category: "Totally Ridiculous", text: "If your shadow suddenly started doing its own thing, what would it do?" },
  { id: "fr_14", category: "Totally Ridiculous", text: "If you could turn any boring job into an Olympic sport, what would it be?" },
  { id: "fr_15", category: "Totally Ridiculous", text: "If your teacher turned into an animal for one day, which animal would be funniest?" },
  { id: "fr_16", category: "Totally Ridiculous", text: "If you could invent a new flavour of ice cream, what would it taste like?" },
  { id: "fr_17", category: "Totally Ridiculous", text: "If your backpack had a secret superpower, what would it be?" },
  { id: "fr_18", category: "Totally Ridiculous", text: "If your belly button was a button, what silly thing would happen when you pressed it?" },
  { id: "fr_19", category: "Totally Ridiculous", text: "If you could take your ears off for a day, where would you leave them?" },
  { id: "fr_20", category: "Totally Ridiculous", text: "If your nose could smell trouble before it happened, what would trouble smell like?" },

  // Category 2: Animal Madness (11 cards)
  { id: "fr_21", category: "Animal Madness", text: "If animals could talk, which animal would be the rudest?" },
  { id: "fr_22", category: "Animal Madness", text: "If you could combine two animals to create a brand-new pet, what would you make and name it?" },
  { id: "fr_23", category: "Animal Madness", text: "What do you think dogs are actually barking about when they bark at nothing?" },
  { id: "fr_24", category: "Animal Madness", text: "If wombats ran your school for a day, what new rules would they make?" },
  { id: "fr_25", category: "Animal Madness", text: "If you could give any animal a human job, which animal would do the funniest job?" },
  { id: "fr_26", category: "Animal Madness", text: "What animal would be the worst to have as a roommate and why?" },
  { id: "fr_27", category: "Animal Madness", text: "If penguins could fly, where do you think they would go on holiday?" },
  { id: "fr_28", category: "Animal Madness", text: "If you had to teach a goldfish a trick, what trick would you try?" },
  { id: "fr_29", category: "Animal Madness", text: "Which animal do you think is secretly the smartest and is just pretending not to be?" },
  { id: "fr_30", category: "Animal Madness", text: "If a duck walked into your classroom right now, what do you think it would want?" },
  { id: "fr_31", category: "Animal Madness", text: "If you could swap lives with any zoo animal for a weekend, which one would you pick?" },

  // Category 3: Weird & Wonderful (17 cards)
  { id: "fr_32", category: "Weird & Wonderful", text: "If you had a third arm, where would you put it and what would you use it for?" },
  { id: "fr_33", category: "Weird & Wonderful", text: "If one hand had to become a kitchen tool, which tool would you choose?" },
  { id: "fr_34", category: "Weird & Wonderful", text: "If your hair grew as food, what food would you choose?" },
  { id: "fr_35", category: "Weird & Wonderful", text: "If you had a tail that could pick things up, what would you use it for?" },
  { id: "fr_36", category: "Weird & Wonderful", text: "If your knees could talk, what would they complain about?" },
  { id: "fr_37", category: "Weird & Wonderful", text: "If your ears and nose swapped places, what would be the funniest problem?" },
  { id: "fr_38", category: "Weird & Wonderful", text: "If you sneezed bubbles, what colour would they be?" },
  { id: "fr_39", category: "Weird & Wonderful", text: "If your elbows could bend backwards, what silly thing would you do first?" },
  { id: "fr_40", category: "Weird & Wonderful", text: "If your eyebrows had minds of their own, what would they do when you're surprised?" },
  { id: "fr_41", category: "Weird & Wonderful", text: "If you had glow-in-the-dark fingernails, how would you use them?" },
  { id: "fr_42", category: "Weird & Wonderful", text: "If your hiccups made a musical instrument sound, which instrument would be funniest?" },
  { id: "fr_43", category: "Weird & Wonderful", text: "If you could stretch your neck like a giraffe, how would you use that power?" },
  { id: "fr_44", category: "Weird & Wonderful", text: "If your footprints left behind tiny flowers or glitter, which would you pick?" },
  { id: "fr_45", category: "Weird & Wonderful", text: "If your teeth changed colour depending on your mood, what colour would they be right now?" },
  { id: "fr_46", category: "Weird & Wonderful", text: "If you could bounce like a rubber ball whenever you jumped, where would you go?" },
  { id: "fr_47", category: "Weird & Wonderful", text: "If your tongue was as long as a frog's, what would you grab with it?" },
  { id: "fr_48", category: "Weird & Wonderful", text: "If you could change the colour of your skin like a chameleon, when would you use it?" },

  // Category 4: Would You Rather? (28 cards)
  { id: "fr_49", category: "Would You Rather?", text: "Would you rather wear a suit of armour to school or wear a superhero costume to the supermarket?" },
  { id: "fr_50", category: "Would You Rather?", text: "Would you rather have a talking backpack that tells jokes or shoes that sing whenever you walk?" },
  { id: "fr_51", category: "Would You Rather?", text: "Would you rather live in a house where every floor is a trampoline or every hallway is a slide?" },
  { id: "fr_52", category: "Would You Rather?", text: "Would you rather have theme music whenever you enter a room or a laugh track whenever you make a mistake?" },
  { id: "fr_53", category: "Would You Rather?", text: "Would you rather travel everywhere on a pogo stick or in a giant hamster ball?" },
  { id: "fr_54", category: "Would You Rather?", text: "Would you rather have a clone who copies everything you do or an invisible friend who keeps stealing your snacks?" },
  { id: "fr_55", category: "Would You Rather?", text: "Would you rather have every traffic light turn red when you arrive or every queue you join suddenly stop moving?" },
  { id: "fr_56", category: "Would You Rather?", text: "Would you rather live in a world where everyone sings instead of talking or everyone dances instead of walking?" },
  { id: "fr_57", category: "Would You Rather?", text: "Would you rather have a hamster the size of a rhino or a rhino the size of a hamster?" },
  { id: "fr_58", category: "Would You Rather?", text: "Would you rather be chased by one giant duck or 100 tiny horses?" },
  { id: "fr_59", category: "Would You Rather?", text: "Would you rather have a pet T-Rex the size of a dog or a dog the size of a T-Rex?" },
  { id: "fr_60", category: "Would You Rather?", text: "Would you rather race a super-slow cheetah or a super-fast snail?" },
  { id: "fr_61", category: "Would You Rather?", text: "Would you rather have seagulls follow you everywhere asking for chips or pigeons trying to build nests in your hair?" },
  { id: "fr_62", category: "Would You Rather?", text: "Would you rather jump as high as a kangaroo or climb as well as a monkey?" },
  { id: "fr_63", category: "Would You Rather?", text: "Would you rather ride a giant crab to school or be carried by 500 pigeons?" },
  { id: "fr_64", category: "Would You Rather?", text: "Would you rather have one giant friendly spider in your bedroom or 100 tiny spiders hiding in your house?" },
  { id: "fr_65", category: "Would You Rather?", text: "Would you rather understand squirrels who gossip about you or dogs who only shout \"FOOD!\"?" },
  { id: "fr_66", category: "Would You Rather?", text: "Would you rather have a kangaroo tail or tiny penguin wings?" },
  { id: "fr_67", category: "Would You Rather?", text: "Would you rather have hands for feet or feet for hands?" },
  { id: "fr_68", category: "Would You Rather?", text: "Would you rather sneeze confetti or hiccup bubbles?" },
  { id: "fr_69", category: "Would You Rather?", text: "Would you rather have spaghetti hair that grows back every night or a nose that honks when you sneeze?" },
  { id: "fr_70", category: "Would You Rather?", text: "Would you rather only be able to whisper or only be able to sing?" },
  { id: "fr_71", category: "Would You Rather?", text: "Would you rather have fingers as long as pencils or toes as long as bananas?" },
  { id: "fr_72", category: "Would You Rather?", text: "Would you rather taste everything you touch or smell everything through your belly button?" },
  { id: "fr_73", category: "Would You Rather?", text: "Would you rather never need sleep or be able to fall asleep instantly whenever you wanted?" },
  { id: "fr_74", category: "Would You Rather?", text: "Would you rather eat a raw onion every morning or drink warm pickle juice before bed?" },
  { id: "fr_75", category: "Would You Rather?", text: "Would you rather always have wet socks or always have a tiny pebble in your shoe?" },
  { id: "fr_76", category: "Would You Rather?", text: "Would you rather sneeze whenever you tell a fib or hiccup whenever someone says your name?" }
];
