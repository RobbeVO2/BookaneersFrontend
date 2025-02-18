export interface Team {
  playerCount: number;
  role: teamRole;
  score: number;
}

enum teamRole {
  BOOKANEERS,
  TEACHER
}
