/* ============================================================
   E-Kids Learning — Game Content & Data Catalog
   All characters, 10 learning challenges, GK quizzes, games,
   careers, doubts, resources, and achievements.
   ============================================================ */

window.EKids = window.EKids || {};

EKids.TRACKS = [
  "Better learning at school",
  "Gaming creativity and fun",
  "Safe and healthy communities",
  "Climate and environment",
  "Farming and local livelihoods",
  "Inclusion and girls' safety",
  "AI for good (optional, Class 8-9)"
];

EKids.CHARACTERS = [
  {
    id: "rina",
    name: "Rina",
    squad: "pinkpop",
    squadLabel: "Pink Pop Squad",
    title: "Cat-Ear Pop Star",
    emoji: "🎤",
    image: "assets/rina.png",
    accent: "#FF4D94",
    accentDark: "#D63376",
    softBg: "#FFE6F1",
    ring: "#FF85B8",
    superpower: "Confidence Boost & Math Spark",
    greeting: "Hey superstar! Let's turn every lesson into a hit stage!",
    cheers: [
      "Boom! You crushed that like a headliner! 🎤",
      "Pink pop energy! Keep that brain sparkling! ✨",
      "Ooh, smart move! Want to try a bonus round?",
      "You're glowing brighter than stage lights today! 💖"
    ],
    oops: [
      "No worries! Even pop stars rehearse before the show! 💪",
      "Almost there! Take one more fun guess! 🌟"
    ]
  },
  {
    id: "lia",
    name: "Lia",
    squad: "pinkpop",
    squadLabel: "Pink Pop Squad",
    title: "Neon Dance Ace",
    emoji: "💃",
    image: "assets/lia.png",
    accent: "#F06595",
    accentDark: "#C2255C",
    softBg: "#FFF0F5",
    ring: "#FFA8C5",
    superpower: "Speed Reflexes & Quick Quizzes",
    greeting: "Ready to groove through math and brain games? Peace & play!",
    cheers: [
      "YAS! Smooth like a perfect dance combo! 💃",
      "Lightning fast! High-five across the screen! ⚡",
      "Step, jump, learn — you've got awesome rhythm! 🎵",
      "That answer deserves a standing ovation! 👏"
    ],
    oops: [
      "Oops, tiny stumble! Shake it off and try again! ✌️",
      "Practice makes the dance move pop! You got this! 💕"
    ]
  },
  {
    id: "rosie",
    name: "Rosie",
    squad: "pinkpop",
    squadLabel: "Pink Pop Squad",
    title: "Melody Maker",
    emoji: "🎸",
    image: "assets/rosie.png",
    accent: "#FF6B9E",
    accentDark: "#CC3B6E",
    softBg: "#FFF0F3",
    ring: "#FFB3C6",
    superpower: "Creative Thinking & Story Skills",
    greeting: "Every big idea starts like a sweet melody — let's explore!",
    cheers: [
      "Music to my ears! Brilliant answer! 🎸",
      "You struck the perfect chord on that one! 🌸",
      "So creative and clever — keep shining! ⭐",
      "Bravo! My guitar is playing a happy tune for you! 🎶"
    ],
    oops: [
      "Just one flat note — let's strum it again! 🎶",
      "Try listening to the clue and give it another go! 💗"
    ]
  },
  {
    id: "hana",
    name: "Hana",
    squad: "pinkpop",
    squadLabel: "Pink Pop Squad",
    title: "Royal Star Dreamer",
    emoji: "👑",
    image: "assets/hana.png",
    accent: "#9775FA",
    accentDark: "#6741D9",
    softBg: "#F3EEFF",
    ring: "#C5B3FF",
    superpower: "Focus Magic & Doubt Solver",
    greeting: "Wave your curiosity wand! Every tricky topic becomes simple magic!",
    cheers: [
      "Sparkle level 100! Crown worthy! 👑",
      "Magic brainpower unlocked! Well done! 🪄",
      "So calm, so clever, so unstoppable! 💜",
      "Look how far you've come, shining star! ✨"
    ],
    oops: [
      "Even magic spells need a second cast! Try again! 🪄",
      "Close! You're learning something brand new! 🌟"
    ]
  },
  {
    id: "kai",
    name: "Kai",
    squad: "starbeat",
    squadLabel: "Star Beat Squad",
    title: "Rhythm Bunny",
    emoji: "🐰",
    image: "assets/kai.png",
    accent: "#7048E8",
    accentDark: "#5F3DC4",
    softBg: "#F1ECFF",
    ring: "#B197FC",
    superpower: "Combo Streaks & Arcade Power",
    greeting: "Hop into the learning stage! Let's break your high score together!",
    cheers: [
      "Woohoo! That combo was legendary! 🐰",
      "Super jump straight to the next level! 🚀",
      "Mic drop! Best answer on stage! 🎤",
      "High score energy right there! 💜"
    ],
    oops: [
      "Hop back up and smash the next one! 🐰",
      "Good try! Let's check the clue together! ⭐"
    ]
  },
  {
    id: "tae",
    name: "Tae",
    squad: "starbeat",
    squadLabel: "Star Beat Squad",
    title: "Rainbow Art Dreamer",
    emoji: "🎨",
    image: "assets/tae.png",
    accent: "#20A4C7",
    accentDark: "#107E9C",
    softBg: "#E6F8FC",
    ring: "#74D4EC",
    superpower: "Big Imagination & Visual Learning",
    greeting: "Let's paint your brain with awesome ideas, colors, and skills!",
    cheers: [
      "A true masterpiece of an answer! 🎨",
      "That brain of yours is pure rainbow magic! 🌈",
      "So cool and original! High-five! 🖌️",
      "Frame that score — it belongs in a gallery! ⭐"
    ],
    oops: [
      "Every happy mistake makes great art! Try again! 🎨",
      "No problem! Let's mix a fresh clue! 💡"
    ]
  }
];

