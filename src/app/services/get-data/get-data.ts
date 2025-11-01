import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FilmConf } from '../../../types/interfaces/filmConf';

@Injectable({
  providedIn: 'root',
})
export class GetData {
  readonly #http = inject(HttpClient);
  url =
    'https://gist.githubusercontent.com/VitalyID/821f2daa89f87eecf81942e8f667780b/raw/753d9144f13865e4a9380c66b5493f967369cf85/gistfile1.txt';

  getCatalog(): Observable<FilmConf[]> {
    return this.#http.get<FilmConf[]>(this.url);
  }
}
