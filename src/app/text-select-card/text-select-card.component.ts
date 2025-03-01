import {Component, Input, OnInit} from '@angular/core';
import {Text} from '../../model/Text';
import {Account, UserRole} from '../../model/Account';
import {RouterLink} from '@angular/router';
import {NgIf} from '@angular/common';
import {AccountService} from '../../services/account.service';

@Component({
  selector: 'app-game-select-card',
  imports: [
    RouterLink,
    NgIf
  ],
  templateUrl: './text-select-card.component.html',
  standalone: true,
  styleUrls: ['./text-select-card.component.scss', '../app.component.scss']
})
export class TextSelectCardComponent implements OnInit {
  @Input() text!: Text;
  protected readonly UserRole = UserRole;
  account: Account | null = null;

  constructor(private accountService: AccountService) {
  }

  ngOnInit() {
    this.accountService.init();
    this.accountService.account$.subscribe((account) => {
      this.account = account;
    })
  }
}
