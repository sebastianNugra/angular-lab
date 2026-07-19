import { Component } from '@angular/core';

@Component({
  selector: 'app-comments',
  imports: [],
  template: ` 
  <h3>Comentarios Prueba de Renderizado:</h3>
  Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut aliquid voluptates itaque? Laborum labore tempora dolores? Nesciunt, eligendi officiis libero neque, ut maxime alias beatae voluptas ratione, veritatis saepe rem!
  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiP-8pjGIZ1wPk1hl8bbIHyS-iTK0znf2iBscFcJoTYA&s=10" alt="Imagen de prueba">
  <p>comments works!</p> `,
  styles: `
  img {
    width: 200px;
    height: auto;
  }
  `,
})
export class Comments { }
