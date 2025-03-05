import { Component } from '@angular/core';
import {ExerciseStats} from '../../model/Exercise';
import { ApiService } from '../../services/ApiService';
import { FormsModule } from '@angular/forms';
import {KeyValuePipe, NgForOf, NgIf} from '@angular/common';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [
    FormsModule,
    NgIf,
    NgForOf,
    KeyValuePipe
  ],
  templateUrl: './admin-panel.component.html',
  styleUrl: './admin-panel.component.scss'
})
export class AdminPanelComponent {
  error: string = "";
  isLoading: boolean = false;
  exercises: ExerciseStats[] = [];
  word: string = "";
  wrongGuessesPercentage: { [key: number]: number } = {};
  wordFoundPercentage: number = 0;

  constructor(private apiService: ApiService) {}

  searchExercises() {
    if (this.word !== "") {
      this.apiService.getExercisesByWord(this.word).subscribe((state) => {
        this.error = state.error;
        this.isLoading = state.isLoading;

        if (!this.isLoading && this.error === "") {
          this.exercises = Array.isArray(state.data) ? state.data : [];
          this.calculateWrongGuessesPercentage();
          this.calculateWordFoundPercentage();
        }
      });
    }
  }

  calculateWrongGuessesPercentage() {
    const wrongGuessesCount: { [wrongGuesses: number]: number } = {};

    this.exercises.forEach(exercise => {
      const wrongGuesses = exercise.wrongGuesses;
      if (wrongGuessesCount[wrongGuesses]) {
        wrongGuessesCount[wrongGuesses]++;
      } else {
        wrongGuessesCount[wrongGuesses] = 1;
      }
    });

    const totalExercises = this.exercises.length;

    for (const wrongGuesses in wrongGuessesCount) {
      const count = wrongGuessesCount[wrongGuesses];
      const percentage = (count / totalExercises) * 100;
      this.wrongGuessesPercentage[wrongGuesses] = parseFloat(percentage.toFixed(2));
    }
  }

  calculateWordFoundPercentage() {
    const successfulExercises = this.exercises.filter(exercise => exercise.isWordGuessed);
    this.wordFoundPercentage = parseFloat(((successfulExercises.length/this.exercises.length) * 100).toFixed(2))
  }

  protected readonly Object = Object;
}
