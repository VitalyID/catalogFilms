import {
  Component,
  effect,
  inject,
  Injector,
  OnInit,
  runInInjectionContext,
  signal,
} from '@angular/core';
import { DialogService } from '../../services/dialog-service/dialog-service';

@Component({
  selector: 'app-catalog',
  standalone: false,
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class CatalogComponent implements OnInit {
  readonly #dialog = inject(DialogService);
  readonly #injector = inject(Injector);

  listFilms = this.#dialog.filteredFilm;

  idFilm: string = '';
  userSearch: string = '';
  searchValue = signal<string>('');

  ngOnInit(): void {
    runInInjectionContext(this.#injector, () => {
      effect(() => {
        if (this.#dialog.rebootSearch()) {
          this.searchValue.set('');
          this.#dialog.searchFilm('');
        }
      });
    });
  }

  openDialog(id: number): void {
    this.#dialog.openDialog(id);
  }

  userInput(data: Event): void {
    this.userSearch = (data.target as HTMLInputElement).value;
    this.#dialog.searchFilm(this.userSearch);
    this.searchValue.set(this.userSearch);
  }
}
