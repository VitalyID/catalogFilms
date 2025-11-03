import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { KinopoiskApiResponse } from '../../../types/interfaces/kinopoiskApi';

@Injectable({
  providedIn: 'root',
})
export class GetData {
  readonly #http = inject(HttpClient);
  url = 'http://localhost:3000/films';
  urlKinopoisk =
    'https://api.kinopoisk.dev/v1.4/movie?year=2023&page=1&limit=2&selectFields=id&selectFields=name&selectFields=alternativeName&selectFields=description&selectFields=type&selectFields=year&selectFields=rating&selectFields=genres&selectFields=poster&notNullFields=id&notNullFields=name&notNullFields=names.name&notNullFields=description&notNullFields=type&notNullFields=year&notNullFields=poster.url&countries.name=%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D1%8F';

  getDataKinopoisk(): Observable<KinopoiskApiResponse> {
    return this.#http.get<KinopoiskApiResponse>(this.urlKinopoisk, {
      headers: { 'X-API-KEY': 'DYYT7QT-6BY4GCS-GFMZP29-6KKM42M' },
    });
  }
}
