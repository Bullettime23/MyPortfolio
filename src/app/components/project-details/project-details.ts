import { Component, computed, HostListener, input, signal } from '@angular/core';
import { GalleriaModule } from 'primeng/galleria';
import { Project } from '../../services/project.service';

@Component({
  selector: 'app-project-details',
  imports: [GalleriaModule],
  templateUrl: './project-details.html',
})
export class ProjectDetails {
  public project = input<Project>();

  public mediaSizeResolved = computed<'small' | 'medium' | 'large'>(() => {
    if (this.screenWidth() <= 480)
      return 'small';

    if (this.screenWidth() > 480 && this.screenWidth() < 1800)
      return 'medium';

    return 'large';
  })

  public mediaUrls = computed<string[]>(() => {
    const resolvedSize = this.mediaSizeResolved();

    const screensotUrls: string[] = this.project()!.media.screenshotUrls[resolvedSize];
    const videoUrls: string[] = this.project()!.media.videoUrls ? this.project()!.media.videoUrls![resolvedSize] : [];

    return videoUrls.concat(screensotUrls);
  })

  private screenWidth = signal<number>(100);

  @HostListener('window:resize', ['$event'])

  onResize(_event: any) {
    this.screenWidth.set(window.innerWidth);
  }

  ngOnInit() {
    this.screenWidth.set(window.innerWidth);
  }
}
