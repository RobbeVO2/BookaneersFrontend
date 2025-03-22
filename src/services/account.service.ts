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
      if (key === "savedAccount") {
        this.setAccount(JSON.parse(val));
      }
    }
  }

  clearAllCookies() {
    document.cookie.split(";").forEach((cookie) => {
      const [name] = cookie.split("=");
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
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
