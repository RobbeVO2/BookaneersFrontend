import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import {Account} from '../model/Account';
import {ApiService} from './ApiService';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private accountSubject = new BehaviorSubject<Account | null>(null);
  account$: Observable<Account | null> = this.accountSubject.asObservable();

  constructor(private apiService: ApiService) {}

  init() {
    const cookies = document.cookie.split('; ');
    for (const cookie of cookies) {
      const [key, val] = cookie.split('=');
      if (key === "savedAccount") {
        this.setAccount(JSON.parse(val));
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

  setAccount(account: Account) {
    document.cookie = `savedAccount=${JSON.stringify(account)}; path=/; SameSite=Lax`;
    this.accountSubject.next(account);
  }

  logout(): void {
    document.cookie = `savedAccount=${null}; path=/; SameSite=Lax`
    this.accountSubject.next(null);
  }
}
