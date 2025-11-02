import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FilmConf } from '../../../types/interfaces/filmConf';

@Injectable({
  providedIn: 'root',
})
export class GetData {
  readonly #http = inject(HttpClient);
  url = 'http://localhost:3000/films';

  getCatalog(): Observable<FilmConf[]> {
    return this.#http.get<FilmConf[]>(this.url);
  }
}
