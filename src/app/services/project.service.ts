import { Injectable } from '@angular/core';
import { projects } from '../utility/projects';

export interface ISrcSet {
  small: string;
  medium: string;
  large: string;
}

export interface ISrcSets {
  small: string[];
  medium: string[];
  large: string[];
}

export interface Project {
  _id: string;
  title: string;
  description: string;
  plot: string;
  heroInfo: {
    role: string;
    genre: string;
    focus: string;
    year: string;
    status: string;
    platform: string;
    timeframe: string;
    engine: string;
  }
  media: {
    previewUrls: ISrcSet;
    screenshotUrls: ISrcSets;
    videoUrls?: ISrcSets;
  }
  overview: string;
  tools: string[];
  links: {
    label: string;
    url: string;
  }[]
}


@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  public GetProjectById(id: string): Project | null {
    return projects[id] ?? null;
  }

  public GetProjects(): Project[] {
    return Object.values(projects);
  }
}
