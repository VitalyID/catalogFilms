import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DialogService } from '../../services/dialog-service/dialog-service';
import { GetData } from '../../services/get-data/get-data';

@Component({
  selector: 'app-catalog',
  standalone: false,
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class CatalogComponent {
  readonly #server = inject(GetData);
  readonly #dialog = inject(DialogService);

  listFilms = toSignal(this.#server.getCatalog());
  idFilm: string = '';

  openDialog(id: string): void {
    this.#dialog.openDialog(id);
  }
}
