import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CatalogModule } from './components/catalog/catalog.module';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CatalogModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class AppComponent {
  protected readonly title = signal('catalogFilms');
}
