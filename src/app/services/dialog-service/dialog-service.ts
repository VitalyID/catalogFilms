import { computed, inject, Injectable, Signal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Subject } from 'rxjs';
import { DialogConf } from '../../../types/interfaces/dialogConf';
import { FilmConf } from '../../../types/interfaces/filmConf';
import { CardDetailComponent } from '../../components/shared/card-detail/card-detail/card-detail';
import { GetData } from '../get-data/get-data';

@Injectable({
  providedIn: 'root',
})
export class DialogService {
  readonly #dataService = inject(GetData);
  dialogState = new Subject<DialogConf | null>();

  listFilms = this.loadFilms();
  detail = signal<DialogConf | null>(null);
  foundFilm = signal<FilmConf[]>([]);
  rebootSearch = signal<boolean>(false);

  filteredFilm = computed(() => {
    if (this.foundFilm().length > 0) {
      return this.foundFilm();
    } else {
      return this.listFilms();
    }
  });

  openDialog(id: string) {
    const film: FilmConf | undefined = this.findInfo(id);
    this.createDialogComponent(film);
  }

  closeDialog() {
    console.log('stop');

    this.detail.update((oldValue) => {
      if (oldValue === null) return null;
      return { ...oldValue, isOpen: false };
    });
    this.dialogState.next(this.detail());

    this.foundFilm.set([]);
    this.rebootSearch.set(false);
  }

  findInfo(id: string): FilmConf | undefined {
    return this.listFilms()?.find((film) => film.id === id);
  }

  createDialogComponent(film: FilmConf | undefined) {
    if (!film) return;

    this.detail.set({
      component: CardDetailComponent,
      props: {
        id: film.id,
        title: film.title,
        date: film.date,
        img: film.img || '',
        ratio: film.ratio,
        info: film.info,
        genre: film.genre,
      },
      isOpen: true,
    });

    this.dialogState.next(this.detail());
    this.rebootSearch.set(true);
  }

  searchFilm(title: string) {
    this.foundFilm.set(
      this.listFilms()?.filter((film) => film.title.toLowerCase() === title.toLowerCase()) ?? [],
    );
  }

  loadFilms(): Signal<FilmConf[] | undefined> {
    return toSignal<FilmConf[]>(this.#dataService.getCatalog());
  }
}
