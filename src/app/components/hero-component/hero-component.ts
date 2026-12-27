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
}
