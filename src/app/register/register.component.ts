import { Component } from '@angular/core';
import {UserRole} from '../../model/Account';
import {AccountService} from '../../services/account.service';
import {Router, RouterLink} from '@angular/router';
import {ApiService} from '../../services/ApiService';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  name: string = "";
  password: string = "";
  role: UserRole | null = null;
  error: string = "";
  isLoading = false;

  constructor(private accountService: AccountService, private router: Router, private apiService: ApiService) {}

  register() {
    if (this.name != "" && this.password != "" && this.role && this.error == "" && !this.isLoading) {
      this.apiService.registerAccount(this.name, this.password, this.role).subscribe((state) => {
        this.error = state.error;
        this.isLoading = state.isLoading;

        if (!this.isLoading && this.error == "") {
          this.accountService.setAccount(state.data);
          alert("successfully registered/updated account");
          this.router.navigate(['/']);
        }
      })
    }
  }

  protected readonly UserRole = UserRole;
}
