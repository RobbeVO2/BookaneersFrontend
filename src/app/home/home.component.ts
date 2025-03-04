import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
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
  currentPage: number | null = null;
  totalPages: number | null = null;
  textsPerPage: number | null = null;
  paginatedTexts: Text[] = [];


  constructor(private apiService: ApiService, private accountService: AccountService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.accountService.init();
    const result = this.apiService.getTexts();

    result.subscribe((state) => {
      this.error = state.error;
      this.texts = Array.isArray(state.data) ? state.data : [];
      this.isLoading = state.isLoading;

      if (this.error === "" && !this.isLoading && this.texts.length > 0) {
        this.currentPage = 1;
        this.updatePaginatedTexts();
      }
    });

    this.accountService.account$.subscribe((account) => {
      this.account = account;
    });

    window.addEventListener('resize', () => this.updatePaginatedTexts());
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
          window.location.reload();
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

  nextPage() {
    if (this.currentPage! < this.totalPages!) {
      this.currentPage!++;
      this.updatePaginatedTexts();
    }
  }

  prevPage() {
    if (this.currentPage! > 1) {
      this.currentPage!--;
      this.updatePaginatedTexts();
    }
  }

  updatePaginatedTexts() {
    const screenWidth = window.innerWidth;

    if (screenWidth < 768) {
      this.textsPerPage = 2;
    } else if (screenWidth < 1200) {
      this.textsPerPage = 4
    } else if (screenWidth < 1800) {
      this.textsPerPage = 6;
    } else {
      this.textsPerPage = 8;
    }

    this.totalPages = this.calculateTotalPages();

    const startIndex = (this.currentPage! - 1) * this.textsPerPage!;
    this.paginatedTexts = this.texts.slice(startIndex, startIndex + this.textsPerPage!);
    this.cdr.detectChanges();
  }



  calculateTotalPages(): number {
    if (!this.textsPerPage || this.texts.length === 0) {
      return 1;
    }
    return Math.ceil(this.texts.length / this.textsPerPage);
  }


  protected readonly UserRole = UserRole;
}
