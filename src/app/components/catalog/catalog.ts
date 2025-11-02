import { Component, inject } from '@angular/core';
import { DialogService } from '../../services/dialog-service/dialog-service';

@Component({
  selector: 'app-catalog',
  standalone: false,
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class CatalogComponent {
  readonly #dialog = inject(DialogService);

  listFilms = this.#dialog.filteredFilm;
  idFilm: string = '';
  search: string = '/assets/image/search.svg';
  userSearch: string = '';

  openDialog(id: string): void {
    this.#dialog.openDialog(id);
  }

  searchFilm() {
    this.#dialog.searchFilm(this.userSearch);
  }

  userInput(data: Event) {
    this.userSearch = (data.target as HTMLInputElement).value;
  }
}
