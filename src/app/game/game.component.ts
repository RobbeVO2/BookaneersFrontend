import {Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {ApiService} from '../../services/ApiService';
import {CommonModule} from '@angular/common';
import {Game, GameType} from '../../model/Game';
import {ThemeService} from '../../services/theme.service';
import {Account, UserRole} from '../../model/Account';
import {AccountService} from '../../services/account.service';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.scss', '../app.component.scss']
})
export class GameComponent implements OnInit {
  private route: ActivatedRoute = inject(ActivatedRoute);

  id: string | null = null;
  gameData: Game | null = null;
  selectedWord: string | null = null;
  loadingMessage: string = "";
  error: string = '';
  theme: string = 'neutral';
  account: Account | null = null;

  constructor(private apiService: ApiService, private themeService: ThemeService, private router: Router, private accountService: AccountService) {}

  ngOnInit(): void {
    this.themeService.init();
    this.themeService.theme$.subscribe(theme => {
      this.theme = theme;
    })

    this.accountService.init();
    this.accountService.account$.subscribe((account: Account | null) => {
      this.account = account;
    })

    this.id = this.route.snapshot.paramMap.get('id');

    if (this.id) {
      this.apiService.getGameById(this.id).subscribe({
        next: (state) => {
          if (state.isLoading) this.loadingMessage = "spel laden..."
          else this.loadingMessage = "";
          if (!state.isLoading && state.content) {
            this.gameData = state.content;
          } else if (state.error) {
            this.error = state.error;
          }
        },
        error: (err) => console.error('Error fetching game:', err),
      });
    }
  }

  selectWord(): void {
    const selection = window.getSelection();
    if (selection) {
      const selectedText = selection.toString().trim();

      if (selectedText.split(/\s+/).length === 1) {
        this.selectedWord = selectedText.replace(".", "").replace("?", "").replace("!", "").replace(";", "").replace(",", "").replace(":", "").replace("\"", "");
      } else {
        this.selectedWord = null;
      }
    }
  }

  selectDifficultWord(): void {
    const content = this.gameData?.text.content;
    if (content) {
      let difficultWords = content.split(/\s+/).filter(word => word.replace(".", "").replace("?", "").replace("!", "").replace(";", "").replace(",", "").replace(":", "").replaceAll("\"", "").replaceAll("'", "").replaceAll("`", "").length >= 5);
      if (difficultWords.length > 0) {
        this.selectedWord = difficultWords[Math.floor(Math.random() * difficultWords.length)];
        this.selectedWord = this.selectedWord.replace(".", "").replace("?", "").replace("!", "").replace(";", "").replace(",", "").replace(":", "").replaceAll("\"", "").replaceAll("'", "").replaceAll("`", "");
        if (this.gameData?.type === GameType.SINGLE_PLAYER) this.createExercise();
      }
    }
  }


  createExercise(): void {
    if (this.selectedWord && this.id) {
      this.theme = "cloudy"
      this.loadingMessage = "oefening wordt gemaakt. eventjes geduld..."
      this.apiService.createExerciseFromWord(this.selectedWord, this.id).subscribe((response: {id: string}) => {
        this.router.navigate([`/game/${this.id}/exercise/${response.id}`])
      });
    }
  }

  convertText(text: string) {
    if (this.gameData != null && this.loadingMessage === "" && this.error == '' && text.length > 0) {
      this.apiService.playSpeech(text)
    }
  }

  protected readonly GameType = GameType;
  protected readonly teamLabels = teamLabels;
  protected readonly UserRole = UserRole;
}

const teamLabels: Record<string, string> = {
  LEESRÔVERS: "lees^rovers",
  COMPUTER: "computer",
};
