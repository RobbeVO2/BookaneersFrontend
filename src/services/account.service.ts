import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Account } from '../model/Account';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private accountSubject = new BehaviorSubject<Account | null>(null);
  account$: Observable<Account | null> = this.accountSubject.asObservable();

  constructor() {
    const savedAccount = localStorage.getItem('account');
    if (savedAccount) {
      this.accountSubject.next(JSON.parse(savedAccount));
    }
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
