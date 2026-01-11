import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { EquipmentService, Equipment } from '../../core/equipment';

@Component({
  selector: 'app-equipment',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './equipment.html',
  styleUrls: ['./equipment.css'],
})
export class EquipmentComponent implements OnInit {
  equipments: Equipment[] = [];
  filteredEquipment: Equipment[] = [];
  searchText: string = '';
  loading = true;
  error: string | null = null;

  constructor(private equipmentService: EquipmentService) {}

  ngOnInit(): void {
    this.loadEquipment();
  }

  loadEquipment() {
    this.loading = true;
    this.error = null;

    this.equipmentService.getEquipment().subscribe({
      next: data => {
        console.log('Data diterima dari API setelah map:', data);
        this.equipments = data;
        this.filteredEquipment = data;
        this.loading = false;
      },
      error: err => {
        console.error('Gagal ambil equipment:', err);
        this.error = 'Tidak bisa memuat equipment. Pastikan login berhasil dan token valid.';
        this.loading = false;
      }
    });
  }

  filterEquipment() {
    const text = this.searchText.toLowerCase();
    this.filteredEquipment = this.equipments.filter(item => {
      const match =
        item.equipment.toString().includes(text) ||
        item.modelName.toLowerCase().includes(text) ||
        item.description.toLowerCase().includes(text) ||
        item.location.toLowerCase().includes(text);

      console.log('Filter check:', item, 'match=', match);
      return match;
    });
  }
}
