export interface Team {
  playerCount: number;
  role: teamRole;
  score: number;
}

export enum teamRole {
  LEERKRACHT = "LEERKRACHT",
  LEESROVERS = "LEESROVERS"
}
