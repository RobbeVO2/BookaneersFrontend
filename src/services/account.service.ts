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
    this.apiService.checkSession().subscribe(sessionID => {
      const storedSession = localStorage.getItem('sessionID');

      if (storedSession !== sessionID) {
        localStorage.clear();
        localStorage.setItem('sessionID', sessionID);
      }
    });
  }

  setAccount(account: Account) {
    this.accountSubject.next(account);
  }

  logout(): void {
    this.accountSubject.next(null);
  }
}
