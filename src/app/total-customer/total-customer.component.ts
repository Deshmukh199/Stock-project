import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';

interface CustomerApiResponse {
  Customer_ID: string;
  Customer_Name: string;
  DOB: string;
  Gender: string;
  Contact_Number: number;
  Email: string;
  Country: string;
  State: string;
  Amount_Invested_INR: number;
  Current_Invested_Value: number;
}

interface CustomerSummary {
  name: string;
  invested: number;
  currentValue: number;
  profitLoss: number;
}

@Component({
  selector: 'app-total-customer',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './total-customer.component.html',
  styleUrls: ['./total-customer.component.css']
})
export class TotalCustomerComponent implements OnInit {

  customers: CustomerSummary[] = [];
  loading: boolean = true;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchCustomers();
  }

  fetchCustomers() {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    this.http.get<any>('http://127.0.0.1:8000/customers/list/', { headers }).subscribe({
      next: (response) => {
        if (response && response.data) {
          this.customers = response.data.map((c: CustomerApiResponse) => ({
            name: c.Customer_Name,
            invested: c.Amount_Invested_INR,
            currentValue: c.Current_Invested_Value,
            profitLoss: c.Current_Invested_Value - c.Amount_Invested_INR
          }));
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching customer list:', err);
        this.loading = false;
      }
    });
  }

  formatINR(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  }
}
