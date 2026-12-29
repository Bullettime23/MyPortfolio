import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-projects',
  template: ` <main id="projects" class="projects padding-sides-primary background-pattern_primary">
    <div class="main-container">
      <h1 class="projects__heading heading-secondary mt-med mb-med">
        Projects
      </h1>

      <div class="projects__content">
        @for (project of projects; track project.title) {
          <div class="projects__row">
          <div class="projects__row-img-cont">
            <picture [routerLink]="'project/' + project._id" class="projects__row-img img-border-radius pointer">
              <source media="(max-width: 480px)" [srcset]="project.media.previewUrls.small"/>
              <source media="(max-width: 1799px)" [srcset]="project.media.previewUrls.medium"/>
              <source media="(min-width: 1800px)" [srcset]="project.media.previewUrls.large"/>
            <img
              class="projects__row-img img-border-radius"
              [src]="project.media.previewUrls.small"
              [alt]="project.title.concat(' preview')"            
              
            />
            </picture>
          </div>
          <div class="projects__row-content">
            <h3 class="projects__row-content-title heading-tertiary mb-med">{{project.title}}</h3>
            <p class="projects__row-content-desc text-primary mb-med">
              {{project.description}}
              <!-- A PS1-style 1st person horror game, made with a team during the **Official 2026 Unity Game Jam**. -->
            </p>
            <a [routerLink]="'project/' + project._id" class="btn btn--med btn--theme dynamicBgClr"
              >Project details</a
            >
          </div>
        </div>
        }
      </div>
    </div>
</main>`,
  imports: [RouterLink],
})
export class ProjectsComponent {
  private projectsService = inject(ProjectService);
  public projects = this.projectsService.GetProjects();
}
