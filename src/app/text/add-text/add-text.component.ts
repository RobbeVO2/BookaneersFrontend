import {Component, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {ApiService} from '../../../services/ApiService';
import {ThemeService} from '../../../services/theme.service';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-add-text',
  standalone: true,
  imports: [
    FormsModule,
    NgIf
  ],
  templateUrl: './add-text.component.html',
  styleUrls: ['./add-text.component.scss', '../../app.component.scss']
})
export class AddTextComponent implements OnInit {
  title: string = "";
  content: string = "";
  theme: string = "neutral";
  isLoading: boolean = true;

  constructor(private router: Router, private apiService: ApiService, private themeService: ThemeService) {}

  ngOnInit() {
    this.themeService.init();
    this.themeService.theme$.subscribe(theme => {
      this.theme = theme;
      this.isLoading = false;
    })
  }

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
