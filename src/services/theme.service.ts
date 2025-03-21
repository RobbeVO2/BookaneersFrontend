import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import {ApiService} from './ApiService';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private themeSubject = new BehaviorSubject<string>('neutral');
  theme$: Observable<string> = this.themeSubject.asObservable();

  constructor(private apiService: ApiService) {
  }

  init() {
    const cookies = document.cookie.split('; ');
    for (const cookie of cookies) {
      const [key, val] = cookie.split('=');
      if (key === "savedTheme") {
        this.setTheme(val.replace(/^"|"$/g, ''));
      }
    }

    this.apiService.checkSession().subscribe(sessionID => {
      const storedSession = localStorage.getItem('sessionID');

      if (storedSession !== sessionID) {
        localStorage.clear();
        localStorage.setItem('sessionID', sessionID);
      }
    });
  }

  setTheme(theme: string) {
    document.cookie = `savedTheme=${theme}; path=/; SameSite=Lax`;
    this.themeSubject.next(theme);
  }
}
