import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-frontend');
  originalUser: string = 'Deepak Yadav';
  user: string = '';

  constructor() {
    this.user = this.originalUser;
  }

  changeUser() {
    if (this.originalUser === this.user) {
      this.user = 'Ritik Yadav';
    } else {
      this.user = this.originalUser;
    }
  }

}
