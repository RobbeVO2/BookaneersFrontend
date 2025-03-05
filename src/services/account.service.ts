import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Account } from '../model/Account';
import {ApiService} from './ApiService';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private accountSubject = new BehaviorSubject<Account | null>(null);
  account$: Observable<Account | null> = this.accountSubject.asObservable();

  constructor(private apiService: ApiService) {}

  init() {
    const savedAccount = localStorage.getItem('account');
    if (savedAccount) {
      this.accountSubject.next(JSON.parse(savedAccount));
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
    localStorage.setItem('account', JSON.stringify(account));
    this.accountSubject.next(account);
  }

  logout(): void {
    localStorage.removeItem('account');
    this.accountSubject.next(null);
  }
}
