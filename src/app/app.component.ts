import { Component } from '@angular/core';
const person = 'assets/person.jpg';
const person1 = 'assets/person1.jpg';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'მამაკაცი';
  isMale = true;
  img = person;


  changePhoto(event: Event) {
    this.isMale = !this.isMale;
    this.img = this.isMale ? person : person1;

  }
}
