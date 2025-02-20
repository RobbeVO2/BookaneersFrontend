import {Component, inject} from '@angular/core';
import {Router, RouterModule} from '@angular/router';
import {ApiService} from '../../services/ApiService';
import {NgIf, NgFor} from '@angular/common';
import {Text} from '../../model/Text';
import {TextSelectCardComponent} from '../text-select-card/text-select-card.component';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, NgIf, NgFor, TextSelectCardComponent, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss', "../app.component.scss"]
})
export class HomeComponent {
  private router: Router = inject(Router);
  private selectedTextId: string | null = null;
  testGameId: string = "e1bd0ff9-6d42-498e-b0e8-233141a5aa4c";

  texts: Text[] = [];
  isLoading: boolean = true;
  error: string = "";
  isMenuOpen: boolean = false;
  joinGameCode: string = "";

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    const result = this.apiService.getTexts()

    result.subscribe((state) => {
      this.error = state.error;
      this.texts = Array.isArray(state.data) ? state.data : [];
      this.isLoading = state.isLoading;
    })
  }

  openMenu(textId: string) {
    this.selectedTextId = textId;
    this.isMenuOpen = true;
  }

  closeMenu() {
    this.isMenuOpen = false;
    this.selectedTextId = null;
  }

  createGame(gameType: string) {
    if (gameType && this.selectedTextId) {
      this.isLoading = true;
      this.apiService.createGame(this.selectedTextId, gameType).subscribe({
        next: (response) => {
          this.router.navigate([`/game/${response}`])
            .catch((err : Error) => alert('Navigation Error:' + err.message));
        },
        error: (err : Error) => {
          this.isLoading = false
          alert('Navigation Error:' + err.message)
        },
      });
    }
  }

  joinGame(code: string) {
    if (code) {
      this.apiService.joinGame(code).subscribe({
        next: (response) => {
          this.router.navigate([`/game/${response}`])
            .catch((err : Error) => alert('Navigation Error:' + err.message));
        },
        error: (err : Error) => {
          this.isLoading = false
          alert('Navigation Error:' + err.message)
        },
      })
    } else {
      alert('Please enter a valid game code');
    }
  }
}
