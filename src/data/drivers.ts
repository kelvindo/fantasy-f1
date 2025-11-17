import { Driver } from '../types';

// Helper function to get local photo URL
const getPhotoUrl = (driverId: string): string => {
  // Local path in public folder, accessible at /images/drivers/
  return `/images/drivers/${driverId.toLowerCase()}.png`;
};

// Helper function to get additional photo URLs
const getAdditionalPhotoUrl = (driverId: string, type: 'partner' | 'street' | 'attractive'): string => {
  return `/images/drivers/${driverId.toLowerCase()}_${type}.jpg`;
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
      partner: getAdditionalPhotoUrl("NOR", "partner"),
      streetClothes: getAdditionalPhotoUrl("NOR", "street"),
      attractive: getAdditionalPhotoUrl("NOR", "attractive"),
    },
    age: 25,
    yearsInF1: 6,
    partner: {
      name: "Margarida Corceiro",
      nationality: "Portuguese",
      occupation: "Model, influencer",
      age: 21,
      relationshipLength: "Rumoured since 2023–2024",
      status: "speculated"
    },
    accolades: ["1 Win", "15 Podiums", "6 Pole Positions"],
    funFacts: [
      "Started karting at age 7 and won the Kartmasters British Grand Prix",
      "Known for his Twitch streaming and gaming content",
      "Youngest British driver to score a podium in F1 history"
    ]
  },
  {
    id: "PIA",
    name: "Oscar Piastri",
    team: "McLaren",
    teamColor: "#FF8000",
    nationality: "Australia",
    photoUrl: getPhotoUrl("PIA"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("PIA", "partner"),
      streetClothes: getAdditionalPhotoUrl("PIA", "street"),
      attractive: getAdditionalPhotoUrl("PIA", "attractive"),
    },
    age: 23,
    yearsInF1: 2,
    partner: {
      name: "Lily Zneimer",
      nationality: "British",
      occupation: "Student",
      age: 21,
      relationshipLength: "Since school years (~2018)",
      status: "confirmed"
    },
    accolades: ["Formula 2 Champion (2021)", "Formula 3 Champion (2020)", "2 Sprint Wins"],
    funFacts: [
      "Won three consecutive championships: Formula Renault, F3, and F2",
      "First driver to win F2 title as a rookie since Charles Leclerc",
      "Born in Melbourne, Australia, home of the Australian Grand Prix"
    ]
  },
  {
    id: "VER",
    name: "Max Verstappen",
    team: "Red Bull",
    teamColor: "#3671C6",
    nationality: "Netherlands",
    photoUrl: getPhotoUrl("VER"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("VER", "partner"),
      streetClothes: getAdditionalPhotoUrl("VER", "street"),
      attractive: getAdditionalPhotoUrl("VER", "attractive"),
    },
    age: 27,
    yearsInF1: 10,
    partner: {
      name: "Kelly Piquet",
      nationality: "Brazilian",
      occupation: "Model, influencer",
      age: 36,
      relationshipLength: "Since ~2020/2021",
      status: "confirmed"
    },
    accolades: ["4x World Champion", "60+ Wins", "40+ Pole Positions"],
    funFacts: [
      "Youngest driver to ever start an F1 race at 17 years old",
      "Son of former F1 driver Jos Verstappen",
      "Holds the record for most wins in a single season (19 wins in 2023)"
    ]
  },
  {
    id: "TSU",
    name: "Yuki Tsunoda",
    team: "Red Bull",
    teamColor: "#3671C6",
    nationality: "Japan",
    photoUrl: getPhotoUrl("TSU"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("TSU", "partner"),
      streetClothes: getAdditionalPhotoUrl("TSU", "street"),
      attractive: getAdditionalPhotoUrl("TSU", "attractive"),
    },
    age: 24,
    yearsInF1: 4,
    partner: undefined,
    accolades: ["Formula 2 Podium Finisher", "First Japanese driver in Red Bull since 2008"],
    funFacts: [
      "Known for his passionate radio messages and emotional reactions",
      "Started racing at age 4 in karting",
      "Moved to Italy at 18 to pursue racing career"
    ]
  },
  {
    id: "RUS",
    name: "George Russell",
    team: "Mercedes",
    teamColor: "#27F4D2",
    nationality: "United Kingdom",
    photoUrl: getPhotoUrl("RUS"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("RUS", "partner"),
      streetClothes: getAdditionalPhotoUrl("RUS", "street"),
      attractive: getAdditionalPhotoUrl("RUS", "attractive"),
    },
    age: 26,
    yearsInF1: 6,
    partner: {
      name: "Carmen Montero Mundt",
      nationality: "Spanish",
      occupation: "Finance professional / influencer",
      age: 26,
      relationshipLength: "Since 2020",
      status: "confirmed"
    },
    accolades: ["1 Win", "11 Podiums", "1 Pole Position"],
    funFacts: [
      "Won the GP3 Series and Formula 2 championships back-to-back",
      "Substituted for Lewis Hamilton at Mercedes in 2020 and nearly won",
      "Known as 'Mr. Saturday' for his qualifying prowess"
    ]
  },
  {
    id: "ANT",
    name: "Kimi Antonelli",
    team: "Mercedes",
    teamColor: "#27F4D2",
    nationality: "Italy",
    photoUrl: getPhotoUrl("ANT"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("ANT", "partner"),
      streetClothes: getAdditionalPhotoUrl("ANT", "street"),
      attractive: getAdditionalPhotoUrl("ANT", "attractive"),
    },
    age: 18,
    yearsInF1: 1,
    partner: {
      name: "Eliska Babickova",
      nationality: "Czech",
      occupation: "Karting driver / influencer",
      age: 20,
      relationshipLength: "Since ~2023",
      status: "confirmed"
    },
    accolades: ["Formula 2 Rookie", "Formula Regional European Champion (2023)"],
    funFacts: [
      "One of the most highly rated junior drivers in recent years",
      "Won multiple karting championships before moving to single-seaters",
      "Mercedes junior driver since age 11"
    ]
  },
  {
    id: "LEC",
    name: "Charles Leclerc",
    team: "Ferrari",
    teamColor: "#E8002D",
    nationality: "Monaco",
    photoUrl: getPhotoUrl("LEC"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("LEC", "partner"),
      streetClothes: getAdditionalPhotoUrl("LEC", "street"),
      attractive: getAdditionalPhotoUrl("LEC", "attractive"),
    },
    age: 27,
    yearsInF1: 7,
    partner: {
      name: "Alexandra Saint Mleux",
      nationality: "French",
      occupation: "Art student / influencer",
      age: 22,
      relationshipLength: "Since 2023",
      status: "confirmed"
    },
    accolades: ["5 Wins", "32 Podiums", "23 Pole Positions"],
    funFacts: [
      "Born and raised in Monaco, the only F1 driver from the principality",
      "Won GP3 and Formula 2 championships in consecutive years",
      "Close friend of Jules Bianchi, who was his godfather's son"
    ]
  },
  {
    id: "HAM",
    name: "Lewis Hamilton",
    team: "Ferrari",
    teamColor: "#E8002D",
    nationality: "United Kingdom",
    photoUrl: getPhotoUrl("HAM"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("HAM", "partner"),
      streetClothes: getAdditionalPhotoUrl("HAM", "street"),
      attractive: getAdditionalPhotoUrl("HAM", "attractive"),
    },
    age: 40,
    yearsInF1: 18,
    partner: undefined,
    accolades: ["7x World Champion", "103 Wins", "104 Pole Positions"],
    funFacts: [
      "Most successful F1 driver in history by race wins",
      "First and only Black driver in Formula 1",
      "Passionate about fashion, music, and environmental activism"
    ]
  },
  {
    id: "ALB",
    name: "Alexander Albon",
    team: "Williams",
    teamColor: "#64C4FF",
    nationality: "Thailand",
    photoUrl: getPhotoUrl("ALB"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("ALB", "partner"),
      streetClothes: getAdditionalPhotoUrl("ALB", "street"),
      attractive: getAdditionalPhotoUrl("ALB", "attractive"),
    },
    age: 28,
    yearsInF1: 5,
    partner: {
      name: "Lily Muni He",
      nationality: "Chinese-American",
      occupation: "Professional golfer",
      age: 25,
      relationshipLength: "Since 2019",
      status: "confirmed"
    },
    accolades: ["2 Podiums", "Formula 2 Runner-up"],
    funFacts: [
      "Half-Thai, half-British heritage",
      "Competed in karting against Max Verstappen as a child",
      "Known for his calm demeanor and technical feedback"
    ]
  },
  {
    id: "SAI",
    name: "Carlos Sainz",
    team: "Williams",
    teamColor: "#64C4FF",
    nationality: "Spain",
    photoUrl: getPhotoUrl("SAI"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("SAI", "partner"),
      streetClothes: getAdditionalPhotoUrl("SAI", "street"),
      attractive: getAdditionalPhotoUrl("SAI", "attractive"),
    },
    age: 30,
    yearsInF1: 10,
    partner: {
      name: "Rebecca Donaldson",
      nationality: "Scottish",
      occupation: "Model",
      age: 29,
      relationshipLength: "Since 2023",
      status: "confirmed"
    },
    accolades: ["3 Wins", "20 Podiums", "5 Pole Positions"],
    funFacts: [
      "Son of two-time World Rally Champion Carlos Sainz Sr.",
      "Nicknamed 'Smooth Operator' for his consistent driving style",
      "Won his first F1 race at Silverstone in 2022"
    ]
  },
  {
    id: "LAW",
    name: "Liam Lawson",
    team: "Racing Bulls",
    teamColor: "#6692FF",
    nationality: "New Zealand",
    photoUrl: getPhotoUrl("LAW"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("LAW", "partner"),
      streetClothes: getAdditionalPhotoUrl("LAW", "street"),
      attractive: getAdditionalPhotoUrl("LAW", "attractive"),
    },
    age: 22,
    yearsInF1: 1,
    partner: {
      name: "Hannah St John",
      nationality: "New Zealander",
      occupation: "Model / biomedical sciences graduate",
      relationshipLength: "Since ~2024",
      status: "confirmed"
    },
    accolades: ["Formula 2 Race Winner", "Super Formula Contender"],
    funFacts: [
      "First New Zealander in F1 since Brendon Hartley",
      "Impressed in substitute appearances for AlphaTauri in 2023",
      "Competed in Super Formula in Japan before F1"
    ]
  },
  {
    id: "HAD",
    name: "Isack Hadjar",
    team: "Racing Bulls",
    teamColor: "#6692FF",
    nationality: "France",
    photoUrl: getPhotoUrl("HAD"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("HAD", "partner"),
      streetClothes: getAdditionalPhotoUrl("HAD", "street"),
      attractive: getAdditionalPhotoUrl("HAD", "attractive"),
    },
    age: 20,
    yearsInF1: 1,
    partner: {
      name: "Lauren Fitzsimmons",
      nationality: "British",
      occupation: "Influencer / student",
      relationshipLength: "Rumoured 2024–2025",
      status: "speculated"
    },
    accolades: ["Formula 2 Race Winner", "Red Bull Junior Driver"],
    funFacts: [
      "Born in Paris, France",
      "Won multiple races in Formula 2 as a rookie",
      "Part of the Red Bull junior driver program"
    ]
  },
  {
    id: "STR",
    name: "Lance Stroll",
    team: "Aston Martin",
    teamColor: "#229971",
    nationality: "Canada",
    photoUrl: getPhotoUrl("STR"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("STR", "partner"),
      streetClothes: getAdditionalPhotoUrl("STR", "street"),
      attractive: getAdditionalPhotoUrl("STR", "attractive"),
    },
    age: 26,
    yearsInF1: 8,
    partner: undefined,
    accolades: ["1 Pole Position", "3 Podiums", "Youngest F1 Pole Sitter"],
    funFacts: [
      "Son of Aston Martin owner Lawrence Stroll",
      "Started karting at age 5",
      "Youngest driver to score points in F1 at the time (2017)"
    ]
  },
  {
    id: "ALO",
    name: "Fernando Alonso",
    team: "Aston Martin",
    teamColor: "#229971",
    nationality: "Spain",
    photoUrl: getPhotoUrl("ALO"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("ALO", "partner"),
      streetClothes: getAdditionalPhotoUrl("ALO", "street"),
      attractive: getAdditionalPhotoUrl("ALO", "attractive"),
    },
    age: 43,
    yearsInF1: 22,
    partner: {
      name: "Melissa Jiménez",
      nationality: "Spanish",
      occupation: "Sports journalist / TV presenter",
      age: 38,
      relationshipLength: "Since 2022–2023",
      status: "confirmed"
    },
    accolades: ["2x World Champion", "32 Wins", "22 Pole Positions"],
    funFacts: [
      "Oldest driver on the 2025 grid",
      "Won Le Mans 24 Hours twice and competed in Indy 500",
      "Known for his strategic racing and tire management skills"
    ]
  },
  {
    id: "OCO",
    name: "Esteban Ocon",
    team: "Haas",
    teamColor: "#B6BABD",
    nationality: "France",
    photoUrl: getPhotoUrl("OCO"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("OCO", "partner"),
      streetClothes: getAdditionalPhotoUrl("OCO", "street"),
      attractive: getAdditionalPhotoUrl("OCO", "attractive"),
    },
    age: 28,
    yearsInF1: 7,
    partner: {
      name: "Flavy Barla",
      nationality: "French",
      occupation: "Model / influencer",
      relationshipLength: "Rumoured since ~2023",
      status: "speculated"
    },
    accolades: ["1 Win", "3 Podiums", "GP3 Series Champion"],
    funFacts: [
      "Won his first F1 race at the 2021 Hungarian Grand Prix",
      "Childhood friend and karting rival of Pierre Gasly",
      "From a working-class family, funded early career through sponsorships"
    ]
  },
  {
    id: "BEA",
    name: "Oliver Bearman",
    team: "Haas",
    teamColor: "#B6BABD",
    nationality: "United Kingdom",
    photoUrl: getPhotoUrl("BEA"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("BEA", "partner"),
      streetClothes: getAdditionalPhotoUrl("BEA", "street"),
      attractive: getAdditionalPhotoUrl("BEA", "attractive"),
    },
    age: 19,
    yearsInF1: 1,
    partner: {
      name: "Alicia Torriani",
      nationality: "Italian",
      occupation: "Influencer / student",
      relationshipLength: "Rumoured 2024–2025",
      status: "speculated"
    },
    accolades: ["Formula 2 Race Winner", "F1 Debut Podium Contender"],
    funFacts: [
      "Made impressive F1 debut substituting for Carlos Sainz at Ferrari",
      "Won multiple Formula 2 races in 2024",
      "Ferrari Academy driver before joining Haas"
    ]
  },
  {
    id: "HUL",
    name: "Nico Hulkenberg",
    team: "Kick Sauber",
    teamColor: "#52E252",
    nationality: "Germany",
    photoUrl: getPhotoUrl("HUL"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("HUL", "partner"),
      streetClothes: getAdditionalPhotoUrl("HUL", "street"),
      attractive: getAdditionalPhotoUrl("HUL", "attractive"),
    },
    age: 37,
    yearsInF1: 13,
    partner: {
      name: "Eglė Ruskyte",
      nationality: "Lithuanian",
      occupation: "Fashion designer",
      age: 31,
      relationshipLength: "Since ~2015; married",
      status: "confirmed"
    },
    accolades: ["1 Pole Position", "Le Mans 24 Hours Winner"],
    funFacts: [
      "Holds the record for most F1 starts without a podium",
      "Won Le Mans 24 Hours in 2015 with Porsche",
      "Known for his consistency and technical feedback"
    ]
  },
  {
    id: "BOR",
    name: "Gabriel Bortoleto",
    team: "Kick Sauber",
    teamColor: "#52E252",
    nationality: "Brazil",
    photoUrl: getPhotoUrl("BOR"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("BOR", "partner"),
      streetClothes: getAdditionalPhotoUrl("BOR", "street"),
      attractive: getAdditionalPhotoUrl("BOR", "attractive"),
    },
    age: 20,
    yearsInF1: 1,
    partner: {
      name: "Isabella Bernardini",
      nationality: "Brazilian",
      occupation: "Influencer",
      relationshipLength: "Rumoured 2024–2025",
      status: "speculated"
    },
    accolades: ["Formula 3 Champion (2023)", "F1 Rookie"],
    funFacts: [
      "Won Formula 3 championship as a rookie",
      "First Brazilian driver in F1 since Felipe Massa",
      "Part of the Alpine Academy before joining Sauber"
    ]
  },
  {
    id: "GAS",
    name: "Pierre Gasly",
    team: "Alpine",
    teamColor: "#FF87BC",
    nationality: "France",
    photoUrl: getPhotoUrl("GAS"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("GAS", "partner"),
      streetClothes: getAdditionalPhotoUrl("GAS", "street"),
      attractive: getAdditionalPhotoUrl("GAS", "attractive"),
    },
    age: 28,
    yearsInF1: 7,
    partner: {
      name: "Francisca (Kika) Gomes",
      nationality: "Portuguese",
      occupation: "Model / influencer",
      age: 21,
      relationshipLength: "Since ~2022",
      status: "confirmed"
    },
    accolades: ["1 Win", "4 Podiums", "GP2 Series Champion"],
    funFacts: [
      "Won the 2020 Italian Grand Prix at Monza",
      "Childhood friend of Esteban Ocon, both from Normandy",
      "Competed in Formula E before returning to F1"
    ]
  },
  {
    id: "COL",
    name: "Franco Colapinto",
    team: "Alpine",
    teamColor: "#FF87BC",
    nationality: "Argentina",
    photoUrl: getPhotoUrl("COL"),
    additionalPhotos: {
      partner: getAdditionalPhotoUrl("COL", "partner"),
      streetClothes: getAdditionalPhotoUrl("COL", "street"),
      attractive: getAdditionalPhotoUrl("COL", "attractive"),
    },
    age: 21,
    yearsInF1: 1,
    partner: undefined,
    accolades: ["Formula 3 Race Winner", "F1 Rookie"],
    funFacts: [
      "First Argentine driver in F1 since Gastón Mazzacane",
      "Won races in Formula 3 and Formula Regional",
      "Part of the Williams Driver Academy before joining Alpine"
    ]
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

