import {Component, inject, OnInit} from '@angular/core';
import {Exercise} from '../../model/Exercise';
import {ScriptLoaderService} from '../../services/ScriptLoaderService';
import {NgClass, NgForOf, NgIf, SlicePipe} from '@angular/common';
import {ApiService} from '../../services/ApiService';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {FormsModule} from '@angular/forms';
import confetti from 'canvas-confetti';
import {Team} from '../../model/Team';
import {Game} from '../../model/Game';

@Component({
  selector: 'app-exercise',
  standalone: true,
  imports: [NgForOf, NgIf, FormsModule, NgClass, SlicePipe, RouterLink],
  templateUrl: './exercise.component.html',
  styleUrls: ['./exercise.component.scss', '../app.component.scss'],
})
export class ExerciseComponent implements OnInit {
  isLoading = true;
  isLoadingData = false;
  error: string | null = null;
  exercise: Exercise | null = null;
  flowerImg: string | null = null;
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
  playerCount: number = 0;
  avatars: string[] = ['avatar1.png', 'avatar2.png', 'avatar3.png', 'avatar4.png', 'avatar5.png'];
  currentTurn: number = 0;
  guessResult: 'correct' | 'incorrect' | 'none' = 'none';

  constructor(private scriptLoader: ScriptLoaderService, private apiService: ApiService, private router: Router) {
  }

  ngOnInit(): void {
    this.id = String(this.route.snapshot.params['id']);
    this.gameId = this.route.snapshot.paramMap.get('gameId');

    this.apiService.getExerciseById(this.id).subscribe((state) => {
      this.isLoadingData = state.isLoading;
      this.exercise = state.content;
      this.error = state.error;

      if (this.exercise) {
        const guessedLettersData: string = this.exercise.guessedLetters as string;
        this.guessedLetters = guessedLettersData ? guessedLettersData.split('') : [];
      }

      if (this.exercise != null && !this.isLoadingData && this.error == '') {
        this.flowerImg = "/flower/flower_" + this.exercise.flowerStage.toString() + ".png";
        this.word = '';
        this.exercise.letters.forEach(letter => {
          this.word += letter.character;
        });
      }
    });

    if (this.gameId) {
      const result = this.apiService.getGameById(this.gameId);

      result.subscribe((state) => {

        if (!state || !state.content) {
          console.error("Game data is undefined");
          return;
        }

        const game: Game = state.content;

        if (!game.teams || !Array.isArray(game.teams)) {
          console.error("Teams are undefined or not an array in game data", game);
          return;
        }

        const leesroversTeam = game.teams.find((team: Team) => team.role === "LEESRÔVERS");

        if (leesroversTeam) {
          this.playerCount = leesroversTeam.playerCount;
        } else {
          console.warn("No LEESROVERS team found", game.teams);
        }
      });
    }

    this.isLoading = false;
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

    if (this.exercise?.guessedLetters.includes(this.guessedLetter)) {
      alert("je hebt deze letter al geraden!");
      this.guessedLetter = '';
      return;
    }

    this.apiService.guessLetter(this.id!, this.guessedLetter.toLowerCase()).subscribe({
      next: (updatedExercise) => {
        this.exercise = updatedExercise;
        this.guessedLetters.push(this.guessedLetter.toLowerCase());

        if (this.word.toLowerCase().includes(this.guessedLetter.toLowerCase())) {
          this.guessResult = 'correct';
          this.triggerConfetti(500);
        } else {
          this.guessResult = 'incorrect';
          this.updateFlowerStage();
        }

        setTimeout(() => (this.guessResult = 'none'), 1000);
        this.guessedLetter = '';

        if (this.exercise!.letters.every(letter => letter.found)) {
          const audio = new Audio('/sounds/kids_cheering.mp3');
          audio.play().catch(error => console.error("Playback failed", error));
          this.isWordGuessed = true;
          this.endExercise();
          this.triggerConfetti(3000);
          this.showPopup = true;
          this.updateScore(true);
        }
        this.currentTurn = (this.currentTurn + 1) % this.playerCount;
      },
      error: (err) => {
        console.error("Error while guessing:", err);
      }
    });
  }


  endExercise() {
    this.apiService.endExercise(String(this.id), this.isWordGuessed).subscribe({});
  }

  updateFlowerStage() {
    this.apiService.updateFlowerStage(this.id!).subscribe({
      next: (updatedExercise) => {
        this.exercise = {...updatedExercise};
        this.flowerImg = `/flower/flower_${this.exercise.flowerStage.toString()}.png`;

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
    this.router.navigate([`/game/${this.gameId}`]);
  }

  triggerConfetti(duration: number) {
    const animationEnd = Date.now() + duration;
    const colors = ["#bb0000", "#ffffff", "#FFD700"];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: {x: 0},
        colors: colors,
      });

      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: {x: 1},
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

  updateScore(wordGuessed: boolean) {
    this.apiService.updateGameScore(this.gameId, wordGuessed).subscribe({
      error: (err) => {
        console.error("❌ Failed to update score:", err);
      }
    });
  }

  getAvatarClass(index: number): string {
    return index === this.currentTurn ? 'active-turn' : '';
  }

  hideHint(event: Event) {
    event.stopPropagation();
    const sentenceHint = document.getElementById('sentence');
    const synonymsHint = document.getElementById('synonyms');

    if (sentenceHint) sentenceHint.style.display = 'none';
    if (synonymsHint) synonymsHint.style.display = 'none';
  }
}


