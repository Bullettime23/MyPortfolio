import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-projects',
  template: ` <main id="projects" class="projects padding-sides-primary background-pattern_primary">
    <div class="main-container">
      <h1 class="projects__heading heading-secondary mt-med mb-med">
        Projects
      </h1>

      <div class="projects__content">
        <div class="projects__row">
          <div class="projects__row-img-cont">
            <picture class="projects__row-img img-border-radius">
              <source media="(max-width: 480px)" srcset="./assets/png/Circus_maniac/Preview_small.png"/>
              <source media="(max-width: 1799px)" srcset="./assets/png/Circus_maniac/Preview_medium.png"/>
              <source media="(min-width: 1800px)" srcset="./assets/png/Circus_maniac/Preview_large.png"/>
            <img
              class="projects__row-img img-border-radius"
              src="./assets/png/Circus_maniac/Preview_small.png"
              alt="Circus Maniac"              
              
            />
            </picture>
          </div>
          <div class="projects__row-content">
            <h3 class="projects__row-content-title heading-tertiary mb-med">Circus Maniac</h3>
            <p class="projects__row-content-desc text-primary mb-med">
              A PS1-style 1st person horror game, made with a team during the **Official 2026 Unity Game Jam**.
            </p>
            <a routerLink="project/Circus_maniac" class="btn btn--med btn--theme dynamicBgClr"
              >Project details</a
            >
          </div>
        </div>
        <!-- TODO: configure projects data to display -->
        <!-- <div class="projects__row">
          <div class="projects__row-img-cont">
            <picture class="projects__row-img img-border-radius">
              <source media="(max-width: 480px)" srcset="./assets/png/Simple_arcade/Preview_small.png"/>
              <source media="(max-width: 1799px)" srcset="./assets/png/Simple_arcade/Preview_medium.png"/>
              <source media="(min-width: 1800px)" srcset="./assets/png/Simple_arcade/Preview_large.png"/>
              <img
              src="./assets/png/Simple_arcade/Preview_small.png"
              alt="Simple Arcade"
              class="projects__row-img img-border-radius"
              
            />
            </picture>
          </div>
          <div class="projects__row-content">
            <h3 class="projects__row-content-title heading-tertiary mb-med">Simple arcade</h3>
            <p class="projects__row-content-desc text-primary mb-med">
              A simple arcade as a learn project made with Unity. In this game you need to find the
              keys and avoid traps to reach the final castle and open the gates.
            </p>
            <a routerLink="project/Simple_arcade" class="btn btn--med btn--theme dynamicBgClr"
              >Project details</a
            >
          </div>
        </div>
        <div class="projects__row">
          <div class="projects__row-img-cont">
            <picture class="projects__row-img img-border-radius">
              <source media="(max-width: 480px)" srcset="./assets/png/Ball_blast/Preview_small.png"/>
              <source media="(max-width: 1799px)" srcset="./assets/png/Ball_blast/Preview_medium.png"/>
              <source media="(min-width: 1800px)" srcset="./assets/png/Ball_blast/Preview_large.png"/>
            <img
              src="./assets/png/Ball_blast/Preview_small.png"
              alt="Ball blast clone"
              class="projects__row-img img-border-radius"              
            />
            </picture>
          </div>
          <div class="projects__row-content">
            <h3 class="projects__row-content-title heading-tertiary mb-med">Ball blast clone</h3>
            <p class="projects__row-content-desc text-primary mb-med">Small clone of the Ball blast game.</p>
            <a routerLink="project/Ball_blast" class="btn btn--med btn--theme dynamicBgClr"
              >Project details</a
            >
          </div>
        </div> -->
      </div>
    </div>
</main>`,
  imports: [RouterLink],
})
export class ProjectsComponent { }
