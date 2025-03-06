import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import {Account} from '../model/Account';
import {ApiService} from './ApiService';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private themeSubject = new BehaviorSubject<string>('Neutraal');
  theme$: Observable<string> = this.themeSubject.asObservable();

  constructor(private apiService: ApiService) {
  }

  init() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      this.themeSubject.next(savedTheme.replace(/^"|"$/g, ''));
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
    localStorage.setItem('theme', JSON.stringify(theme));
    this.themeSubject.next(theme);
  }
}
