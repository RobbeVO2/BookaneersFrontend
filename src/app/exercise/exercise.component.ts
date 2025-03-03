import { Component, inject, OnInit } from '@angular/core';
import { Exercise } from '../../model/Exercise';
import { ScriptLoaderService } from '../../services/ScriptLoaderService';
import { NgClass, NgForOf, NgIf } from '@angular/common';
import { ApiService } from '../../services/ApiService';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { WebsocketService } from '../../websockets/WebsocketService';
import { Team } from '../../model/Team';
import confetti from 'canvas-confetti';
import {Game} from '../../model/Game';

@Component({
  selector: 'app-exercise',
  standalone: true,
  imports: [NgForOf, NgIf, FormsModule, NgClass],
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
  isWordGuessed: boolean = false;
  gameId: string | null = null;
  isDropdownOpen: boolean = false;
  showPopup: boolean = false;
  remainingSteps: number = 11;


  constructor(private scriptLoader: ScriptLoaderService, private apiService: ApiService, private router: Router, private wsService: WebsocketService) {}

  ngOnInit(): void {
    this.id = String(this.route.snapshot.params['id']);
    const result = this.apiService.getExerciseById(this.id);

    result.subscribe((state) => {
      this.isLoading = state.isLoading;
      this.exercise = state.data;
      this.error = state.error;

      if (this.exercise) {
        const guessedLettersData: string = this.exercise.guessedLetters as string;

        this.guessedLetters = guessedLettersData ? guessedLettersData.split('') : [];
      }

      if (this.exercise != null && !this.isLoading && this.error == '') {
        this.testFlowerImg = "/flower/flower_" + this.exercise.flowerStage.toString() + ".png";
        this.word = '';
        this.exercise.letters.forEach(letter => {
          this.word += letter.character;
        });
      }
    });

    this.scriptLoader.loadScript('/scripts/exerciseEvents.js');
    this.gameId = this.route.snapshot.paramMap.get('gameId');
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

  guessResult: 'correct' | 'incorrect' | 'none' = 'none';

  private isGuessProcessing: boolean = false;

  makeGuess() {
    if (!this.guessedLetter || this.guessedLetter.length !== 1 || this.isGuessProcessing) return;
    console.log("makeGuess() TRIGGERED with letter:", this.guessedLetter, "at", new Date().toISOString());


    this.isGuessProcessing = true;
    console.log("makeGuess() called with letter:", this.guessedLetter);

    this.apiService.guessLetter(this.id!, this.guessedLetter.toLowerCase()).subscribe({
      next: (updatedExercise) => {
        this.exercise = updatedExercise;
        this.guessedLetters.push(this.guessedLetter.toLowerCase());

        if (this.word.toLowerCase().includes(this.guessedLetter.toLowerCase())) {
          console.log("Correct guess!");
          this.guessResult = 'correct';
          this.triggerConfetti(500);
        } else {
          console.log("Incorrect guess, updating flower stage...");
          this.guessResult = 'incorrect';
          this.updateFlowerStage();
        }

        setTimeout(() => (this.guessResult = 'none'), 1000);
        this.guessedLetter = '';

        if (this.exercise!.letters.every(letter => letter.found)) {
          console.log("Word guessed correctly! Updating score...");
          this.isWordGuessed = true;
          this.triggerConfetti(3000);
          this.showPopup = true;
          this.updateScore(true);
        }
      },
      error: (err) => {
        console.error("Error while guessing:", err);
      },
      complete: () => {
        this.isGuessProcessing = false; // Reset flag when done
      }
    });
  }


  updateFlowerStage() {
    this.apiService.updateFlowerStage(this.id!).subscribe({
      next: (updatedExercise) => {
        this.exercise = { ...updatedExercise };
        this.testFlowerImg = `/flower/flower_${this.exercise.flowerStage.toString()}.png`;

        if (this.exercise.flowerStage === 'PETAL4') {
          this.showPopup = true;
          this.updateScore(false);
        }

        if (this.remainingSteps > 0) {
          this.remainingSteps--;
        }
      },
      error: (err) => {
        console.error("API error:", err);
        this.error = "Fout bij het updaten van de bloem.";
      }
    });
  }

  goBackToGame() {
    this.wsService.emitNavigation(`/game/${this.gameId}/exercise/${this.id}`, `/game/${this.gameId}`);
  }

  triggerConfetti(duration: number) {
    const animationEnd = Date.now() + duration;
    const colors = ["#bb0000", "#ffffff", "#FFD700"];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });

      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < animationEnd) {
        requestAnimationFrame(frame);
      }
    })();
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }


  private lastScoreUpdateTime: number = 0;
  private isScoreUpdating: boolean = false;

  updateScore(wordGuessed: boolean) {
    const now = Date.now();

    console.log(`🟢 updateScore(${wordGuessed}) CALLED at`, new Date().toISOString());

    if (!this.gameId) {
      return;
    }

    if (this.isScoreUpdating || (now - this.lastScoreUpdateTime < 5000)) {
      return;
    }

    this.isScoreUpdating = true;
    this.lastScoreUpdateTime = now;

    this.apiService.getGameById(this.gameId).subscribe({
      next: (response) => {

        this.apiService.updateGameScore(this.gameId, wordGuessed).subscribe({
          next: () => {
            console.log('✅✅ Score updated successfully at', new Date().toISOString());
          },
          error: (err) => {
            console.error("❌ Failed to update score:", err);
          },
          complete: () => {
            this.isScoreUpdating = false;
          }
        });
      },
      error: (err) => {
        console.error("❌ Failed to fetch game:", err);
        this.isScoreUpdating = false;
      },
    });
  }


}
