export type NodeType =
  | "ENTRANCE"
  | "RECEPTION"
  | "CORRIDOR"
  | "JUNCTION"
  | "ROOM"
  | "LIFT"
  | "STAIR"
  | "OUTDOOR"
  | "PARKING"
  | "WASHROOM"
  | "OFFICE"
  | "LABORATORY";

export type EdgeType = "WALK" | "ROAD" | "STAIRS" | "LIFT" | "RAMP";

export type Node = {
  id: string;
  type: NodeType;
  name?: string;
  floorId: string;
  x: number;
  y: number;
  lat?: number;
  lng?: number;
  accessible?: boolean;
  searchable?: boolean;
};

export type Edge = {
  id: string;
  from: string;
  to: string;
  type: EdgeType;
  distance: number;
  accessible?: boolean;
  bidirectional?: boolean;
};

export type Floor = {
  id: string;
  buildingId: string;
  name: string;
  ordinal: number;
};

export type Building = {
  id: string;
  campusId: string;
  name: string;
  shortCode: string;
  color: string;
  lat: number;
  lng: number;
};

export type Campus = {
  id: string;
  name: string;
  slug: string;
  lat: number;
  lng: number;
};

export type Destination = {
  id: string;
  nodeId: string;
  name: string;
  category: string;
  aliases: string[];
  popularity: number;
};

// ── Seed demo data ────────────────────────────────────────────

export const campus: Campus = {
  id: "c1",
  name: "TKU Main Campus",
  slug: "main",
  lat: 12.9716,
  lng: 77.5946,
};

export const buildings: Building[] = [
  { id: "b1", campusId: "c1", name: "Admin Block", shortCode: "AB", color: "#4f46e5", lat: 12.9716, lng: 77.5946 },
  { id: "b2", campusId: "c1", name: "Library", shortCode: "LIB", color: "#16a34a", lat: 12.9720, lng: 77.5952 },
  { id: "b3", campusId: "c1", name: "Science Block", shortCode: "SB", color: "#ea580c", lat: 12.9710, lng: 77.5950 },
  { id: "b4", campusId: "c1", name: "Auditorium", shortCode: "AUD", color: "#db2777", lat: 12.9713, lng: 77.5940 },
];

export const floors: Floor[] = [
  { id: "f-ab-0", buildingId: "b1", name: "Ground Floor", ordinal: 0 },
  { id: "f-ab-1", buildingId: "b1", name: "First Floor", ordinal: 1 },
  { id: "f-lib-0", buildingId: "b2", name: "Ground Floor", ordinal: 0 },
  { id: "f-sb-0", buildingId: "b3", name: "Ground Floor", ordinal: 0 },
  { id: "f-aud-0", buildingId: "b4", name: "Ground Floor", ordinal: 0 },
  { id: "f-out", buildingId: "b1", name: "Outdoor", ordinal: -1 },
];

