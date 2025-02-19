import {TextData} from './Text';
import {Team} from './Team';

export interface Game {
  text: TextData,
  teams: Team[]
  code: string
}