EKids.PROBLEMS = [
  {
    id: 1,
    icon: "🧭",
    color: "#FF4D94",
    bg: "#FFE8F2",
    shortTitle: "Don't Know What to Learn",
    title: "Students Don't Know What They Should Learn",
    problem: "Many students feel confused about which skills, hobbies, or subjects they should explore next.",
    solutions: [
      "Provide personalised learning suggestions based on your grade.",
      "Recommend fun subjects according to your own interests.",
      "Help you discover new skills and exciting learning opportunities."
    ],
    activityTitle: "Spin the Interest Finder",
    activityType: "interest-finder",
    xp: 35,
    skillBadge: "Goal Explorer"
  },
  {
    id: 2,
    icon: "🎮",
    color: "#FF922B",
    bg: "#FFF3E0",
    shortTitle: "Traditional Learning Feels Boring",
    title: "Traditional Learning Feels Boring",
    problem: "Reading long pages over and over can feel repetitive and make students lose excitement.",
    solutions: [
      "Introduce colourful, interactive learning activities.",
      "Include educational games, timers, and fun quizzes.",
      "Use rewards, stars, and streak challenges to keep learning joyful."
    ],
    activityTitle: "Star-Tap Speed Challenge",
    activityType: "star-tap",
    xp: 35,
    skillBadge: "Fun Learner"
  },
  {
    id: 3,
    icon: "🛠️",
    color: "#20C997",
    bg: "#E6FCF5",
    shortTitle: "Lack of Practical Skills",
    title: "Lack of Practical Skills",
    problem: "Students often memorise theory from books without getting to build or try things in real life.",
    solutions: [
      "Provide real-life mini projects you can actually make.",
      "Introduce practical skill-based missions and checklists.",
      "Encourage applying school ideas in everyday situations."
    ],
    activityTitle: "Mini Real-World Project Builder",
    activityType: "project-builder",
    xp: 40,
    skillBadge: "Young Maker"
  },
  {
    id: 4,
    icon: "🚀",
    color: "#5C7CFA",
    bg: "#EDF2FF",
    shortTitle: "Career & Internship Guidance",
    title: "Lack of Career and Internship Guidance",
    problem: "Kids rarely get to learn about the amazing jobs, future careers, and skills waiting for them.",
    solutions: [
      "Provide friendly career guidance and kid-safe info.",
      "Introduce exciting future careers from Space to Game Design.",
      "Share starter projects, clubs, and skill development resources."
    ],
    activityTitle: "Dream Career Card Explorer",
    activityType: "career-explorer",
    xp: 35,
    skillBadge: "Future Dreamer"
  },
  {
    id: 5,
    icon: "💡",
    color: "#FCC419",
    bg: "#FFF9DB",
    shortTitle: "Difficulty in Solving Doubts",
    title: "Difficulty in Solving Doubts",
    problem: "Sometimes a tricky math step or science concept feels stuck and students hesitate to ask for help.",
    solutions: [
      "Provide bite-sized, super simple explanations of tough topics.",
      "Include topic-wise questions, answers, and memory tricks.",
      "Offer interactive flip flashcards and quick confidence checks."
    ],
    activityTitle: "Instant Doubt Buster Cards",
    activityType: "doubt-buster",
    xp: 40,
    skillBadge: "Doubt Buster"
  },
  {
    id: 6,
    icon: "⏰",
    color: "#CC5DE8",
    bg: "#F8F0FC",
    shortTitle: "Time Management Problems",
    title: "Time Management Problems",
    problem: "Juggling homework, playtime, sleep, and hobbies can feel messy without a simple plan.",
    solutions: [
      "Provide easy daily study planners you can check off.",
      "Introduce short time-based focus challenges with rewards.",
      "Help students set mini goals and balance study with fun."
    ],
    activityTitle: "Daily Star Planner & Focus Timer",
    activityType: "time-planner",
    xp: 40,
    skillBadge: "Time Ninja"
  },
  {
    id: 7,
    icon: "🤝",
    color: "#22B8CF",
    bg: "#E3FAFC",
    shortTitle: "Teamwork & Collaboration",
    title: "Lack of Collaboration and Teamwork",
    problem: "Studying alone all the time makes students miss out on sharing ideas and solving puzzles together.",
    solutions: [
      "Introduce friendly group learning missions.",
      "Organise team-based trivia relays and squad challenges.",
      "Encourage listening, kindness, and solving problems together."
    ],
    activityTitle: "Squad Trivia Relay",
    activityType: "team-relay",
    xp: 35,
    skillBadge: "Team Player"
  },
  {
    id: 8,
    icon: "🎁",
    color: "#F06595",
    bg: "#FFF0F6",
    shortTitle: "Quality Education Is Expensive",
    title: "Quality Education Is Expensive",
    problem: "Paid coaching and pricey courses aren't possible for every family, leaving great learners behind.",
    solutions: [
      "Build free, joyful educational resources for everyone.",
      "Offer accessible learning guides that work right offline.",
      "Include free quizzes, practice sheets, and skill activities."
    ],
    activityTitle: "Free Learning Treasure Chest",
    activityType: "free-resources",
    xp: 30,
    skillBadge: "Open Learner"
  },
  {
    id: 9,
    icon: "💻",
    color: "#339AF0",
    bg: "#E7F5FF",
    shortTitle: "Digital & Coding Skills",
    title: "Lack of Awareness of Digital Skills",
    problem: "Many students don't yet know basic computer tips, online safety, coding logic, or how AI works.",
    solutions: [
      "Introduce friendly computer basics and keyboard tips.",
      "Teach smart cyber-safety habits for kids.",
      "Provide playful starters for coding logic, AI, and tech."
    ],
    activityTitle: "Digital Superpowers Quiz Lab",
    activityType: "digital-lab",
    xp: 45,
    skillBadge: "Digital Wiz"
  },
  {
    id: 10,
    icon: "📈",
    color: "#12B886",
    bg: "#E6FCF5",
    shortTitle: "Tracking Learning Progress",
    title: "Inability to Track Learning Progress",
    problem: "Without seeing progress clearly, students often forget how much smarter and stronger they've become!",
    solutions: [
      "Create a visual personal progress dashboard.",
      "Track quiz scores, streaks, and completed quests.",
      "Celebrate achievements and growth over time with trophies."
    ],
    activityTitle: "Live Growth Snapshot & Goal Setter",
    activityType: "progress-snap",
    xp: 35,
    skillBadge: "Growth Star"
  }
];

