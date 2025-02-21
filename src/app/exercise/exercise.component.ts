import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {Exercise} from '../../model/Exercise';
import {ScriptLoaderService} from '../../services/ScriptLoaderService';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {ApiService} from '../../services/ApiService';
import {ActivatedRoute, Router} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {WebsocketService} from '../../websockets/WebsocketService';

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

  constructor(private cdr: ChangeDetectorRef,private scriptLoader: ScriptLoaderService, private apiService: ApiService, private router: Router , private wsService: WebsocketService) {
  }

  ngOnInit(): void {
    this.id = String(this.route.snapshot.params['id']);
    const result = this.apiService.getExerciseById(this.id);

    result.subscribe((state) => {
      this.isLoading = state.isLoading;
      this.exercise = state.data;
      this.error = state.error;

      if (this.exercise) {
        this.guessedLetters = this.exercise.guessedLetters || [];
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
        } else {
          this.guessResult = 'incorrect';
          this.updateFlowerStage();
        }

        setTimeout(() => (this.guessResult = 'none'), 1000);
        this.guessedLetter = '';

        if (this.exercise!.letters.every(letter => letter.found)) {
          this.isWordGuessed = true;
          setTimeout(() => {
            this.wsService.emitNavigation(`/game/${this.gameId}/exercise/${this.id}`,`/game/${this.gameId}`)}, 20000);
        }
      },
      error: (err) => {
        console.error("Error while guessing:", err);
        this.error = "Er is een fout opgetreden bij het raden.";
      }
    });
  }

  updateFlowerStage() {
    const stages = [
      'EMPTY', 'STEM', 'LEAVE1', 'LEAVE2', 'LEAVE3', 'LEAVE4',
      'HEAD', 'CENTER', 'PETAL1', 'PETAL2', 'PETAL3', 'PETAL4'
    ];
    const currentStageIndex = stages.indexOf(this.exercise!.flowerStage);

    if (currentStageIndex < stages.length - 1) {

      this.apiService.updateFlowerStage(this.id!).subscribe({
        next: (updatedExercise) => {

          this.exercise = { ...updatedExercise };
          this.testFlowerImg = `/flower/flower_${this.exercise.flowerStage.toString()}.png`;
          this.cdr.detectChanges();

          if (this.exercise.flowerStage === 'PETAL4') {
            setTimeout(() => {
              this.wsService.emitNavigation(`/game/${this.gameId}/exercise/${this.id}`,`/game/${this.gameId}`)}, 20000);
          }

        },
        error: (err) => {
          console.error("API error:", err);
          this.error = "Fout bij het updaten van de bloem.";
        }
      });
    } else {
      console.log("No update needed, already at last stage.");
    }
  }


}
