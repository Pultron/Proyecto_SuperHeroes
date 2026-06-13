import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-user-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-registration.component.html',
  styleUrls: ['./user-registration.component.scss']
})
export class UserRegistrationComponent implements OnInit {
  registerForm!: FormGroup;
  message = '';
  isError = false;
  loading = false;

  private fb = inject(FormBuilder);
  private usersService = inject(UsersService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['user']
    });
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.message = '';

    this.usersService.registerUser(this.registerForm.value).subscribe({
      next: () => {
        this.loading = false;
        this.message = 'Usuario registrado con exito.';
        this.isError = false;
        this.registerForm.reset({ role: 'user' });
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.loading = false;
        this.message = err?.error?.message ?? 'Error al registrar usuario';
        this.isError = true;
        this.cdr.detectChanges();
      }
    });
  }
}
