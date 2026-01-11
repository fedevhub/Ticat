import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RoleService, Role } from '../../core/role';

@Component({
  selector: 'app-role-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './role.html',
  styleUrls: ['./role.css']
})
export class RoleListComponent implements OnInit {

  roles: Role[] = [];             
  filteredRoles: Role[] = [];    
  searchText: string = '';      
  loading = true;
  error: string | null = null;

  constructor(private roleService: RoleService) {}

  ngOnInit() {
    const token = localStorage.getItem('token');
    if (!token) {
      this.error = 'Silakan login dulu.';
      this.loading = false;
      return;
    }

    this.roleService.getRoles().subscribe({
      next: data => {
        console.log('Data dari API:', data);
        this.roles = data;
        this.filteredRoles = data; // awalnya tampil semua
        this.loading = false;
      },
      error: err => {
        console.error('Gagal ambil role:', err);
        this.error = 'Tidak bisa memuat role';
        this.loading = false;
      }
    });
  }

  // filter role berdasarkan searchText
  filterRoles() {
    const text = this.searchText.toLowerCase();
    this.filteredRoles = this.roles.filter(role =>
      role.roleName.toLowerCase().includes(text)
    );
  }

  deleteRole(id: number) {
    if (!confirm('Apakah yakin ingin mengahpus role ini?')) return;

    this.roleService.deleteRole(id).subscribe({
      next: () => {
        console.log('User berhasil dihapus:', id);
        this.filteredRoles = this.filteredRoles.filter(u => u.id !== id);
      },
      error: (err) => {
        console.error('Gagal delete role:', err);
        alert('Gagal menghapus role. Cek console untuk detail.');
      }
    });
  }
}
