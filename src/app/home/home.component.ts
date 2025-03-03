import {Component, inject, OnInit} from '@angular/core';
import {Router, RouterModule} from '@angular/router';
import {ApiService} from '../../services/ApiService';
import {NgIf, NgFor} from '@angular/common';
import {Text} from '../../model/Text';
import {TextSelectCardComponent} from '../text-select-card/text-select-card.component';
import {FormsModule} from '@angular/forms';
import {Account, UserRole} from '../../model/Account';
import {AccountService} from '../../services/account.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, NgIf, NgFor, TextSelectCardComponent, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss', "../app.component.scss"]
})
export class HomeComponent implements OnInit {
  private router: Router = inject(Router);
  private selectedTextId: string | null = null;

  texts: Text[] = [];
  isLoading: boolean = true;
  error: string = "";
  isMenuOpen: boolean = false;
  joinGameCode: string = "";
  account: Account | null = null;
  deletingText: Text | null = null;

  constructor(private apiService: ApiService, private accountService: AccountService) {}

  ngOnInit() {
    this.accountService.init();
    const result = this.apiService.getTexts()

    result.subscribe((state) => {
      this.error = state.error;
      this.texts = Array.isArray(state.data) ? state.data : [];
      this.isLoading = state.isLoading;
    })

    this.accountService.account$.subscribe((account) => {
      this.account = account;
    })
  }

  openDeleteModal(text: Text) {
    this.deletingText = text;
  }

  closeDeleteModal() {
    this.deletingText = null;
  }

  deleteText() {
    if (this.deletingText) {
      this.apiService.deleteText(this.deletingText.id).subscribe({
        next: () => {
          this.texts = this.texts.filter(t => t.id !== this.deletingText!.id);
          this.closeDeleteModal();
        },
        error: (err: any) => {
          alert('Request Error:' + err.message);
        },
      });
    }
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
      alert('geef een geldige code aub');
    }
  }

  protected readonly UserRole = UserRole;
}