EKids.INTEREST_SUGGESTIONS = {
  Art: {
    label: "Art & Drawing",
    emoji: "🎨",
    subjects: ["Geometry & Symmetry", "Color Science", "Visual Storytelling"],
    skills: ["Digital Sketching", "Poster Design", "Animation Basics"]
  },
  Music: {
    label: "Music & Dance",
    emoji: "🎵",
    subjects: ["Fractions (Beats & Rhythm)", "Sound Waves", "Creative Writing"],
    skills: ["Pattern Memory", "Rhythm Counting", "Stage Confidence"]
  },
  Tech: {
    label: "Coding & Robots",
    emoji: "🤖",
    subjects: ["Logic & Patterns", "Multiplication", "Computer Science"],
    skills: ["Scratch Block Coding", "AI Basics", "Problem Solving"]
  },
  Nature: {
    label: "Nature & Animals",
    emoji: "🌿",
    subjects: ["Biology & Ecosystems", "Geography", "Climate Science"],
    skills: ["Observation Journals", "Gardening", "Eco Projects"]
  },
  Space: {
    label: "Space & Science",
    emoji: "🚀",
    subjects: ["Astronomy", "Physics Forces", "Speed & Distance Math"],
    skills: ["Experiment Design", "Data Charts", "Critical Thinking"]
  },
  Sports: {
    label: "Sports & Games",
    emoji: "⚽",
    subjects: ["Angles & Trajectories", "Health & Nutrition", "Score Math"],
    skills: ["Teamwork", "Time Management", "Goal Setting"]
  }
};

