import { Component, inject, OnInit } from '@angular/core';
import { Exercise } from '../../model/Exercise';
import { ScriptLoaderService } from '../../services/ScriptLoaderService';
import { NgForOf, NgIf } from '@angular/common';
import { ApiService } from '../../services/ApiService';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-exercise',
  standalone: true,
  imports: [NgForOf, NgIf, FormsModule],
  templateUrl: './exercise.component.html',
  styleUrls: ['./exercise.component.scss', '../app.component.scss'],
})

export class ExerciseComponent implements OnInit {
  isLoading = true;
  error: string | null = null;
  exercise: Exercise | null = null;
  testFlowerImg: string | null = null;
  route: ActivatedRoute = inject(ActivatedRoute);
  id: string | null = null;
  word: string = '';
  guessedLetter: string = '';
  guessedLetters: string[] = [];

  constructor(private scriptLoader: ScriptLoaderService, private apiService: ApiService) {}

  ngOnInit(): void {
    this.id = String(this.route.snapshot.params['id']);
    const result = this.apiService.getExerciseById(this.id);
    result.subscribe((state) => {
      if (this.exercise) {
        this.guessedLetters = this.exercise.guessedLetters || [];
      }
    });

    result.subscribe((state) => {
      this.isLoading = state.isLoading;
      this.exercise = state.data;
      this.error = state.error;

      if (this.exercise != null && !this.isLoading && this.error == '') {
        this.testFlowerImg = "/flower/flower_" + this.exercise.flowerStage.toString() + ".png";
        this.word = '';
        this.exercise.letters.forEach(letter => {
          this.word += letter.character;
        });
      }
    });

    this.scriptLoader.loadScript('/scripts/exerciseEvents.js');
  }

  convertText(text: string) {
    if (this.exercise != null && !this.isLoading && this.error == '' && text.length > 0) {
      this.apiService.playSpeech(text);
    }
  }

  validateInput() {
    if (!/^[a-zA-Z]$/.test(this.guessedLetter)) {
      this.guessedLetter = '';
    }
  }

  makeGuess() {
    if (!this.guessedLetter || this.guessedLetter.length !== 1) return;

    if (this.guessedLetters.includes(this.guessedLetter)) {
      alert("Je hebt deze letter al geraden!");
      this.guessedLetter = '';
      return;
    }

    this.guessedLetters.push(this.guessedLetter);

    this.apiService.guessLetter(this.id!, this.guessedLetter)
      .subscribe({
        next: (updatedExercise) => {
          this.exercise = updatedExercise;
          this.guessedLetter = '';
        },
        error: (err) => {
          console.error("Error while guessing:", err);
          this.error = "Er is een fout opgetreden bij het raden.";
        }
      });
  }
}
