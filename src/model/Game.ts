import {Text} from './Text';
import {Team} from './Team';

export interface Game {
  text: Text,
  teams: Team[]
  code: string
}
