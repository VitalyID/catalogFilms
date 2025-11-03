import { computed, inject, Injectable, Signal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Subject } from 'rxjs';
import { DialogConf } from '../../../types/interfaces/dialogConf';
import { Film, KinopoiskApiResponse } from '../../../types/interfaces/kinopoiskApi';
import { CardDetailComponent } from '../../components/shared/card-detail/card-detail';
import { GetData } from '../get-data/get-data';

@Injectable({
  providedIn: 'root',
})
export class DialogService {
  readonly #dataService = inject(GetData);

  dialogState = new Subject<DialogConf | null>();

  listFilms = this.loadFilms();
  configDialog = signal<DialogConf | null>(null);
  foundFilm = signal<Film[]>([]);
  rebootSearch = signal<boolean>(false);

  filteredFilm = computed(() => {
    if (this.foundFilm().length > 0) {
      return this.foundFilm();
    } else {
      return this.listFilms()?.docs;
    }
  });

  openDialog(id: number): void {
    const film: Film | undefined = this.findInfo(id);
    this.createDialogComponent(film);
  }

  closeDialog(): void {
    this.configDialog.update((oldValue) => {
      if (oldValue === null) return null;

      return { ...oldValue, isOpen: false };
    });
    this.dialogState.next(this.configDialog());

    this.foundFilm.set([]);
    this.rebootSearch.set(false);
  }

  findInfo(id: number): Film | undefined {
    const films = this.extractFilmsFromResponse(this.listFilms());
    return films.find((film) => film.id === id);
  }

  createDialogComponent(film: Film | undefined): void {
    if (!film) return;

    // NOTE: reset img to null in this method, because its create bug removing img when user will have close dialog
    this.configDialog.update((oldValue) => {
      if (oldValue === null) return null;
      return { ...oldValue, props: { ...oldValue.props, poster: null } };
    });

    this.configDialog.set({
      component: CardDetailComponent,
      props: {
        id: film.id,
        name: film.name,
        alternativeName: film.alternativeName,
        year: film.year,
        poster: { url: film.poster?.url ?? '', previewUrl: film.poster?.previewUrl ?? '' },
        rating: {
          kp: film.rating.kp,
          imdb: film.rating.imdb,
        },
        description: film.description,
        genres: film.genres,
      },
      isOpen: true,
    });

    this.dialogState.next(this.configDialog());
    this.rebootSearch.set(true);
  }

  searchFilm(title: string): void {
    const allFilms = this.extractFilmsFromResponse(this.listFilms());
    this.foundFilm.set(
      allFilms?.filter((film) => film.name?.toLowerCase().includes(title?.toLowerCase())) ?? [],
    );
  }

  loadFilms(): Signal<KinopoiskApiResponse | undefined> {
    return toSignal<KinopoiskApiResponse>(this.#dataService.getDataKinopoisk());
  }

  extractFilmsFromResponse(response: KinopoiskApiResponse | undefined): Film[] {
    if (!response) return [];
    return response.docs;
  }
}
