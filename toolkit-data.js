// ==========================================
// EMBEDDED TOOLKIT DATA & CONFIGURATION
// Source: 500-KidsMentorActivityToolkit-REF-001-RA (Ages 7-11)
// ==========================================

// Official Kids COACH Microsoft Forms Endpoint & Parameter IDs
const MS_FORM_BASE_URL = "";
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
// COMPLETE 24 TOOLKIT ACTIVITIES
// Extracted from 500-KidsMentorActivityToolkit-REF-001-RA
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
  }
];

// ==========================================
// TRICKY SITUATIONS DECK (Pages 26-27)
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
  { id: 12, text: "You are stuck on schoolwork and feel embarrassed about asking for help." }
];

// ==========================================
// DISCOVER ME PROMPT CARDS (Pages 27-28)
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
  { id: "dm_16", category: "Grow", text: "Someone who could help me..." }
];
