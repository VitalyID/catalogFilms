import { NgModule } from '@angular/core';

import { CommonModule } from '@angular/common';
import { CardComponent } from '../shared/card/card';
import { CatalogComponent } from './catalog';

@NgModule({
  imports: [CommonModule, CardComponent],
  exports: [CatalogComponent],
  declarations: [CatalogComponent],
  providers: [],
})
export class CatalogModule {}
