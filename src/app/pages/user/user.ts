import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { User, UserService } from '../../core/user';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './user.html',
  styleUrls: ['./user.css']
})
export class UserComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  searchText: string = '';
  loading = true;
  error: string | null = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    this.userService.getUser().subscribe({
      next: (data) => {
        this.users = data;
        this.filteredUsers = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Gagal ambil user:', err);
        this.error = 'Tidak bisa memuat user';
        this.loading = false;
      }
    });
  }

  filterUsers() {
    const text = this.searchText.toLowerCase();
    this.filteredUsers = this.users.filter(u => u.fullName.toLowerCase().includes(text));
  }

  addUser() {
    console.log('Tambah user (placeholder)');
    // nanti panggil userService.addUser({...})
  }

  editUser(user: User) {
    console.log('Edit user (placeholder):', user);
    // nanti panggil userService.editUser(user.id, {...})
  }

  deleteUser(id: number) {
    if (!confirm('Apakah yakin ingin menghapus user ini?')) return;

    this.userService.deleteUser(id).subscribe({
      next: () => {
        console.log('User berhasil dihapus:', id);
        // Hapus dari array agar UI langsung update
        this.filteredUsers = this.filteredUsers.filter(u => u.id !== id);
      },
      error: (err) => {
        console.error('Gagal delete user:', err);
        alert('Gagal menghapus user. Cek console untuk detail.');
      }
    });
  }
}
