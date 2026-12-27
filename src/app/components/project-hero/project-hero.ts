import { Component, input } from '@angular/core';
import { Project } from '../../services/project.service';

@Component({
  selector: 'app-project-hero',
  imports: [],
  templateUrl: './project-hero.html',
  styleUrl: './project-hero.scss',
})
export class ProjectHero {
  public project = input<Project>();
}
