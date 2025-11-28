import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-b',
  imports: [],
  template: `
    <p>b works!</p>
    <input [value]="text()" (input)="updateText($event.target.value)" />

    {{ text() }}
  `,
  styles: ``,
})
export class BPage {
  readonly text = signal('');

  updateText(text: string): void {
    this.text.set(text);
  }
}
