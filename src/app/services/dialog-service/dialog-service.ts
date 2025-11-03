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
  detail = signal<DialogConf | null>(null);
  foundFilm = signal<Film[]>([]);
  rebootSearch = signal<boolean>(false);

  filteredFilm = computed(() => {
    if (this.foundFilm().length > 0) {
      return this.foundFilm();
    } else {
      return this.listFilms()?.docs;
    }
  });

  openDialog(id: number) {
    const film: Film | undefined = this.findInfo(id);
    this.createDialogComponent(film);
  }

  closeDialog() {
    this.detail.update((oldValue) => {
      if (oldValue === null) return null;

      return { ...oldValue, isOpen: false };
    });
    this.dialogState.next(this.detail());

    this.foundFilm.set([]);
    this.rebootSearch.set(false);
  }

  findInfo(id: number): Film | undefined {
    const films = this.extractFilmsFromResponse(this.listFilms());
    return films.find((film) => film.id === id);
  }

  createDialogComponent(film: Film | undefined) {
    if (!film) return;

    this.detail.update((oldValue) => {
      if (oldValue === null) return null;
      return { ...oldValue, props: { ...oldValue.props, poster: null } };
    });

    this.detail.set({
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

    this.dialogState.next(this.detail());
    this.rebootSearch.set(true);
  }

  searchFilm(title: string) {
    console.log(title);

    const allFilms = this.extractFilmsFromResponse(this.listFilms());
    this.foundFilm.set(
      allFilms?.filter((film) => film.name?.toLowerCase().includes(title?.toLowerCase())) ?? [],
    );
    console.log(this.foundFilm());
  }

  loadFilms(): Signal<KinopoiskApiResponse | undefined> {
    return toSignal<KinopoiskApiResponse>(this.#dataService.getDataKinopoisk());
  }

  extractFilmsFromResponse(response: KinopoiskApiResponse | undefined): Film[] {
    if (!response) return [];
    return response.docs;
  }
}
