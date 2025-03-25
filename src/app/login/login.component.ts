import {Component, OnInit} from '@angular/core';
import {AccountService} from '../../services/account.service';
import {Account} from '../../model/Account';
import {ApiService} from '../../services/ApiService';
import {Router, RouterLink} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    NgIf
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss', '../app.component.scss']
})
export class LoginComponent implements OnInit {
  name: string = "";
  password: string = "";
  error: string = "";
  isLoading = false;

  constructor(private accountService: AccountService, private apiService: ApiService, private router: Router) {}

  ngOnInit() {
    this.accountService.init();
  }

  login() {
    if (this.name != "" && this.password != "") {
      this.apiService.getAccount(this.name, this.password).subscribe({
        next: (state) => {
          this.error = state.error;
          this.isLoading = state.isLoading;
          const account : Account = state.content;

          if (this.error != "") {
            alert(this.error)
            this.error = ""
          } else if (!this.isLoading && account) {
            this.accountService.setAccount(account);
            const lastLocation = localStorage.getItem("lastLocation");
            if (lastLocation) this.router.navigate([lastLocation]);
          }
        },
        error: (err) => console.error('Error fetching game:', err),
      });
    }
  }
}
