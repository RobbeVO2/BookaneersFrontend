import {Letter} from './Letter';

export interface Exercise {
  letters: Letter[];
  sentence: string;
  flowerStage: Stage;
  guessedLetters: string;
  synonyms: string;
  updateFlowerStage(): void;
}

export enum Stage {
  EMPTY = "EMPTY",
  STEM = "STEM",
  LEAVE1 = "LEAVE1",
  LEAVE2 = "LEAVE2",
  LEAVE3 = "LEAVE3",
  LEAVE4 = "LEAVE4",
  HEAD = "HEAD",
  CENTER = "CENTER",
  PETAL1 = "PETAL1",
  PETAL2 = "PETAL2",
  PETAL3 = "PETAL3",
  PETAL4 = "PETAL4"
}

export interface ExerciseStats {
  exercise: Exercise;
  wrongGuesses: number;
  isWordGuessed: boolean;
}
