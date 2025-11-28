import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav style="display: flex; gap: 1rem; margin-bottom: 2rem;">
      <a routerLink="/">a</a>
      <a routerLink="/b">b</a>
    </nav>

    <router-outlet />
  `,
  styles: [],
})
export class App {
  readonly #router = inject(Router);

  constructor() {
    this.#router.initialNavigation();
  }
}
