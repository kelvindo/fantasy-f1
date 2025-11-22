export type Driver = {
  id: string;           // e.g., "VER", "HAM"
  name: string;         // "Max Verstappen"
  team: string;         // "Red Bull Racing"
  teamColor: string;    // "#3671C6" etc.
  photoUrl?: string;    // local asset or CDN - main racing photo
  additionalPhotos?: {
    photo1?: string;  // Additional photo 1
    photo2?: string;  // Additional photo 2
    photo3?: string;  // Additional photo 3
  };
  nationality: string;  // "Netherlands"
  dateOfBirth?: string; // Date of birth in YYYY-MM-DD format
  debutYear?: number;   // F1 debut year
  interests?: string[]; // Array of interests/hobbies
  partner?: {
    name?: string | null;
    nationality?: string;
    occupation?: string;
    age?: number;
    relationshipLength?: string;
    status?: 'confirmed' | 'speculated' | 'unknown' | 'believed_single' | 'ended' | 'unconfirmed';
    notes?: string;
    rumoredPartners?: string[];
  };
  accolades: string[];  // Key achievements (e.g., ["3x World Champion", "60+ Wins"])
  funFacts: string[];   // 3 fun facts about the driver
  redditPerception?: string; // Reddit stereotype/perception of the driver
};

export type Player = {
  id: string;
  name: string;
};

export type Assignment = {
  playerId: string;
  driverId: string;
};

export type DraftPhase = "setup" | "draft" | "summary";

export type PickPhase = 
  | "idle"
  | "intro"     // show "Now picking: Alex"
  | "spinning"  // fast cycling through drivers
  | "slowing"   // slower cycling
  | "reveal";   // final driver shown

export type AnimationSpeedMode = "normal" | "fast";

export type DraftState = {
  phase: DraftPhase;
  players: Player[];
  drivers: Driver[];                 // static 20 list
  unassignedDriverIds: string[];     // remaining
  assignments: Assignment[];         // accumulated
  driversPerPlayer: number;
  currentPlayerIndex: number;
  currentPickIndex: number;          // global pick count, 0..(driversPerPlayer*N - 1)
  pickPhase: PickPhase;
  currentSlotDriverId?: string;      // driver currently shown in slot
  animationSpeedMode: AnimationSpeedMode; // for skip animations
  manualMode: boolean;                // if true, pause after each pick for manual confirmation
  waitingForManualContinue: boolean;  // true when paused waiting for continue button
  seed: string;                       // random seed for deterministic assignments
  instantMode: boolean;               // if true, assign all drivers immediately without animations
  precomputedPicks: string[];        // pre-computed driver IDs for each pick (deterministic)
};

