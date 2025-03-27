import {Component, inject, OnInit} from '@angular/core';
import {Router, RouterModule} from '@angular/router';
import {ApiService} from '../../services/ApiService';
import {NgClass, NgFor, NgIf} from '@angular/common';
import {Text} from '../../model/Text';
import {TextSelectCardComponent} from '../text-select-card/text-select-card.component';
import {FormsModule} from '@angular/forms';
import {Account, UserRole} from '../../model/Account';
import {AccountService} from '../../services/account.service';
import {ThemeService} from '../../services/theme.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, NgIf, NgFor, TextSelectCardComponent, FormsModule, NgClass],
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
  account: Account | null = null;
  deletingText: Text | null = null;
  currentPage: number | null = null;
  totalPages: number | null = null;
  textsPerPage: number | null = null;
  paginatedTexts: Text[] = [];
  playerCount: number | null = null;
  avatars: string[] = [];
  isMultiplayer: boolean = false;
  searchQuery: string = "";
  filteredTexts: Text[] | null = null;
  theme: string = 'neutral';
  displayedTexts: Text[] = [];

  constructor(private apiService: ApiService, private accountService: AccountService, private themeService: ThemeService) {}

  ngOnInit() {
    this.accountService.init();
    this.themeService.init();
    this.themeService.theme$.subscribe(theme => {
      this.theme = theme;
    })

    this.updateTexts();

    this.accountService.account$.subscribe((account) => {
      this.account = account;
    });
    this.avatars = [
      '/avatars/avatar1.png',
      '/avatars/avatar2.png',
      '/avatars/avatar3.png',
      '/avatars/avatar4.png',
      '/avatars/avatar5.png'
    ];


    window.addEventListener('resize', () => {
      this.currentPage = 1;
      this.updatePaginatedTexts()
    });
  }

  updateTexts() {
    const result = this.apiService.getTexts();

    result.subscribe((state) => {
      this.error = state.error;
      this.texts = Array.isArray(state.content) ? state.content : [];
      this.isLoading = state.isLoading;

      if (this.error === "" && !this.isLoading && this.texts.length > 0) {
        this.currentPage = 1;
        this.updatePaginatedTexts();
      }
    });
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
          this.updateTexts()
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
    this.isMultiplayer = false;
  }

  closeMenu() {
    this.isMenuOpen = false;
    this.selectedTextId = null;
    this.isMultiplayer = false;
    this.playerCount = null;
    this.avatars = [];

  }

  createGame(gameType: string) {
    if (gameType === 'MULTIPLAYER') {
      this.isMultiplayer = true;
    } else {
      this.startGame(gameType);
    }
  }

  startGame(gameType: string) {
    if (this.selectedTextId) {
      this.isLoading = true;
      this.apiService.createGame(this.selectedTextId, gameType, this.playerCount).subscribe({
        next: (response) => {
          this.router.navigate([`/game/${response}`]).catch((err: Error) => alert('Navigation Error: ' + err.message));
        },
        error: (err: Error) => {
          this.isLoading = false;
          alert('Error: ' + err.message);
        },
      });
    }
  }
  selectPlayers(count: number) {
    this.playerCount = count;
    this.avatars = this.generateAvatars(count);
  }
  generateAvatars(count: number): string[] {
    const availableAvatars = ['avatar1.png', 'avatar2.png', 'avatar3.png', 'avatar4.png', 'avatar5.png'];

    return availableAvatars.slice(0, count);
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

    if (screenWidth <= 768) {
      this.textsPerPage = 2;
    } else if (screenWidth <= 1200) {
      this.textsPerPage = 4
    } else if (screenWidth <= 2100) {
      this.textsPerPage = 6;
    } else {
      this.textsPerPage = 8;
    }

    let foundTexts: Text[];

    if (this.filteredTexts) {
      foundTexts = [...this.filteredTexts];
    } else {
      foundTexts = [...this.texts];
    }

    const startIndex = (this.currentPage! - 1) * this.textsPerPage!;
    this.paginatedTexts = foundTexts.slice(startIndex, startIndex + this.textsPerPage!);

    if (!this.account) this.displayedTexts = [...this.paginatedTexts];
    else this.displayedTexts = [...foundTexts];

    this.totalPages = this.calculateTotalPages();
  }



  calculateTotalPages(): number {
    let foundTexts: Text[];
    if (this.filteredTexts) {
      foundTexts = [...this.filteredTexts];
    } else {
      foundTexts = [...this.texts]
    }
    if (!this.textsPerPage || foundTexts.length === 0) {
      return 1;
    }
    return Math.ceil(foundTexts.length / this.textsPerPage);
  }

  filterTexts() {
    if (this.searchQuery === "") this.filteredTexts = null;
    else {
      this.filteredTexts = this.texts.filter(text => {
        const words = text.title.toLowerCase().split(/\s+/);
        let queryIsWord = false

        words.forEach((word: string) => {
          if (word.startsWith(this.searchQuery.toLowerCase().split(/\s+/)[0])) queryIsWord = true;
        })

        return (text.title.toLowerCase().includes(this.searchQuery) && queryIsWord)
      });
    }
    this.currentPage = 1;
    this.updatePaginatedTexts();
  }


  protected readonly UserRole = UserRole;
}

