import { Driver } from '../types';

// Helper function to get local photo URL
const getPhotoUrl = (driverId: string): string => {
  // Local path in public folder, accessible at /images/drivers/
  // Using import.meta.env.BASE_URL to handle GitHub Pages subpath
  return `${import.meta.env.BASE_URL}images/drivers/${driverId.toLowerCase()}.png`;
};

// Helper function to get additional photo URLs
const getAdditionalPhotoUrl = (driverId: string, photoNumber: 1 | 2 | 3): string => {
  return `${import.meta.env.BASE_URL}images/drivers/${driverId.toLowerCase()}${photoNumber}.jpg`;
};

export const DRIVERS: Driver[] = [
  {
    id: "NOR",
    name: "Lando Norris",
    team: "McLaren",
    teamColor: "#FF8000",
    nationality: "United Kingdom",
    photoUrl: getPhotoUrl("NOR"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("NOR", 1),
      photo2: getAdditionalPhotoUrl("NOR", 2),
      photo3: getAdditionalPhotoUrl("NOR", 3),
    },
    dateOfBirth: "1999-11-13",
    debutYear: 2019,
    interests: ["gaming/streaming", "Quadrant esports ownership", "golf"],
    partner: {
      name: "Margarida Corceiro",
      nationality: "Portuguese",
      occupation: "Model, influencer",
      age: 21,
      relationshipLength: "Rumoured since 2023–2024",
      status: "confirmed"
    },
    accolades: ["Multiple Grand Prix winner", "DHL Fastest Lap Award"],
    funFacts: [
      "He is ambidextrous—writes left-handed but drives right-handed.",
      "He owns the lifestyle & esports brand Quadrant.",
      "Was one of the youngest drivers ever signed to McLaren's academy."
    ],
    redditPerception: "The chaotic Twitch-goblin prince of F1. Sim-racing demon. Perpetually \"so close yet so far.\" Reddit also thinks he's allergic to winning unless Max is on holiday."
  },
  {
    id: "PIA",
    name: "Oscar Piastri",
    team: "McLaren",
    teamColor: "#FF8000",
    nationality: "Australia",
    photoUrl: getPhotoUrl("PIA"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("PIA", 1),
      photo2: getAdditionalPhotoUrl("PIA", 2),
      photo3: getAdditionalPhotoUrl("PIA", 3),
    },
    dateOfBirth: "2001-04-06",
    debutYear: 2023,
    interests: ["gaming", "cooking", "Australian football", "cricket"],
    partner: {
      name: "Lily Zneimer",
      nationality: "British",
      occupation: "Student",
      age: 21,
      relationshipLength: "Since school years (~2018)",
      status: "confirmed"
    },
    accolades: ["F2 Champion", "F3 Champion"],
    funFacts: [
      "Started racing remote-controlled cars before karting.",
      "Moved from Australia to the UK at age 14 for racing.",
      "Won three major junior titles in consecutive years."
    ],
    redditPerception: "The \"robot prodigy.\" Emotion? Never heard of it. Delivers dry one-liners that somehow become top-comment memes. Everyone thinks he's a future champion who will \"calculate your downfall politely.\""
  },
  {
    id: "VER",
    name: "Max Verstappen",
    team: "Red Bull",
    teamColor: "#3671C6",
    nationality: "Netherlands",
    photoUrl: getPhotoUrl("VER"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("VER", 1),
      photo2: getAdditionalPhotoUrl("VER", 2),
      photo3: getAdditionalPhotoUrl("VER", 3),
    },
    dateOfBirth: "1997-09-30",
    debutYear: 2015,
    interests: ["sim racing", "endurance racing", "team ownership"],
    partner: {
      name: "Kelly Piquet",
      nationality: "Brazilian",
      occupation: "Model, influencer",
      age: 36,
      relationshipLength: "Since ~2020/2021",
      status: "confirmed"
    },
    accolades: ["4× F1 World Champion", "Most wins in a season", "Youngest race winner"],
    funFacts: [
      "Youngest driver to ever race in F1 at 17 years old.",
      "Grew up training on deliberately soaked kart tracks.",
      "Competes seriously in high-level sim races."
    ],
    redditPerception: "Unstoppable final boss of Formula 1. \"Car advantage\" vs \"actual god-tier skill\" is a never-ending meme war. Sim racing grinder who probably sleeps in a cockpit."
  },
  {
    id: "TSU",
    name: "Yuki Tsunoda",
    team: "Red Bull",
    teamColor: "#3671C6",
    nationality: "Japan",
    photoUrl: getPhotoUrl("TSU"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("TSU", 1),
      photo2: getAdditionalPhotoUrl("TSU", 2),
      photo3: getAdditionalPhotoUrl("TSU", 3),
    },
    dateOfBirth: "2000-05-11",
    debutYear: 2021,
    interests: ["food culture", "sim racing", "training in Italy"],
    partner: {
      name: null,
      status: "believed_single",
      notes: "No publicly confirmed partner; keeps private life very quiet. Claims to have a partner but has never been seen publicly with one."
    },
    accolades: ["Consistent midfield points scorer"],
    funFacts: [
      "Moved to Italy at 20 and learned to cook from his team.",
      "Loves Japanese cuisine and spicy food.",
      "Kart number inspired by Valentino Rossi."
    ],
    redditPerception: "Resident angry toddler–turned–wholesome king. Food > Everything. Screams on team radio but then apologizes with a bow. Reddit loves him unconditionally."
  },
  {
    id: "RUS",
    name: "George Russell",
    team: "Mercedes",
    teamColor: "#27F4D2",
    nationality: "United Kingdom",
    photoUrl: getPhotoUrl("RUS"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("RUS", 1),
      photo2: getAdditionalPhotoUrl("RUS", 2),
      photo3: getAdditionalPhotoUrl("RUS", 3),
    },
    dateOfBirth: "1998-02-15",
    debutYear: 2019,
    interests: ["fitness science", "simulator work", "data-driven training"],
    partner: {
      name: "Carmen Montero Mundt",
      nationality: "Spanish",
      occupation: "Finance professional / influencer",
      age: 26,
      relationshipLength: "Since 2020",
      status: "confirmed"
    },
    accolades: ["Grand Prix winner", "Strong qualifying record"],
    funFacts: [
      "Used to race Lando Norris in iRacing leagues.",
      "Extremely meticulous about nutrition and fitness.",
      "Worked at his father's kart shop as a kid."
    ],
    redditPerception: "The poshest man alive. \"Hello boys and girls.\" Spreadsheet-as-a-human. Overly serious… except when he's accidentally chaotic. Reddit calls him Mr Saturday even when he finishes P15."
  },
  {
    id: "ANT",
    name: "Kimi Antonelli",
    team: "Mercedes",
    teamColor: "#27F4D2",
    nationality: "Italy",
    photoUrl: getPhotoUrl("ANT"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("ANT", 1),
      photo2: getAdditionalPhotoUrl("ANT", 2),
      photo3: getAdditionalPhotoUrl("ANT", 3),
    },
    dateOfBirth: "2006-08-25",
    debutYear: 2025,
    interests: ["football", "karting tech", "youth development"],
    partner: {
      name: "Eliska Babickova",
      nationality: "Czech",
      occupation: "Karting driver / influencer",
      age: 20,
      relationshipLength: "Since ~2023",
      status: "confirmed"
    },
    accolades: ["F4, FRECA, F3 champion"],
    funFacts: [
      "Won his first kart race at age 7.",
      "Frequently compared to Verstappen for his driving style.",
      "Fluent in Italian and English."
    ],
    redditPerception: "\"Baby Verstappen 2.0.\" The chosen child. The prophecy. People are already calling him a future 10-time champion even though he hasn't started a race yet."
  },
  {
    id: "LEC",
    name: "Charles Leclerc",
    team: "Ferrari",
    teamColor: "#E8002D",
    nationality: "Monaco",
    photoUrl: getPhotoUrl("LEC"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("LEC", 1),
      photo2: getAdditionalPhotoUrl("LEC", 2),
      photo3: getAdditionalPhotoUrl("LEC", 3),
    },
    dateOfBirth: "1997-10-16",
    debutYear: 2018,
    interests: ["fashion", "piano composition", "food entrepreneurship"],
    partner: {
      name: "Alexandra Saint Mleux",
      nationality: "French",
      occupation: "Art student / influencer",
      age: 22,
      relationshipLength: "Since 2023",
      status: "confirmed"
    },
    accolades: ["Monaco GP winner", "FIA Pole Trophy winner"],
    funFacts: [
      "He speaks French, Italian, and English.",
      "He composes and records piano music.",
      "He chose number 16 because 1+6=7, his lucky number."
    ],
    redditPerception: "Ferrari tragedy protagonist. \"Pain.\" \"I am stupid.\" The most cursed driver when it comes to strategy. Reddit's golden boy of suffering."
  },
  {
    id: "HAM",
    name: "Lewis Hamilton",
    team: "Ferrari",
    teamColor: "#E8002D",
    nationality: "United Kingdom",
    photoUrl: getPhotoUrl("HAM"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("HAM", 1),
      photo2: getAdditionalPhotoUrl("HAM", 2),
      photo3: getAdditionalPhotoUrl("HAM", 3),
    },
    dateOfBirth: "1985-01-07",
    debutYear: 2007,
    interests: ["fashion", "music", "entrepreneurship", "philanthropy"],
    partner: {
      status: "speculated",
      rumoredPartners: [
        "Raye",
        "Sofía Vergara",
        "Violetta Bert"
      ],
      notes: "No confirmed relationship; frequently linked to high-profile figures."
    },
    accolades: ["7× F1 World Champion", "Most wins in F1 history"],
    funFacts: [
      "Plays piano and guitar; has recorded music.",
      "Co-owns the vegan chain Neat Burger.",
      "Voiced a character in the Cars movies."
    ],
    redditPerception: "Either the GOAT or part of a 10-year conspiracy — no in-between. Fashion icon, dog lover, and constant target of wild takes. Reddit fights about him daily."
  },
  {
    id: "ALB",
    name: "Alexander Albon",
    team: "Williams",
    teamColor: "#64C4FF",
    nationality: "Thailand",
    photoUrl: getPhotoUrl("ALB"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("ALB", 1),
      photo2: getAdditionalPhotoUrl("ALB", 2),
      photo3: getAdditionalPhotoUrl("ALB", 3),
    },
    dateOfBirth: "1996-03-23",
    debutYear: 2019,
    interests: ["esports", "streaming", "golf"],
    partner: {
      name: "Lily Muni He",
      nationality: "Chinese-American",
      occupation: "Professional golfer",
      age: 25,
      relationshipLength: "Since 2019",
      status: "confirmed"
    },
    accolades: ["Multiple podium finisher"],
    funFacts: [
      "Grew up on a farm surrounded by animals.",
      "Nearly became a professional gamer.",
      "Holds dual Thai–British heritage."
    ],
    redditPerception: "The universally cherished cinnamon roll. Backbone of Williams. Perpetually \"dragging that tractor into Q3.\""
  },
  {
    id: "SAI",
    name: "Carlos Sainz",
    team: "Williams",
    teamColor: "#64C4FF",
    nationality: "Spain",
    photoUrl: getPhotoUrl("SAI"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("SAI", 1),
      photo2: getAdditionalPhotoUrl("SAI", 2),
      photo3: getAdditionalPhotoUrl("SAI", 3),
    },
    dateOfBirth: "1994-09-01",
    debutYear: 2015,
    interests: ["golf", "esports investment", "brand partnerships"],
    partner: {
      name: "Rebecca Donaldson",
      nationality: "Scottish",
      occupation: "Model",
      age: 29,
      relationshipLength: "Since 2023",
      status: "confirmed"
    },
    accolades: ["Multiple Grand Prix winner", "British GP winner"],
    funFacts: [
      "Son of a 2× World Rally Champion.",
      "Speaks Spanish, English, and Italian fluently.",
      "Excellent golfer and regularly plays with other drivers."
    ],
    redditPerception: "Smooth Operator™ but chronically underrated. Master of \"strategy grief.\" Everyone loves him but also expects him to have horrible luck at all times."
  },
  {
    id: "LAW",
    name: "Liam Lawson",
    team: "Racing Bulls",
    teamColor: "#6692FF",
    nationality: "New Zealand",
    photoUrl: getPhotoUrl("LAW"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("LAW", 1),
      photo2: getAdditionalPhotoUrl("LAW", 2),
      photo3: getAdditionalPhotoUrl("LAW", 3),
    },
    dateOfBirth: "2002-02-11",
    debutYear: 2025,
    interests: ["karate", "sim coaching", "junior driver development"],
    partner: {
      name: "Hannah St John",
      nationality: "New Zealander",
      occupation: "Model / biomedical sciences graduate",
      relationshipLength: "Since ~2024",
      status: "confirmed"
    },
    accolades: ["Notable rookie performances"],
    funFacts: [
      "Has a black belt in karate.",
      "Started Formula First after earning a scholarship at 13.",
      "Has coached sim racers professionally."
    ],
    redditPerception: "The \"should already be in F1 full-time\" guy. Every time someone underperforms: \"CALL UP LAWSON.\""
  },
  {
    id: "HAD",
    name: "Isack Hadjar",
    team: "Racing Bulls",
    teamColor: "#6692FF",
    nationality: "France",
    photoUrl: getPhotoUrl("HAD"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("HAD", 1),
      photo2: getAdditionalPhotoUrl("HAD", 2),
      photo3: getAdditionalPhotoUrl("HAD", 3),
    },
    dateOfBirth: "2004-09-28",
    debutYear: 2025,
    interests: ["aggressive racecraft", "French motorsport", "youth karting"],
    partner: {
      name: "Lauren Fitz Simmons",
      status: "speculated",
      nationality: "Canadian",
      occupation: "Influencer (reported)",
      relationshipLength: "Seen together during 2025 season",
      notes: "Media-reported couple; not officially confirmed by driver."
    },
    accolades: ["F2 race winner"],
    funFacts: [
      "Of French-Algerian heritage.",
      "Known for his all-or-nothing overtaking style.",
      "Trained at the same Paris kart track as Leclerc and Gasly."
    ],
    redditPerception: "All-or-nothing overtaking gremlin. Reddit is split: Is he a future star or a demolition derby protagonist?"
  },
  {
    id: "STR",
    name: "Lance Stroll",
    team: "Aston Martin",
    teamColor: "#229971",
    nationality: "Canada",
    photoUrl: getPhotoUrl("STR"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("STR", 1),
      photo2: getAdditionalPhotoUrl("STR", 2),
      photo3: getAdditionalPhotoUrl("STR", 3),
    },
    dateOfBirth: "1998-10-29",
    debutYear: 2017,
    interests: ["watch collecting", "fashion", "luxury brands"],
    partner: {
      name: "Marilou Bélanger",
      status: "ended",
      occupation: "Model",
      relationshipLength: "Approx. 2023–2024",
      notes: "No current partner publicly known; last known partner ended."
    },
    accolades: ["Multiple podiums", "Front-row qualifier"],
    funFacts: [
      "Started karting at age 5.",
      "Speaks both English and French.",
      "Has one of the largest watch collections on the grid."
    ],
    redditPerception: "The billionaire nepo-baby meme. No matter how he finishes, someone says \"But his dad owns the team.\" Reddit thinks he permanently hovers between \"solid driver\" and \"what is he doing.\""
  },
  {
    id: "ALO",
    name: "Fernando Alonso",
    team: "Aston Martin",
    teamColor: "#229971",
    nationality: "Spain",
    photoUrl: getPhotoUrl("ALO"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("ALO", 1),
      photo2: getAdditionalPhotoUrl("ALO", 2),
      photo3: getAdditionalPhotoUrl("ALO", 3),
    },
    dateOfBirth: "1981-07-29",
    debutYear: 2001,
    interests: ["triathlon", "kart circuit ownership", "media"],
    partner: {
      name: "Melissa Jiménez",
      nationality: "Spanish",
      occupation: "Sports journalist / TV presenter",
      age: 38,
      relationshipLength: "Since 2022–2023",
      status: "confirmed"
    },
    accolades: ["2× F1 World Champion", "Le Mans winner"],
    funFacts: [
      "His first kart used a lawnmower engine made by his father.",
      "Has completed Ironman-level triathlons.",
      "One of the few drivers to win in F1, Le Mans, and Daytona."
    ],
    redditPerception: "The ageless chaos wizard. Master of political intrigue, memes, and petty drama. Reddit treats him like a legendary NPC with infinite lore."
  },
  {
    id: "OCO",
    name: "Esteban Ocon",
    team: "Haas",
    teamColor: "#B6BABD",
    nationality: "France",
    photoUrl: getPhotoUrl("OCO"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("OCO", 1),
      photo2: getAdditionalPhotoUrl("OCO", 2),
      photo3: getAdditionalPhotoUrl("OCO", 3),
    },
    dateOfBirth: "1996-09-17",
    debutYear: 2016,
    interests: ["fitness", "charity", "youth racing development"],
    partner: {
      name: "Flavy Barla",
      nationality: "French",
      occupation: "Model / influencer",
      relationshipLength: "Rumoured since ~2023",
      status: "confirmed"
    },
    accolades: ["Hungarian GP winner"],
    funFacts: [
      "His family lived in a camper van to support his racing career.",
      "Fluent in French, English, and Spanish.",
      "Known in the paddock for exceptional discipline."
    ],
    redditPerception: "Professional teammate combat specialist. Reddit thinks he can start beef with a mirror. Often described as \"a perfectly good driver who is somehow always in drama.\""
  },
  {
    id: "BEA",
    name: "Oliver Bearman",
    team: "Haas",
    teamColor: "#B6BABD",
    nationality: "United Kingdom",
    photoUrl: getPhotoUrl("BEA"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("BEA", 1),
      photo2: getAdditionalPhotoUrl("BEA", 2),
      photo3: getAdditionalPhotoUrl("BEA", 3),
    },
    dateOfBirth: "2005-05-08",
    debutYear: 2025,
    interests: ["brand development", "youth karting", "sim racing"],
    partner: {
      name: "Alicia Torriani",
      nationality: "Italian",
      occupation: "Influencer / student",
      relationshipLength: "Rumoured 2024–2025",
      status: "confirmed"
    },
    accolades: ["F3 Champion", "F1 debut points"],
    funFacts: [
      "Won both German and Italian F4 in the same year.",
      "Youngest driver to race in an official Ferrari session.",
      "Started karting at age 8 using a friend's kart."
    ],
    redditPerception: "British wonder-kid. Reddit instantly decided he's \"The Future™\" after one Ferrari cameo. Every Bearman thread: \"He's 12.\""
  },
  {
    id: "HUL",
    name: "Nico Hulkenberg",
    team: "Kick Sauber",
    teamColor: "#52E252",
    nationality: "Germany",
    photoUrl: getPhotoUrl("HUL"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("HUL", 1),
      photo2: getAdditionalPhotoUrl("HUL", 2),
      photo3: getAdditionalPhotoUrl("HUL", 3),
    },
    dateOfBirth: "1987-08-19",
    debutYear: 2010,
    interests: ["endurance racing", "sim racing", "driver coaching"],
    partner: {
      name: "Eglė Ruskyte",
      nationality: "Lithuanian",
      occupation: "Fashion designer",
      age: 31,
      relationshipLength: "Since ~2015; married",
      status: "confirmed"
    },
    accolades: ["Le Mans 24h winner"],
    funFacts: [
      "Won Le Mans on his debut.",
      "Once worked as a freight forwarder.",
      "Holds record for most F1 starts without a podium."
    ],
    redditPerception: "The man, the myth, the No Podium legend. Reddit respects the grind but memes the curse. He could finish P4 in a lawnmower and people wouldn't be surprised."
  },
  {
    id: "BOR",
    name: "Gabriel Bortoleto",
    team: "Kick Sauber",
    teamColor: "#52E252",
    nationality: "Brazil",
    photoUrl: getPhotoUrl("BOR"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("BOR", 1),
      photo2: getAdditionalPhotoUrl("BOR", 2),
      photo3: getAdditionalPhotoUrl("BOR", 3),
    },
    dateOfBirth: "2004-10-14",
    debutYear: 2025,
    interests: ["karting coaching", "youth programs", "Brazilian motorsport"],
    partner: {
      name: "Isabella Bernardini",
      nationality: "Brazilian",
      occupation: "Influencer",
      relationshipLength: "Rumoured 2024–2025",
      status: "confirmed"
    },
    accolades: ["F2 Champion"],
    funFacts: [
      "Coached by Fernando Alonso in his junior years.",
      "Moved to Europe at 13 to pursue racing.",
      "Won his first major kart title at age 8."
    ],
    redditPerception: "Part of the \"Brazilian next-up hype pipeline.\" Reddit sees him as smooth, talented, and extremely photogenic. Still in the early meme-forming stage."
  },
  {
    id: "GAS",
    name: "Pierre Gasly",
    team: "Alpine",
    teamColor: "#FF87BC",
    nationality: "France",
    photoUrl: getPhotoUrl("GAS"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("GAS", 1),
      photo2: getAdditionalPhotoUrl("GAS", 2),
      photo3: getAdditionalPhotoUrl("GAS", 3),
    },
    dateOfBirth: "1996-02-07",
    debutYear: 2017,
    interests: ["social media", "esports", "karting business"],
    partner: {
      name: "Francisca (Kika) Gomes",
      nationality: "Portuguese",
      occupation: "Model / influencer",
      age: 21,
      relationshipLength: "Since ~2022",
      status: "confirmed"
    },
    accolades: ["Italian GP winner"],
    funFacts: [
      "Almost pursued competitive skiing.",
      "Speaks French, English, and Italian.",
      "Is very superstitious about race-day routines."
    ],
    redditPerception: "Fashion king, Instagram god, occasional chaos agent. Reddit loves his glow-up arc from \"Toro Rosso trauma\" to \"cool Parisian model guy.\""
  },
  {
    id: "COL",
    name: "Franco Colapinto",
    team: "Alpine",
    teamColor: "#FF87BC",
    nationality: "Argentina",
    photoUrl: getPhotoUrl("COL"),
    additionalPhotos: {
      photo1: getAdditionalPhotoUrl("COL", 1),
      photo2: getAdditionalPhotoUrl("COL", 2),
      photo3: getAdditionalPhotoUrl("COL", 3),
    },
    dateOfBirth: "2003-05-27",
    debutYear: 2025,
    interests: ["Latin American motorsport", "calm race strategy"],
    partner: {
      name: null,
      status: "unconfirmed",
      notes: "Rumored at times with public figures, but nothing consistent or confirmed."
    },
    accolades: ["F2 race winner"],
    funFacts: [
      "Among the first Argentine drivers in F1 since the 1980s.",
      "Won the Formula Renault Eurocup rookie title.",
      "Known for his exceptionally calm radio messages."
    ],
    redditPerception: "Argentina's national hope. Reddit acts like he's carrying an entire continent on his back. If he finishes P17, he's still a hero."
  }
];

// Helper to get initials from driver name for fallback avatars
export const getDriverInitials = (name: string): string => {
  const parts = name.split(' ');
  if (parts.length >= 2) {
    return parts[0][0] + parts[parts.length - 1][0];
  }
  return name.substring(0, 2).toUpperCase();
};