EKids.PROJECTS = [
  {
    id: "garden",
    icon: "🌱",
    title: "Mini Window Garden",
    tag: "Science + Nature",
    steps: [
      "Reuse a clean cup or bottle as a plant pot.",
      "Add soil and plant 2–3 easy seeds (like mint, beans, or basil).",
      "Water lightly every morning and place near sunlight.",
      "Measure its height in cm every 3 days in a notebook!"
    ]
  },
  {
    id: "budget",
    icon: "🧺",
    title: "Smart Picnic Budget",
    tag: "Real-Life Math",
    steps: [
      "Pick a pretend budget of 200 coins for 4 friends.",
      "List snacks, fruit, juice, and napkins with prices.",
      "Use multiplication & addition to keep the total under 200!",
      "Divide leftover coins equally among all 4 friends."
    ]
  },
  {
    id: "poster",
    icon: "🌍",
    title: "Save Water Hero Poster",
    tag: "Art + Community",
    steps: [
      "Draw 3 ways kids can save water at home or school.",
      "Write a short catchy slogan (e.g., 'Turn Off the Drip!').",
      "Use bright colours and neat big lettering.",
      "Share your poster idea with family or classmates!"
    ]
  }
];

EKids.CAREERS = [
  {
    icon: "🎮",
    title: "Game Designer",
    blurb: "Invents cool levels, cartoon worlds, rules, and fun puzzles for players everywhere.",
    skills: ["Creativity", "Storytelling", "Logic & Math"],
    starter: "Try designing a board game on paper this weekend!"
  },
  {
    icon: "🚀",
    title: "Space Engineer",
    blurb: "Builds rockets, satellites, and robots that explore the Moon and Mars.",
    skills: ["Math", "Physics", "Teamwork"],
    starter: "Build a paper rocket and test which wing shape flies farthest!"
  },
  {
    icon: "🤖",
    title: "AI Scientist",
    blurb: "Teaches computers to understand speech, protect forests, and help doctors.",
    skills: ["Coding", "Data & Patterns", "Kind Ethics"],
    starter: "Play the Digital Lab puzzle in Quest #9 to learn AI basics!"
  },
  {
    icon: "🎨",
    title: "Cartoon Animator",
    blurb: "Brings cute characters, dance moves, and adventures to life frame by frame!",
    skills: ["Drawing", "Rhythm & Timing", "Imagination"],
    starter: "Make a 10-page flipbook stick figure waving hello!"
  },
  {
    icon: "🩺",
    title: "Doctor / Healer",
    blurb: "Helps people stay strong, healthy, and smiling using science and care.",
    skills: ["Biology", "Empathy", "Calm Focus"],
    starter: "Learn the 5 food groups and track your water cups for a day!"
  },
  {
    icon: "🌱",
    title: "Eco Hero / Scientist",
    blurb: "Protects oceans, plants forests, and invents clean solar energy solutions.",
    skills: ["Environment Science", "Observation", "Leadership"],
    starter: "Spot 3 ways your home can recycle or save electricity!"
  }
];

