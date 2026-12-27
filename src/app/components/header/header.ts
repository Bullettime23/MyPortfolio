import { NgClass, ViewportScroller } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter, Subscription, take } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [NgClass],
  templateUrl: './header.html',
})
export class HeaderComponent {
  public IsHamMenuOpen = signal(false);

  viewportScroller = inject(ViewportScroller);
  router = inject(Router);

  ngOnInit() {
    this.viewportScroller.setOffset([0, 100])
  }

  public toggleHamMenu() {
    this.IsHamMenuOpen.update(open => !open);
  }

  public closeMenu() {
    setTimeout(() => this.IsHamMenuOpen.set(false), 100);
  }

  public scrollToAnchor(link: { link: string; title: string; fragment: string }) {

    if (this.router.url != '/') {
      this.router.events
        .pipe(
          filter((event) => event instanceof NavigationEnd),
          take(1)
        )
        .subscribe({
          next: () => {
            this.viewportScroller.scrollToAnchor(link.fragment, { behavior: 'smooth' });
          },
        })

      this.router.navigate(['./']);
      return;
    }


    this.viewportScroller.scrollToAnchor(link.fragment, { behavior: 'smooth' });
  }



  public menuLinks: { link: string; title: string; fragment: string }[] = [
    {
      title: 'Home',
      link: './',
      fragment: 'home',
    },
    {
      title: 'Projects',
      link: './',
      fragment: 'projects',
    },
    {
      title: 'About',
      link: './',
      fragment: 'about',
    },
    { title: 'Socials', link: './', fragment: 'footer' },
  ];
}
