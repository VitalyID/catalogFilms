import { inject, Injectable } from '@angular/core';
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
  dialogState = new Subject<DialogConf>();

  listFilms = toSignal<FilmConf[]>(this.#dataService.getCatalog());

  openDialog(id: string) {
    const film: FilmConf | undefined = this.findInfo(id);
    this.updateDialog(film);
  }

  closeDialog() {
    // this.dialogState.next(false);
  }

  findInfo(id: string): FilmConf | undefined {
    return this.listFilms()?.find((film) => film.id === id);
  }

  updateDialog(film: FilmConf | undefined) {
    if (!film) return;

    this.dialogState.next({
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
  }
}
