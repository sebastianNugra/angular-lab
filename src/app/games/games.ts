import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-games',
  imports: [],
  template: `
    <h2>Los juegos favoritos de {{ username }}:</h2>

    <ul>
      @for (game of games; track game.id) {
        <li (click)="favGame(game.name)">
          {{ game.name }}
        </li>
      }
    </ul>
  `,
  styles: [`
    ul {
      list-style-type: disc;
      padding-left: 20px;
    }

    li {
      margin-bottom: 8px;
      cursor: pointer;
    }
  `]
})
export class Games {
  @Input() username: string = '';
  @Output() addFavoriteEvent = new EventEmitter<string>();

  favGame(gameName: string) {
    this.addFavoriteEvent.emit(gameName);
  }

  games = [
    {
      id: 1,
      name: 'The Legend of Zelda: Breath of the Wild',
    },
    {
      id: 2,
      name: 'Super Mario Odyssey',
    },
    {
      id: 3,
      name: 'God of War',
    }

  ]
}