// Outdoor + indoor sample graph. Coordinates are lat/lng-ish for the map,
// x/y are used by the indoor 2D view.
export const nodes: Node[] = [
  // Outdoor
  { id: "n-gate", type: "ENTRANCE", name: "Main Gate", floorId: "f-out", x: 60, y: 500, lat: 12.9708, lng: 77.5938 },
  { id: "n-parking", type: "PARKING", name: "Visitor Parking", floorId: "f-out", x: 120, y: 480, lat: 12.9710, lng: 77.5941 },
  { id: "n-j1", type: "JUNCTION", floorId: "f-out", x: 260, y: 460, lat: 12.9712, lng: 77.5944 },
  { id: "n-j2", type: "JUNCTION", floorId: "f-out", x: 400, y: 380, lat: 12.9715, lng: 77.5947 },
  { id: "n-j3", type: "JUNCTION", floorId: "f-out", x: 500, y: 260, lat: 12.9718, lng: 77.5950 },
  { id: "n-ab-out", type: "ENTRANCE", name: "Admin Block Entrance", floorId: "f-out", x: 420, y: 300, lat: 12.9716, lng: 77.5946 },
  { id: "n-lib-out", type: "ENTRANCE", name: "Library Entrance", floorId: "f-out", x: 560, y: 220, lat: 12.9720, lng: 77.5952 },
  { id: "n-sb-out", type: "ENTRANCE", name: "Science Block Entrance", floorId: "f-out", x: 420, y: 220, lat: 12.9710, lng: 77.5950 },
  { id: "n-aud-out", type: "ENTRANCE", name: "Auditorium Entrance", floorId: "f-out", x: 300, y: 300, lat: 12.9713, lng: 77.5940 },

  // Admin Block Ground
  { id: "n-ab-g-recep", type: "RECEPTION", name: "Admin Reception", floorId: "f-ab-0", x: 200, y: 200 },
  { id: "n-ab-g-c1", type: "CORRIDOR", floorId: "f-ab-0", x: 320, y: 200 },
  { id: "n-ab-g-lift", type: "LIFT", name: "Lift A", floorId: "f-ab-0", x: 320, y: 120 },
  { id: "n-ab-g-stair", type: "STAIR", name: "Stair A", floorId: "f-ab-0", x: 320, y: 280 },
  { id: "n-ab-g-principal", type: "OFFICE", name: "Principal Office", floorId: "f-ab-0", x: 440, y: 200 },
  { id: "n-ab-g-wash", type: "WASHROOM", name: "Washroom", floorId: "f-ab-0", x: 440, y: 280 },

  // Admin Block First
  { id: "n-ab-1-lift", type: "LIFT", name: "Lift A", floorId: "f-ab-1", x: 320, y: 120 },
  { id: "n-ab-1-stair", type: "STAIR", name: "Stair A", floorId: "f-ab-1", x: 320, y: 280 },
  { id: "n-ab-1-c1", type: "CORRIDOR", floorId: "f-ab-1", x: 320, y: 200 },
  { id: "n-ab-1-r101", type: "ROOM", name: "Room 101 — Accounts", floorId: "f-ab-1", x: 200, y: 200 },
  { id: "n-ab-1-r102", type: "ROOM", name: "Room 102 — Placement Cell", floorId: "f-ab-1", x: 440, y: 200 },

  // Library
  { id: "n-lib-recep", type: "RECEPTION", name: "Library Desk", floorId: "f-lib-0", x: 200, y: 220 },
  { id: "n-lib-hall", type: "CORRIDOR", floorId: "f-lib-0", x: 340, y: 220 },
  { id: "n-lib-ref", type: "ROOM", name: "Reference Section", floorId: "f-lib-0", x: 440, y: 160 },
  { id: "n-lib-study", type: "ROOM", name: "Study Hall", floorId: "f-lib-0", x: 440, y: 280 },

  // Science Block
  { id: "n-sb-recep", type: "RECEPTION", name: "Science Reception", floorId: "f-sb-0", x: 200, y: 220 },
  { id: "n-sb-c1", type: "CORRIDOR", floorId: "f-sb-0", x: 320, y: 220 },
  { id: "n-sb-lab1", type: "LABORATORY", name: "Physics Lab", floorId: "f-sb-0", x: 440, y: 160 },
  { id: "n-sb-lab2", type: "LABORATORY", name: "Chemistry Lab", floorId: "f-sb-0", x: 440, y: 280 },

  // Auditorium
  { id: "n-aud-hall", type: "ROOM", name: "Main Hall", floorId: "f-aud-0", x: 320, y: 220 },
];

