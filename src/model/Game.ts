import {TextData} from './Text';
import {Team} from './Team';

export interface Game {
  text: TextData,
  teams: Team[]
  code: string,
  type: GameType
}

export enum GameType {
  MULTIPLAYER = "MULTIPLAYER",
  SINGLE_PLAYER = "SINGLE_PLAYER",
}
