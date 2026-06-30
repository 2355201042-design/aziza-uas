import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule] // Wajib ada untuk form & binding data
})
export class Tab2Page {
  // Variabel untuk menampung data form input baru jika diperlukan pengembangan oleh dosen
  namaProduk: string = '';
  deskripsi: string = '';
  harga: number | null = null;
  stok: number | null = null;
  kategori: string = '';
  statusPromo: boolean = true;

  constructor() {}
}