export const edges: Edge[] = [
  // Outdoor network
  ...bi("n-gate", "n-parking", "ROAD", 12),
  ...bi("n-parking", "n-j1", "ROAD", 20),
  ...bi("n-j1", "n-j2", "WALK", 25),
  ...bi("n-j2", "n-j3", "WALK", 22),
  ...bi("n-j1", "n-aud-out", "WALK", 30),
  ...bi("n-j2", "n-ab-out", "WALK", 18),
  ...bi("n-j2", "n-sb-out", "WALK", 22),
  ...bi("n-j3", "n-lib-out", "WALK", 15),
  // Building portals (outdoor → indoor)
  ...bi("n-ab-out", "n-ab-g-recep", "WALK", 6),
  ...bi("n-lib-out", "n-lib-recep", "WALK", 6),
  ...bi("n-sb-out", "n-sb-recep", "WALK", 6),
  ...bi("n-aud-out", "n-aud-hall", "WALK", 6),
  // Admin ground
  ...bi("n-ab-g-recep", "n-ab-g-c1", "WALK", 10),
  ...bi("n-ab-g-c1", "n-ab-g-lift", "WALK", 6),
  ...bi("n-ab-g-c1", "n-ab-g-stair", "WALK", 6),
  ...bi("n-ab-g-c1", "n-ab-g-principal", "WALK", 10),
  ...bi("n-ab-g-c1", "n-ab-g-wash", "WALK", 8),
  // Admin floor transitions
  ...bi("n-ab-g-lift", "n-ab-1-lift", "LIFT", 4),
  ...bi("n-ab-g-stair", "n-ab-1-stair", "STAIRS", 6),
  // Admin first
  ...bi("n-ab-1-lift", "n-ab-1-c1", "WALK", 6),
  ...bi("n-ab-1-stair", "n-ab-1-c1", "WALK", 6),
  ...bi("n-ab-1-c1", "n-ab-1-r101", "WALK", 10),
  ...bi("n-ab-1-c1", "n-ab-1-r102", "WALK", 10),
  // Library
  ...bi("n-lib-recep", "n-lib-hall", "WALK", 10),
  ...bi("n-lib-hall", "n-lib-ref", "WALK", 8),
  ...bi("n-lib-hall", "n-lib-study", "WALK", 8),
  // Science
  ...bi("n-sb-recep", "n-sb-c1", "WALK", 10),
  ...bi("n-sb-c1", "n-sb-lab1", "WALK", 8),
  ...bi("n-sb-c1", "n-sb-lab2", "WALK", 8),
];

function bi(from: string, to: string, type: EdgeType, distance: number): Edge[] {
  const base = `${from}__${to}`;
  return [
    { id: `${base}`, from, to, type, distance, bidirectional: true, accessible: type !== "STAIRS" },
    { id: `${base}__r`, from: to, to: from, type, distance, bidirectional: true, accessible: type !== "STAIRS" },
  ];
}

export const destinations: Destination[] = [
  { id: "d1", nodeId: "n-ab-g-principal", name: "Principal Office", category: "Administration", aliases: ["Principal", "HOD Office", "Principal Cabin"], popularity: 92 },
  { id: "d2", nodeId: "n-ab-1-r102", name: "Placement Cell", category: "Administration", aliases: ["Placements", "Career Cell"], popularity: 84 },
  { id: "d3", nodeId: "n-lib-recep", name: "Library", category: "Facility", aliases: ["Books", "Reading Room"], popularity: 97 },
  { id: "d4", nodeId: "n-lib-ref", name: "Reference Section", category: "Facility", aliases: ["Reference"], popularity: 45 },
  { id: "d5", nodeId: "n-sb-lab1", name: "Physics Lab", category: "Laboratory", aliases: ["Physics Laboratory"], popularity: 61 },
  { id: "d6", nodeId: "n-sb-lab2", name: "Chemistry Lab", category: "Laboratory", aliases: ["Chemistry Laboratory"], popularity: 58 },
  { id: "d7", nodeId: "n-aud-hall", name: "Auditorium", category: "Event Space", aliases: ["Main Hall", "Seminar Hall"], popularity: 77 },
  { id: "d8", nodeId: "n-ab-1-r101", name: "Accounts Office", category: "Administration", aliases: ["Fees", "Cashier"], popularity: 33 },
  { id: "d9", nodeId: "n-parking", name: "Visitor Parking", category: "Facility", aliases: ["Parking"], popularity: 55 },
];

export function nodeById(id: string): Node | undefined {
  return nodes.find((n) => n.id === id);
}
export function destinationById(id: string): Destination | undefined {
  return destinations.find((d) => d.id === id);
}
export function floorById(id: string): Floor | undefined {
  return floors.find((f) => f.id === id);
}
export function buildingById(id: string): Building | undefined {
  return buildings.find((b) => b.id === id);
}
