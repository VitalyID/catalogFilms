import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class CardComponent {
  img = input<string>();
  title = input.required<string>();
  release = input.required<number>();
  id = input.required<number>();
}
