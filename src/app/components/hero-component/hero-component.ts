import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-hero',
  templateUrl: 'hero-component.html',
  imports: [RouterModule],
})
export class HeroComponent {
  public title = input<string>("Lev Medvedev");
  public paragraph = input<string>("Gameplay programmer");
  // `Hello, and welcome to my website! I'm Lev, a game developer!
  //   I used to work as a web developer, but decided to focus on video game creation, which has
  //   always fascinated and inspired me!
  //   `
}
