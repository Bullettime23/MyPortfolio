import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  template: ` <section id="about" class="about padding-sides-primary background-pattern_tertiary">
    <div class="main-container">
      <h2 class="heading heading-secondary heading-secondary_dark mt-med mb-med">about me and what I do</h2>
      <div class="about__content">
        <div class="about__content-main">
          <h3 class="about__content-title heading-tertiary heading-tertiary_dark mb-med">Get to know me!</h3>
          <div class="about__content-details">
            <p class="about__content-details-para text-primary text-primary_dark">
              Hello! It's
              <strong>Lev Medvedev</strong>
              and I'm a creative <strong> Game Developer </strong> located in Kazakhstan. I used to
              work as a web developer, but decided to focus on video game creation, which has always
              fascinated and inspired me. I decided to start developing with <strong>Unity</strong>,
              as it's the simplest and most versatile game engine for creating 3D games. Having
              completed my courses, I'm continuing to explore various development techniques and
              <strong>3D modeling with Blender</strong>. I'm currently working on my own project as
              an indie developer, but I'm also happy to collaborate on interesting projects! I'm
              also working at my blog where I tell about my experience in development. Feel free to
              <strong>contact</strong> me here via the form below or any of my socials.
            </p>
          </div>
          <!-- <a href="./#contact" class="btn btn--med btn--theme dynamicBgClr">Contact</a> -->
        </div>
        <div class="about__content-skills">
          <h3 class="about__content-title heading-tertiary heading-tertiary_dark mb-med">My Skills</h3>
          <div class="skills">
            <div class="skills__skill skills__skill_dark">C#</div>
            <div class="skills__skill skills__skill_dark">Unity 3D</div>
            <div class="skills__skill skills__skill_dark">Blender</div>
          </div>
        </div>
      </div>
    </div>
  </section>`,
})
export class About {}
