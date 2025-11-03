import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card-detail',
  imports: [DatePipe],
  templateUrl: './card-detail.html',
  styleUrl: './card-detail.scss',
})
export class CardDetailComponent {
  id = input.required<number>();
  name = input.required<string>();
  alternativeName = input.required<string>();
  year = input.required<string>();
  poster = input.required<Record<string, string> | null>();
  rating = input.required<Record<string, number>>();
  description = input.required<string>();
  genres = input.required<Array<{ name: string }>>();
}
