import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';
import { RouterLink } from '@angular/router';

interface StockEntry {
  Stock_ID: string;
  Customer_ID: string;
  Customer_Name: string;
  Ticker: string;
  Company_Name: string;
  Lot: number;
  Purchase_Date: string;
  Purchase_Price: number;
  Quantity_Purchased: number;
  Target_Price: number;
  Target_Days: number;
  Stop_Loss: number;
  Value_Invested?: number;
  Current_Value?: number;
  Profit_Loss?: number;
}

interface RealTimeStock {
  ticker: string;
  company_name: string;
  open_price: number;
  high_price: number;
  low_price: number;
  close_price: number;
  volume: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  allStocks: StockEntry[] = [];
  filteredStocks: StockEntry[] = [];
  uniqueClientNames: string[] = [];
  selectedClient: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchStocks();
  }

  fetchStocks() {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    // Step 1: Fetch stock list
    this.http.get<any>('http://127.0.0.1:8000/stocks/list/', { headers }).subscribe({
      next: (response) => {
        if (response && response.data) {
          this.allStocks = response.data.map((item: StockEntry) => ({
            ...item,
            Value_Invested: item.Purchase_Price * item.Quantity_Purchased
          }));

          this.filteredStocks = [...this.allStocks];
          this.uniqueClientNames = Array.from(new Set(this.allStocks.map(s => s.Customer_Name)));

          // Step 2: Fetch real-time prices and calculate Current Value
          this.updateCurrentValues();
        }
      },
      error: (err) => console.error('Error fetching stock data:', err)
    });
  }

  updateCurrentValues() {
    this.http.get<RealTimeStock[]>('http://127.0.0.1:8000/stocks/realtime/').subscribe({
      next: (realtimeData) => {
        this.allStocks = this.allStocks.map(stock => {
          const match = realtimeData.find(rt => rt.ticker === stock.Ticker);
          if (match) {
            const currentValue = match.close_price * stock.Quantity_Purchased;
            return {
              ...stock,
              Current_Value: currentValue,
              Profit_Loss: currentValue - (stock.Purchase_Price * stock.Quantity_Purchased)
            };
          }
          return stock;
        });
        this.filterClients(); // Apply client filter after updating values
      },
      error: (err) => console.error('Error fetching real-time stock data:', err)
    });
  }

  filterClients() {
    if (!this.selectedClient) {
      this.filteredStocks = [...this.allStocks];
    } else {
      this.filteredStocks = this.allStocks.filter(s => s.Customer_Name === this.selectedClient);
    }
  }

  formatINR(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  }

 totalStocks() { 
  return this.allStocks.length; 
}

soldStocks() { 
  // Stocks in LOSS (to be sold)
  return this.allStocks.filter(s => (s.Profit_Loss ?? 0) < 0).length;
}

heldStocks() { 
  // Stocks in PROFIT (to be held)
  return this.allStocks.filter(s => (s.Profit_Loss ?? 0) >= 0).length;
}

totalCustomers() { 
  return this.uniqueClientNames.length; 
}

}
