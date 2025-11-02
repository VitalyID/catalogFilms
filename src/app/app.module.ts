import { provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';
import { AppComponent } from './app';
import { CatalogModule } from './components/catalog/catalog.module';

@NgModule({
  imports: [CatalogModule, RouterOutlet, CatalogModule, BrowserModule, CatalogModule],
  exports: [AppComponent],
  declarations: [AppComponent],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent],
})
export class AppModule {}
