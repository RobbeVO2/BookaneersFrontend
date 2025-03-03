import {Component, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {ApiService} from '../../../services/ApiService';

@Component({
  selector: 'app-add-text',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './add-text.component.html',
  styleUrl: './add-text.component.scss'
})
export class AddTextComponent {
  title: string = "";
  content: string = "";

  constructor(private router: Router, private apiService: ApiService) {}

  createText() {
    if (this.title !== "" && this.content !== "") {
      this.apiService.createText(this.title, this.content).subscribe({
        next: () => {
          this.router.navigate([`/`])
            .catch((err: Error) => alert('Navigation Error:' + err.message));
        },
        error: (err: any) => {
          alert('Request Error:' + err.message);
        },
      });
    }
  }
}
