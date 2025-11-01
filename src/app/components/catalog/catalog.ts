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
  // listFilms: FilmConf[] = [
  //   {
  //     id: '1',
  //     title: 'Начало',
  //     date: '2010-07-16T00:00:00.000Z',
  //   },
  //   {
  //     id: '2',
  //     title: 'Побег из Шоушенка',
  //     date: '1994-09-23T00:00:00.000Z',
  //   },
  //   {
  //     id: '3',
  //     title: 'Крестный отец',
  //     date: '1972-03-24T00:00:00.000Z',
  //   },
  //   {
  //     id: '4',
  //     title: 'Темный рыцарь',
  //     date: '2008-07-18T00:00:00.000Z',
  //   },
  //   {
  //     id: '5',
  //     title: 'Форрест Гамп',
  //     date: '1994-06-23T00:00:00.000Z',
  //   },
  //   {
  //     id: '6',
  //     title: 'Список Шиндлера',
  //     date: '1993-11-30T00:00:00.000Z',
  //   },
  //   {
  //     id: '7',
  //     title: 'Паразиты',
  //     date: '2019-05-30T00:00:00.000Z',
  //   },
  //   {
  //     id: '8',
  //     title: 'Леон',
  //     date: '1994-09-14T00:00:00.000Z',
  //   },
  //   {
  //     id: '9',
  //     title: 'Интерстеллар',
  //     date: '2014-11-06T00:00:00.000Z',
  //   },
  //   {
  //     id: '10',
  //     title: 'Бойцовский клуб',
  //     date: '1999-09-21T00:00:00.000Z',
  //   },
  //   {
  //     id: '11',
  //     title: 'Зеленая книга',
  //     date: '2018-09-11T00:00:00.000Z',
  //   },
  //   {
  //     id: '12',
  //     title: 'Джентльмены',
  //     date: '2019-12-03T00:00:00.000Z',
  //   },
  // ];

  readonly #server = inject(GetData);
  readonly #dialog = inject(DialogService);

  listFilms = toSignal(this.#server.getCatalog());

  openDialog() {
    this.#dialog.openDialog();
  }
}
