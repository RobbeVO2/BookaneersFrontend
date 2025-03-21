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

  clearAllCookies() {
    document.cookie.split(";").forEach((cookie) => {
      const [name] = cookie.split("=");
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    });
  }

  setTheme(theme: string) {
    document.cookie = `savedTheme=${theme}; path=/; SameSite=Lax`;
    this.themeSubject.next(theme);
  }
}
