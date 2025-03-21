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

    this.apiService.checkSession().subscribe(sessionID => {
      for (const cookie of cookies) {
        const [key, val] = cookie.split('=');
        if (key === "sessionID") {
          if (val !== sessionID) {
            this.clearAllCookies();
            document.cookie = `sessionID=${sessionID}; path=/; SameSite=Lax`;
          }
        }
      }
    });

    for (const cookie of cookies) {
      const [key, val] = cookie.split('=');
      if (key === "savedTheme") {
        this.setTheme(val.replace(/^"|"$/g, ''));
      }
    }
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
