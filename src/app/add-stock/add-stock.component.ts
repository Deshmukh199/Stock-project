import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-stock',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, MatSnackBarModule],
  templateUrl: './add-stock.component.html',
  styleUrls: ['./add-stock.component.css']
})
export class AddStockComponent implements OnInit {
  @Output() stockAdded = new EventEmitter();
  @Output() customerUpdated = new EventEmitter();

  loading = false;
  apiError: string | null = null;

  ALL_CUSTOMERS: any[] = [];
  ALL_STOCKS: any[] = [];

  newStockFormData = {
    customerName: '',
    stockTicker: '',
    companyName: '',
    lot: null,
    purchaseDate: '',
    purchasePrice: null,
    quantity: null,
    targetPrice: null,
    targetDays: null,
    stopLoss: null,
  };

  constructor(
    private http: HttpClient,
    private snackBar: MatSnackBar,
    private router: Router   // ✅ Router injected
  ) {}

  ngOnInit(): void {
    this.fetchCustomers();
    this.fetchStocks();
  }

  private fetchCustomers(): void {
    this.http.get<any>('http://127.0.0.1:8000/customers/list/').subscribe({
      next: (res) => {
        if (res?.status === 'success') {
          this.ALL_CUSTOMERS = res.data.map((c: any) => ({ name: c.Customer_Name }));
        }
      }
    });
  }

private fetchStocks(): void {
  this.http.get<any>('http://127.0.0.1:8000/tickers/list/').subscribe({
    next: (res) => {
      if (Array.isArray(res)) {
        this.ALL_STOCKS = res.map((s: any) => ({
          ticker: s.ticker,
          companyName: s.company_name
        }));
      }
    }
  });
}

// When ticker is selected, auto-fill company name
onTickerChange(selectedTicker: string): void {
  const stock = this.ALL_STOCKS.find(s => s.ticker === selectedTicker);
  if (stock) {
    this.newStockFormData.companyName = stock.companyName;
  } else {
    this.newStockFormData.companyName = '';
  }
}

  private toYYYYMMDD(dateStr: string): string {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  private addStock(payload: any): Observable<any> {
    return this.http.post('http://127.0.0.1:8000/stocks/add/', payload, {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  submitNewStockEntry(form: NgForm) {
    const payload = {
      customer_name: this.newStockFormData.customerName,
      ticker: this.newStockFormData.stockTicker,
      company_name: this.newStockFormData.companyName,
      lot: Number(this.newStockFormData.lot ?? 0),
      purchase_date: this.toYYYYMMDD(this.newStockFormData.purchaseDate),
      purchase_price: Number(this.newStockFormData.purchasePrice ?? 0),
      quantity_purchased: Number(this.newStockFormData.quantity ?? 0),
      target_price: this.newStockFormData.targetPrice,
      target_days: this.newStockFormData.targetDays,
      stop_loss: this.newStockFormData.stopLoss,
    };

    this.loading = true;
    this.addStock(payload).subscribe({
      next: () => {
        this.loading = false;
        this.snackBar.open('✅ Stock added successfully!', 'Close', {
          duration: 2000,
          panelClass: ['success-snackbar']
        });

        form.resetForm();

        // ✅ Auto-redirect to Dashboard
        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 2000);
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('❌ Failed to add stock.', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }
}
