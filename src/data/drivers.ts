import { Driver } from '../types';

// Helper function to get local photo URL
const getPhotoUrl = (driverId: string): string => {
  // Local path in public folder, accessible at /images/drivers/
  return `/images/drivers/${driverId.toLowerCase()}.png`;
};

export const DRIVERS: Driver[] = [
  {
    id: "NOR",
    name: "Lando Norris",
    team: "McLaren",
    teamColor: "#FF8000",
    nationality: "United Kingdom",
    photoUrl: getPhotoUrl("NOR")
  },
  {
    id: "PIA",
    name: "Oscar Piastri",
    team: "McLaren",
    teamColor: "#FF8000",
    nationality: "Australia",
    photoUrl: getPhotoUrl("PIA")
  },
  {
    id: "VER",
    name: "Max Verstappen",
    team: "Red Bull",
    teamColor: "#3671C6",
    nationality: "Netherlands",
    photoUrl: getPhotoUrl("VER")
  },
  {
    id: "TSU",
    name: "Yuki Tsunoda",
    team: "Red Bull",
    teamColor: "#3671C6",
    nationality: "Japan",
    photoUrl: getPhotoUrl("TSU")
  },
  {
    id: "RUS",
    name: "George Russell",
    team: "Mercedes",
    teamColor: "#27F4D2",
    nationality: "United Kingdom",
    photoUrl: getPhotoUrl("RUS")
  },
  {
    id: "ANT",
    name: "Kimi Antonelli",
    team: "Mercedes",
    teamColor: "#27F4D2",
    nationality: "Italy",
    photoUrl: getPhotoUrl("ANT")
  },
  {
    id: "LEC",
    name: "Charles Leclerc",
    team: "Ferrari",
    teamColor: "#E8002D",
    nationality: "Monaco",
    photoUrl: getPhotoUrl("LEC")
  },
  {
    id: "HAM",
    name: "Lewis Hamilton",
    team: "Ferrari",
    teamColor: "#E8002D",
    nationality: "United Kingdom",
    photoUrl: getPhotoUrl("HAM")
  },
  {
    id: "ALB",
    name: "Alexander Albon",
    team: "Williams",
    teamColor: "#64C4FF",
    nationality: "Thailand",
    photoUrl: getPhotoUrl("ALB")
  },
  {
    id: "SAI",
    name: "Carlos Sainz",
    team: "Williams",
    teamColor: "#64C4FF",
    nationality: "Spain",
    photoUrl: getPhotoUrl("SAI")
  },
  {
    id: "LAW",
    name: "Liam Lawson",
    team: "Racing Bulls",
    teamColor: "#6692FF",
    nationality: "New Zealand",
    photoUrl: getPhotoUrl("LAW")
  },
  {
    id: "HAD",
    name: "Isack Hadjar",
    team: "Racing Bulls",
    teamColor: "#6692FF",
    nationality: "France",
    photoUrl: getPhotoUrl("HAD")
  },
  {
    id: "STR",
    name: "Lance Stroll",
    team: "Aston Martin",
    teamColor: "#229971",
    nationality: "Canada",
    photoUrl: getPhotoUrl("STR")
  },
  {
    id: "ALO",
    name: "Fernando Alonso",
    team: "Aston Martin",
    teamColor: "#229971",
    nationality: "Spain",
    photoUrl: getPhotoUrl("ALO")
  },
  {
    id: "OCO",
    name: "Esteban Ocon",
    team: "Haas",
    teamColor: "#B6BABD",
    nationality: "France",
    photoUrl: getPhotoUrl("OCO")
  },
  {
    id: "BEA",
    name: "Oliver Bearman",
    team: "Haas",
    teamColor: "#B6BABD",
    nationality: "United Kingdom",
    photoUrl: getPhotoUrl("BEA")
  },
  {
    id: "HUL",
    name: "Nico Hulkenberg",
    team: "Kick Sauber",
    teamColor: "#52E252",
    nationality: "Germany",
    photoUrl: getPhotoUrl("HUL")
  },
  {
    id: "BOR",
    name: "Gabriel Bortoleto",
    team: "Kick Sauber",
    teamColor: "#52E252",
    nationality: "Brazil",
    photoUrl: getPhotoUrl("BOR")
  },
  {
    id: "GAS",
    name: "Pierre Gasly",
    team: "Alpine",
    teamColor: "#FF87BC",
    nationality: "France",
    photoUrl: getPhotoUrl("GAS")
  },
  {
    id: "COL",
    name: "Franco Colapinto",
    team: "Alpine",
    teamColor: "#FF87BC",
    nationality: "Argentina",
    photoUrl: getPhotoUrl("COL")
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

