import { Component, inject, OnInit } from '@angular/core';
import { Exercise } from '../../model/Exercise';
import { ScriptLoaderService } from '../../services/ScriptLoaderService';
import { NgClass, NgForOf, NgIf } from '@angular/common';
import { ApiService } from '../../services/ApiService';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { WebsocketService } from '../../websockets/WebsocketService';
import confetti from 'canvas-confetti';
import { Fireworks } from 'fireworks-js';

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

  makeGuess() {
    if (!this.guessedLetter || this.guessedLetter.length !== 1) return;

    const normalizedGuessedLetter = this.guessedLetter.toLowerCase();

    if (this.guessedLetters.includes(normalizedGuessedLetter)) {
      alert("Je hebt deze letter al geraden!");
      this.guessedLetter = '';
      return;
    }

    this.apiService.guessLetter(this.id!, normalizedGuessedLetter).subscribe({
      next: (updatedExercise) => {
        this.exercise = updatedExercise;
        this.guessedLetters.push(normalizedGuessedLetter);

        if (this.word.toLowerCase().includes(normalizedGuessedLetter)) {
          this.guessResult = 'correct';
          this.triggerConfetti(500);
        } else {
          this.guessResult = 'incorrect';
          this.updateFlowerStage();
        }

        setTimeout(() => (this.guessResult = 'none'), 1000);
        this.guessedLetter = '';

        if (this.exercise!.letters.every(letter => letter.found)) {
          this.isWordGuessed = true;
          this.triggerConfetti(3000);
          this.triggerFireworks();
          this.showPopup = true;
        }
      },
      error: (err) => {
        console.error("Error while guessing:", err);
        this.error = "Er is een fout opgetreden bij het raden.";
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

  triggerFireworks() {
    const container = document.createElement('div');
    document.body.appendChild(container);
    container.style.position = 'fixed';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '100vw';
    container.style.height = '100vh';
    container.style.pointerEvents = 'none';

    const fireworks = new Fireworks(container, {
      autoresize: true,
      opacity: 1,
      acceleration: 1.02,
      friction: 0.98,
      gravity: 1.5,
      particles: 100,
      traceLength: 5,
      traceSpeed: 10,
      explosion: 10,
      intensity: 30,
      flickering: 50,
    });
    fireworks.start();

    setTimeout(() => {
      fireworks.stop();
      document.body.removeChild(container);
    }, 8000);
  }
}
