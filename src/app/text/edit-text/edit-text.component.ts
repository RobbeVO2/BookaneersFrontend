import {Component, OnInit} from '@angular/core';
import {ApiService} from '../../../services/ApiService';
import {ActivatedRoute, Router} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {NgIf} from '@angular/common';
import {ThemeService} from '../../../services/theme.service';

@Component({
  selector: 'app-edit-text',
  standalone: true,
  imports: [
    FormsModule,
    NgIf
  ],
  templateUrl: './edit-text.component.html',
  styleUrls: ['./edit-text.component.scss', '../../app.component.scss']
})
export class EditTextComponent implements OnInit {
  id: string = "";
  title: string = "";
  textContent: string = "";
  isLoading = true;
  error = ""
  theme = "neutral"

  constructor(private apiService: ApiService, private route: ActivatedRoute, private router: Router, private themeService: ThemeService) {}

  ngOnInit() {
    this.themeService.init();
    this.themeService.theme$.subscribe(theme => {
      this.theme = theme;
    })

    this.id = String(this.route.snapshot.params['id']);
    this.apiService.getText(this.id).subscribe((state) => {
      this.isLoading = state.isLoading;
      this.error = state.error;

      if (!this.isLoading && this.error == "" && this.id !== "") {
        this.title = state.content.title;
        this.textContent = state.content.content;
      }
    })
  }

  editText() {
    if (this.title !== "" && this.textContent !== "" && this.id !== "") {
      this.apiService.editText(this.id, this.title, this.textContent).subscribe({
        next: () => {
          this.router.navigate([`/`])
            .catch((err: Error) => alert('Navigation Error:' + err.message));
        },
        error: (err) => {
          alert('Request Error:' + err);
        },
      });
    }
  }
}
