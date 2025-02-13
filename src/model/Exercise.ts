import {Letter} from './Letter';

export interface Exercise {
  letters: Letter[];
  sentence: string;
  flowerStage: Stage;
  guessedLetters: string[];
  synonyms: string;
}

export enum Stage {
  EMPTY = "EMPTY",
  STEM = "STEM",
  LEAVES = "LEAVES",
  HEAD = "HEAD",
  PETAL1 = "PETAL1",
  PETAL2 = "PETAL2",
  PETAL3 = "PETAL3",
  PETAL4 = "PETAL4"
}
