import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class Tab1Page {
  daftarProduk = [
    { id: 1, nama: 'Korean Ruffle Blouse Pinky', kategori: 'Blouse Korea', harga: 135000, stok: 15, wishlist: false, icon: 'shirt-outline' },
    { id: 2, nama: 'Floral Chiffon Blouse Puff', kategori: 'Blouse Vintage', harga: 145000, stok: 8, wishlist: true, icon: 'rose-outline' },
    { id: 3, nama: 'Ribbon Linen Blouse White', kategori: 'Blouse Kasual', harga: 120000, stok: 22, wishlist: false, icon: 'gift-outline' },
    { id: 4, nama: 'Korean Peterpan Collar Blouse', kategori: 'Blouse Korea', harga: 150000, stok: 5, wishlist: false, icon: 'sparkles-outline' },
    { id: 5, nama: 'Oversized Pastel Blouse Mint', kategori: 'Blouse Kasual', harga: 115000, stok: 30, wishlist: false, icon: 'color-palette-outline' },
    { id: 6, nama: 'Vintage Lace Blouse Broken White', kategori: 'Blouse Vintage', harga: 165000, stok: 12, wishlist: false, icon: 'heart-outline' },
    { id: 7, nama: 'Square Neck Puff Sleeve Blouse', kategori: 'Blouse Korea', harga: 138000, stok: 18, wishlist: false, icon: 'star-outline' },
    { id: 8, nama: 'Crop Blouse Button Aesthetic', kategori: 'Blouse Kasual', harga: 125000, stok: 25, wishlist: false, icon: 'pricetag-outline' },
    { id: 9, nama: 'Balloon Sleeve Blouse Lilac', kategori: 'Blouse Korea', harga: 142000, stok: 7, wishlist: false, icon: 'bag-handle-outline' },
    { id: 10, nama: 'Soft Knit Blouse Earthtone', kategori: 'Blouse Kasual', harga: 155000, stok: 10, wishlist: false, icon: 'cloud-outline' }
  ];

  constructor() {}
}