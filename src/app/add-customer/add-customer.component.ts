import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; // 👈 import Router

@Component({
  selector: 'app-add-customer',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './add-customer.component.html',
  styleUrls: ['./add-customer.component.css']
})
export class AddCustomerComponent {

  customer: any = {
    customer_name: '',
    dob: '',
    gender: '',
    contact_number: '',
    email: '',
    country: '',
    state: ''
  };

  submitting = false;
  successMessage = '';
  errorMessage = '';

  readonly API_URL = 'http://127.0.0.1:8000/customers/add/';

  constructor(private http: HttpClient, private router: Router) {} // 👈 inject Router

  submitCustomer(form: any) {
    if (form.invalid) {
      Object.values(form.controls).forEach((c: any) => c.markAsTouched());
      return;
    }

    this.submitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    const payload = { ...this.customer };
    console.log('Sending payload:', payload);

    this.http.post(this.API_URL, payload).subscribe({
      next: () => {
        this.successMessage = 'Customer added successfully.';
        this.submitting = false;
        form.resetForm();
        this.customer = {} as any;

        // ✅ Redirect to dashboard after 1s delay (optional)
        setTimeout(() => {
          this.router.navigate(['/dashboard']); // replace with your dashboard route
        }, 1000);
      },
      error: (err) => {
        console.error('Create customer error', err);
        this.errorMessage = err?.error?.detail || 'Failed to add customer.';
        this.submitting = false;
      }
    });
  }
}