EKids.DOUBTS = [
  {
    topic: "Fractions",
    icon: "🍕",
    q: "Why is 1/2 bigger than 1/4?",
    simple: "Imagine ONE yummy pizza! Cutting it into 2 slices gives HUGE slices (1/2). Cutting the same pizza into 4 slices makes smaller slices (1/4).",
    trick: "Bigger bottom number = MORE pieces = each slice is smaller!",
    checkQ: "Which slice is bigger: 1/3 or 1/6?",
    options: ["1/3", "1/6", "Both equal"],
    answer: 0
  },
  {
    topic: "Photosynthesis",
    icon: "🌿",
    q: "How do plants make their own food?",
    simple: "Plants are mini chefs! They mix sunlight + water + air (CO₂) inside their green leaves to cook sugar food and release fresh oxygen for us!",
    trick: "Photo = Light, Synthesis = Putting together!",
    checkQ: "Which gas do plants release that helps us breathe?",
    options: ["Oxygen", "Smoke", "Helium"],
    answer: 0
  },
  {
    topic: "Multiplication",
    icon: "⭐",
    q: "What is an easy trick for the 9× table?",
    simple: "Hold up 10 fingers! To solve 9 × 3, fold down finger #3. You see 2 fingers on the left and 7 on the right → 27!",
    trick: "Also, digits in 9× answers always add up to 9 (1+8=9, 2+7=9, 3+6=9)!",
    checkQ: "Using the trick, what is 9 × 4?",
    options: ["36", "34", "42"],
    answer: 0
  },
  {
    topic: "Your / You're",
    icon: "📝",
    q: "When do I use 'your' vs 'you're'?",
    simple: "'You're' is short for 'you are' (You're awesome!). 'Your' shows something belongs to you (Your pencil).",
    trick: "Swap in 'you are'. If it still makes sense, use 'you're'!",
    checkQ: "Which fits: '___ my best study buddy!'",
    options: ["You're", "Your", "Yore"],
    answer: 0
  }
];

EKids.TEAM_RIDDLES = [
  {
    q: "Your team wants to build a tall paper tower. What's the BEST first step?",
    options: [
      "Share ideas and draw a quick plan together",
      "Everyone builds separately without talking",
      "Wait until time runs out"
    ],
    answer: 0,
    note: "Great teams listen and plan first!"
  },
  {
    q: "A teammate gets a quiz answer wrong and feels shy. What should you do?",
    options: [
      "Cheer them up and solve the clue together",
      "Laugh at the mistake",
      "Ignore them completely"
    ],
    answer: 0,
    note: "Kindness helps everyone learn faster!"
  },
  {
    q: "Two friends have different ideas for a poster title. Best teamwork move?",
    options: [
      "Combine the coolest parts of both ideas!",
      "Argue loudly until one quits",
      "Leave the poster blank"
    ],
    answer: 0,
    note: "Mixing ideas creates awesome results!"
  }
];

EKids.FREE_RESOURCES = [
  { category: "Math", icon: "🔢", title: "Kitchen Measure Math", desc: "Practice fractions and multiplication using spoons, cups, and biscuit packs at home!" },
  { category: "Reading", icon: "📚", title: "10-Minute Story Swap", desc: "Read a short story aloud and invent a brand new funny ending with a friend or sibling." },
  { category: "Science", icon: "🧪", title: "Sink or Float Lab", desc: "Test 6 safe household items (apple, coin, leaf, spoon, cork, cap) in a bowl of water." },
  { category: "Tech", icon: "💻", title: "Paper Coding Robot", desc: "Write arrows (↑ → ↓ ←) on paper to guide a parent like a robot to a hidden sticker!" },
  { category: "English", icon: "🗣️", title: "Daily 3 New Words", desc: "Pick 3 fun words each day, draw tiny doodles for them, and use each in a silly sentence." },
  { category: "GK", icon: "🌍", title: "Atlas Treasure Hunt", desc: "Pick any country and find its flag colour, capital city, and one famous animal or food!" }
];

