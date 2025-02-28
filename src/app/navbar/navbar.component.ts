import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {AccountService} from '../../services/account.service';
import {Account, UserRole} from '../../model/Account';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterLink,
    NgIf
  ],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss', 'node_modules/bootstrap-icons/font/bootstrap-icons.min.css']
})
export class NavbarComponent {
  account: Account | null = null;

  constructor(private accountService: AccountService) {}

  ngOnInit() {
    this.accountService.account$.subscribe((account: Account | null) => {
      this.account = account;
    });
  }

  public logout() {
    this.accountService.logout();
  }

  protected readonly UserRole = UserRole;
}
