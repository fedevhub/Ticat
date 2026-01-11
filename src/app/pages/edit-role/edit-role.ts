import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RoleService } from '../../core/role';

@Component({
  selector: 'app-edit-role',
  standalone: true,
  imports: [CommonModule, HttpClientModule, ReactiveFormsModule],
  templateUrl: './edit-role.html',
  styleUrls: ['./edit-role.css'],
})
export class EditRole implements OnInit {

  form!: FormGroup;
  roleId!: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private roleService: RoleService
  ) {}

  ngOnInit() {
  this.form = this.fb.group({
    roleName: [''],
    description: ['']
  });

  this.roleId = Number(this.route.snapshot.paramMap.get('id'));

  this.roleService.getRoleById(this.roleId).subscribe((res: any) => {
    this.form.patchValue({
      roleName: res.roleName,
      description: res.description
    });
  });
}


  save() {
    this.roleService.updateRole(this.roleId, this.form.value)
      .subscribe(() => {
        alert('Role berhasil diupdate');
      });
  }
}
