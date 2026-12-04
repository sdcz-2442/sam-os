// Weather widget and Weather app, in this order. The first one is the default.
export interface Place {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
}

export const places: Place[] = [
  { id: "duernten", name: "Dürnten", latitude: 47.2786, longitude: 8.8414 },
  { id: "barcelona", name: "Barcelona", latitude: 41.3874, longitude: 2.1686 },
  { id: "lleida", name: "Lleida", latitude: 41.6176, longitude: 0.62 },
  { id: "quito", name: "Quito", latitude: -0.1807, longitude: -78.4678 },
];
