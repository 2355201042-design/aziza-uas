import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tab2PageRoutingModule } from './tab2-routing.module';
import { Tab2Page } from './tab2.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    Tab2PageRoutingModule,
    Tab2Page // Masuk ke sini karena dia Standalone
  ],
  declarations: [] // Kosongkan bagian ini
})
export class Tab2PageModule {}