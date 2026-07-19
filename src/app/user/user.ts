import { Component } from '@angular/core';
import { Games } from '../games/games';

@Component({
  selector: 'app-user',
  imports: [Games],
  templateUrl: './user.html',
  styleUrl: './user.css',
})

export class User {
  favGame: string = '';
  username: string;
  isLoggedIn: boolean;

  getFavorite(gameName: string) {
    this.favGame = gameName;
  }
  constructor() {
    this.username = 'sebastian';
    this.isLoggedIn = false;
  }

  greetUser() {
    alert(`Hello, Como vas?!`);
  }
}
