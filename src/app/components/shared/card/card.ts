import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [DatePipe],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class CardComponent {
  img = input<string>();
  title = input.required<string>();
  release = input.required<string>();
  id = input.required<string>();
}