EKids.DIGITAL_QUESTIONS = [
  {
    q: "A stranger online asks for your home address and school name. What do you do?",
    options: ["Keep it private and tell a trusted adult", "Reply politely with my address", "Post it in the comments"],
    answer: 0,
    tip: "Never share personal info online!"
  },
  {
    q: "What is an 'algorithm' in coding?",
    options: ["A clear step-by-step recipe a computer follows", "A type of battery", "A broken keyboard"],
    answer: 0,
    tip: "Just like brushing teeth steps, computers follow ordered steps!"
  },
  {
    q: "Which password is the STRONGEST?",
    options: ["Star!Tiger#48", "123456", "myname"],
    answer: 0,
    tip: "Mix letters, numbers, and symbols (and keep it secret with parents)!"
  },
  {
    q: "How does helpful AI learn to spot a picture of a cat?",
    options: ["By practicing on lots of example pictures", "By sleeping under a pillow", "By eating pizza"],
    answer: 0,
    tip: "AI learns patterns from examples — just like kids practicing!"
  }
];

EKids.GK_QUESTIONS = [
  // EASY
  { diff: "easy", cat: "Science & Space", q: "Which planet is known as the Red Planet?", options: ["Mars", "Venus", "Jupiter", "Earth"], answer: 0, fact: "Mars looks red because its dusty soil is rich in iron oxide (rust)!" },
  { diff: "easy", cat: "World & India", q: "What is the capital city of India?", options: ["Mumbai", "New Delhi", "Jaipur", "Bengaluru"], answer: 1, fact: "New Delhi became the capital of India in 1911!" },
  { diff: "easy", cat: "Fun Facts", q: "How many legs does a butterfly have?", options: ["4", "6", "8", "10"], answer: 1, fact: "Every insect — including butterflies — has exactly 6 legs!" },
  { diff: "easy", cat: "Science & Space", q: "What gas do plants need to make their food?", options: ["Carbon Dioxide", "Helium", "Gold", "Steam"], answer: 0, fact: "Leaves breathe in carbon dioxide and release fresh oxygen!" },
  { diff: "easy", cat: "Fun Facts", q: "Which is the largest land animal in the world?", options: ["Giraffe", "Lion", "African Elephant", "Hippo"], answer: 2, fact: "African elephants can weigh as much as a small school bus!" },
  { diff: "easy", cat: "World & India", q: "Which rainbow colour is at the very top?", options: ["Blue", "Green", "Red", "Violet"], answer: 2, fact: "Red bends the least, so it shines brightly on the outer arch!" },
  { diff: "easy", cat: "Tech & Digital", q: "Which key puts a blank space between two words?", options: ["Enter", "Spacebar", "Shift", "Esc"], answer: 1, fact: "The Spacebar is the longest key on almost every keyboard!" },
  { diff: "easy", cat: "World & India", q: "What is the national bird of India?", options: ["Parrot", "Peacock", "Eagle", "Duck"], answer: 1, fact: "The Indian Peafowl is famous for its shimmering blue-green feathers!" },
  { diff: "easy", cat: "Fun Facts", q: "How many days are there in a normal (non-leap) year?", options: ["360", "365", "366", "350"], answer: 1, fact: "A leap year adds February 29, giving 366 days!" },
  { diff: "easy", cat: "Science & Space", q: "Which star gives Earth light and warmth?", options: ["Mars", "Polaris", "The Sun", "The Moon"], answer: 2, fact: "Sunlight takes about 8 minutes to travel to Earth!" },

  // MEDIUM
  { diff: "medium", cat: "Science & Space", q: "Which planet has the most famous bright icy rings?", options: ["Mercury", "Saturn", "Mars", "Neptune"], answer: 1, fact: "Saturn's rings are made of billions of ice and rock chunks!" },
  { diff: "medium", cat: "World & India", q: "Which is the largest ocean on Earth?", options: ["Indian Ocean", "Atlantic Ocean", "Arctic Ocean", "Pacific Ocean"], answer: 3, fact: "The Pacific Ocean covers about one-third of our entire planet!" },
  { diff: "medium", cat: "Tech & Digital", q: "What does 'CPU' stand for inside a computer?", options: ["Central Processing Unit", "Cool Power Utility", "Color Picture Upload", "Cute Pixel Unit"], answer: 0, fact: "The CPU acts like the computer's brain!" },
  { diff: "medium", cat: "Fun Facts", q: "Which mammal is capable of true flight?", options: ["Penguin", "Bat", "Ostrich", "Squirrel"], answer: 1, fact: "Bats are the only mammals with real wings for flying!" },
  { diff: "medium", cat: "World & India", q: "In which continent is Japan located?", options: ["Europe", "Africa", "Asia", "Australia"], answer: 2, fact: "Japan is an island country in East Asia, often called the Land of the Rising Sun!" },
  { diff: "medium", cat: "Science & Space", q: "How many bones does an adult human body have?", options: ["106", "206", "306", "406"], answer: 1, fact: "Babies are born with around 300 bones that fuse as they grow!" },
  { diff: "medium", cat: "World & India", q: "Which monument in Agra is one of the Seven Wonders of the World?", options: ["Qutub Minar", "Taj Mahal", "Hawa Mahal", "Gateway of India"], answer: 1, fact: "The Taj Mahal is crafted from gleaming white marble!" },
  { diff: "medium", cat: "Tech & Digital", q: "Which language shapes the structure of a webpage?", options: ["HTML", "JPEG", "MP3", "PDF"], answer: 0, fact: "HTML builds the blocks, CSS adds style, and JavaScript adds magic!" },
  { diff: "medium", cat: "Science & Space", q: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Chalk"], answer: 2, fact: "Diamonds are pure carbon squeezed deep underground!" },
  { diff: "medium", cat: "Fun Facts", q: "Which animal has THREE hearts?", options: ["Whale", "Octopus", "Tiger", "Owl"], answer: 1, fact: "Two hearts pump blood to the gills, and one pumps to the body!" },

  // HARD
  { diff: "hard", cat: "Science & Space", q: "Which gas makes up about 78% of Earth's atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Argon"], answer: 1, fact: "Nitrogen is about 78%, while oxygen makes up roughly 21%!" },
  { diff: "hard", cat: "World & India", q: "Which scientist discovered India's Raman Effect and won the Nobel Prize?", options: ["C. V. Raman", "Isaac Newton", "Galileo", "Marie Curie"], answer: 0, fact: "National Science Day (Feb 28) celebrates C. V. Raman's discovery!" },
  { diff: "hard", cat: "Tech & Digital", q: "What number system do computers use at their lowest level (0s and 1s)?", options: ["Decimal", "Binary", "Roman", "Hexa"], answer: 1, fact: "Every photo, song, and game is stored as long strings of 0s and 1s!" },
  { diff: "hard", cat: "World & India", q: "What is the longest river in the world (traditionally)?", options: ["Nile", "Thames", "Seine", "Danube"], answer: 0, fact: "The Nile flows over 6,650 km through northeastern Africa!" },
  { diff: "hard", cat: "Science & Space", q: "What part of a cell is called the 'powerhouse'?", options: ["Mitochondria", "Bark", "Rib", "Pupil"], answer: 0, fact: "Mitochondria turn food into energy your cells can use!" },
  { diff: "hard", cat: "Fun Facts", q: "Which instrument measures earthquakes?", options: ["Thermometer", "Seismograph", "Telescope", "Compass"], answer: 1, fact: "Seismographs draw wiggly lines showing ground vibrations!" },
  { diff: "hard", cat: "Tech & Digital", q: "In AI, what does the abbreviation 'ML' stand for?", options: ["Music Loop", "Machine Learning", "Mega Light", "Math Line"], answer: 1, fact: "Machine Learning lets computers improve by studying data patterns!" },
  { diff: "hard", cat: "Science & Space", q: "Which planet spins on its side almost like a rolling ball?", options: ["Uranus", "Mercury", "Earth", "Mars"], answer: 0, fact: "Uranus has a dramatic tilt of nearly 98 degrees!" },
  { diff: "hard", cat: "World & India", q: "Who was the first Indian citizen to travel into space?", options: ["Rakesh Sharma", "Neil Armstrong", "Yuri Gagarin", "Buzz Aldrin"], answer: 0, fact: "Rakesh Sharma flew aboard Soyuz T-11 in 1984!" },
  { diff: "hard", cat: "Fun Facts", q: "Which element has the chemical symbol 'Au'?", options: ["Silver", "Gold", "Aluminum", "Oxygen"], answer: 1, fact: "'Au' comes from 'aurum', the Latin word for shining dawn/gold!" }
];

