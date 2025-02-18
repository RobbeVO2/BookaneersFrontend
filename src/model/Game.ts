import {Text} from './Text';

export interface Game {
  text: Text,
  teams: Team[]
  code: string
}

export interface Team {
  playerCount: number;
  role: teamRole;
  score: number;
}

enum teamRole {
  BOOKANEERS,
  TEACHER
}
