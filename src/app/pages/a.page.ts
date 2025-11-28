import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-a',
  imports: [],
  template: ` <button (click)="increase()">Count: {{ counter() }}</button> `,
  styles: ``,
})
export class APage {
  readonly counter = signal(0);

  increase(): void {
    this.counter.update((x) => x + 1);
  }
}
