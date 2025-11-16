import { Driver } from '../types';

export const DRIVERS: Driver[] = [
  {
    id: "NOR",
    name: "Lando Norris",
    team: "McLaren",
    teamColor: "#FF8000",
    nationality: "United Kingdom",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/L/LANNOR01_Lando_Norris/lannor01.png"
  },
  {
    id: "PIA",
    name: "Oscar Piastri",
    team: "McLaren",
    teamColor: "#FF8000",
    nationality: "Australia",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/O/OSCPIA01_Oscar_Piastri/oscpia01.png"
  },
  {
    id: "VER",
    name: "Max Verstappen",
    team: "Red Bull",
    teamColor: "#3671C6",
    nationality: "Netherlands",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/M/MAXVER01_Max_Verstappen/maxver01.png"
  },
  {
    id: "TSU",
    name: "Yuki Tsunoda",
    team: "Red Bull",
    teamColor: "#3671C6",
    nationality: "Japan",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/Y/YUKTSU01_Yuki_Tsunoda/yuktsu01.png"
  },
  {
    id: "RUS",
    name: "George Russell",
    team: "Mercedes",
    teamColor: "#27F4D2",
    nationality: "United Kingdom",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/G/GEORUS01_George_Russell/georus01.png"
  },
  {
    id: "ANT",
    name: "Kimi Antonelli",
    team: "Mercedes",
    teamColor: "#27F4D2",
    nationality: "Italy",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/K/KIMANT01_Kimi_Antonelli/kimant01.png"
  },
  {
    id: "LEC",
    name: "Charles Leclerc",
    team: "Ferrari",
    teamColor: "#E8002D",
    nationality: "Monaco",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/C/CHALEC01_Charles_Leclerc/chalec01.png"
  },
  {
    id: "HAM",
    name: "Lewis Hamilton",
    team: "Ferrari",
    teamColor: "#E8002D",
    nationality: "United Kingdom",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/L/LEWHAM01_Lewis_Hamilton/lewham01.png"
  },
  {
    id: "ALB",
    name: "Alexander Albon",
    team: "Williams",
    teamColor: "#64C4FF",
    nationality: "Thailand",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/A/ALEALB01_Alexander_Albon/alealb01.png"
  },
  {
    id: "SAI",
    name: "Carlos Sainz",
    team: "Williams",
    teamColor: "#64C4FF",
    nationality: "Spain",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/C/CARSAI01_Carlos_Sainz/carsai01.png"
  },
  {
    id: "LAW",
    name: "Liam Lawson",
    team: "Racing Bulls",
    teamColor: "#6692FF",
    nationality: "New Zealand",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/L/LIАLAW01_Liam_Lawson/lialaw01.png"
  },
  {
    id: "HAD",
    name: "Isack Hadjar",
    team: "Racing Bulls",
    teamColor: "#6692FF",
    nationality: "France",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/I/ISAHAD01_Isack_Hadjar/isahad01.png"
  },
  {
    id: "STR",
    name: "Lance Stroll",
    team: "Aston Martin",
    teamColor: "#229971",
    nationality: "Canada",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/L/LANSTR01_Lance_Stroll/lanstr01.png"
  },
  {
    id: "ALO",
    name: "Fernando Alonso",
    team: "Aston Martin",
    teamColor: "#229971",
    nationality: "Spain",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/F/FERALO01_Fernando_Alonso/feralo01.png"
  },
  {
    id: "OCO",
    name: "Esteban Ocon",
    team: "Haas",
    teamColor: "#B6BABD",
    nationality: "France",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/E/ESTOCO01_Esteban_Ocon/estoco01.png"
  },
  {
    id: "BEA",
    name: "Oliver Bearman",
    team: "Haas",
    teamColor: "#B6BABD",
    nationality: "United Kingdom",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/O/OLIBEA01_Oliver_Bearman/olibea01.png"
  },
  {
    id: "HUL",
    name: "Nico Hulkenberg",
    team: "Kick Sauber",
    teamColor: "#52E252",
    nationality: "Germany",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/N/NICHUL01_Nico_Hulkenberg/nichul01.png"
  },
  {
    id: "BOR",
    name: "Gabriel Bortoleto",
    team: "Kick Sauber",
    teamColor: "#52E252",
    nationality: "Brazil",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/G/GABBOR01_Gabriel_Bortoleto/gabbor01.png"
  },
  {
    id: "GAS",
    name: "Pierre Gasly",
    team: "Alpine",
    teamColor: "#FF87BC",
    nationality: "France",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/P/PIEGAS01_Pierre_Gasly/piegas01.png"
  },
  {
    id: "COL",
    name: "Franco Colapinto",
    team: "Alpine",
    teamColor: "#FF87BC",
    nationality: "Argentina",
    photoUrl: "https://www.formula1.com/content/dam/fom-website/drivers/F/FRACOL01_Franco_Colapinto/fracol01.png"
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

