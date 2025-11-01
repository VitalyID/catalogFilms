import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card-detail',
  imports: [DatePipe],
  templateUrl: './card-detail.html',
  styleUrl: './card-detail.scss',
})
export class CardDetailComponent {
  id = input.required<string>();
  title = input.required<string>();
  date = input.required<string>();
  img = input.required<string>();
  ratio = input.required<string>();
  info = input.required<string>();
  genre = input.required<string[]>();
}