EKids.WORD_SCRAMBLE = [
  { word: "PLANET", hint: "Orbits around the Sun 🪐" },
  { word: "SCHOOL", hint: "Place where we learn with friends 🏫" },
  { word: "ROBOT", hint: "A clever machine that follows code 🤖" },
  { word: "MELODY", hint: "A sweet tune in a pop song 🎵" },
  { word: "PUZZLE", hint: "Fun brain challenge to piece together 🧩" },
  { word: "ROCKET", hint: "Zooms astronauts into space 🚀" },
  { word: "FRIEND", hint: "Someone awesome to team up with 🤝" },
  { word: "TROPHY", hint: "Shiny prize for big winners 🏆" },
  { word: "CODING", hint: "Writing instructions for computers 💻" },
  { word: "RAINBOW", hint: "7 bright colours after the rain 🌈" },
  { word: "SCIENCE", hint: "Asking why & doing experiments 🧪" },
  { word: "GALAXY", hint: "A giant swirling family of stars ✨" },
  { word: "ENERGY", hint: "Power that makes things move and glow ⚡" },
  { word: "DRAWING", hint: "Making art with pencils or colours 🎨" }
];

EKids.MEMORY_PAIRS = [
  { a: "2 + 3", b: "5", pairId: 1 },
  { a: "4 × 2", b: "8", pairId: 2 },
  { a: "14 ÷ 2", b: "7", pairId: 3 },
  { a: "3 × 3", b: "9", pairId: 4 },
  { a: "12 ÷ 3", b: "4", pairId: 5 },
  { a: "6 + 6", b: "12", pairId: 6 },
  { a: "🌍", b: "Earth", pairId: 7 },
  { a: "🪐", b: "Saturn", pairId: 8 }
];

