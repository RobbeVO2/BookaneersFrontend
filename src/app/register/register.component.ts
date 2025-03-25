import {Component, OnInit} from '@angular/core';
import {Account, UserRole} from '../../model/Account';
import {AccountService} from '../../services/account.service';
import {Router, RouterLink} from '@angular/router';
import {ApiService} from '../../services/ApiService';
import {FormsModule} from '@angular/forms';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    NgIf
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss', '../app.component.scss']
})
export class RegisterComponent implements OnInit {
  name: string = "";
  password: string = "";
  role: UserRole | null = null;
  error: string = "";
  isLoading = false;
  account: Account | null = null;

  constructor(private accountService: AccountService, private router: Router, private apiService: ApiService) {}

  ngOnInit() {
    this.accountService.init();
    this.accountService.account$.subscribe((account) => {
      this.account = account;
    })
  }

  register() {
    if (this.name != "" && this.password != "" && this.role && this.error == "" && !this.isLoading) {
      this.apiService.registerAccount(this.name, this.password, this.role).subscribe((state) => {
        this.error = state.error;
        this.isLoading = state.isLoading;

        if (!this.isLoading && this.error == "") {
          this.accountService.setAccount(state.content);
          this.router.navigate(['/']);
        }
      })
    }
  }

  restorePassword() {
    if (this.name != "" && this.password != "" && this.error == "" && !this.isLoading) {
      this.apiService.restorePassword(this.name, this.password).subscribe((state) => {
        this.error = state.error;
        this.isLoading = state.isLoading;

        if (!this.isLoading && this.error == "") {
          this.router.navigate(['/login']);
        }
      })
    }
  }

  protected readonly UserRole = UserRole;
}