EKids.BADGES = [
  { id: "id_created", icon: "🪪", name: "Star ID Ready", desc: "Created your E-Kids Player ID!" },
  { id: "char_picked", icon: "💖", name: "Buddy Chosen", desc: "Picked your animated pop-star buddy!" },
  { id: "math_first", icon: "➕", name: "Math Rookie", desc: "Solved your first math challenge!" },
  { id: "math_all4", icon: "🧮", name: "Math Wizard", desc: "Practiced all 4 operations (+, −, ×, ÷)!" },
  { id: "quest_first", icon: "🧭", name: "Quest Starter", desc: "Completed 1 of the 10 Learning Quests!" },
  { id: "quest_5", icon: "🌟", name: "Quest Hero", desc: "Completed 5 Learning Quests!" },
  { id: "quest_10", icon: "👑", name: "10/10 Legend", desc: "Mastered all 10 Student Challenges!" },
  { id: "gk_star", icon: "🧠", name: "GK Superstar", desc: "Finished a General Knowledge quiz!" },
  { id: "game_fan", icon: "🎮", name: "Arcade Champ", desc: "Played an interactive arcade game!" },
  { id: "streak_5", icon: "🔥", name: "Hot Streak", desc: "Got 5 right answers in a row!" },
  { id: "xp_300", icon: "🏆", name: "Golden Star", desc: "Earned 300+ total XP points!" }
];
