import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';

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
  selector: 'app-hold-stock',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './hold-stock.component.html',
  styleUrls: ['./hold-stock.component.css']
})
export class HoldStockComponent implements OnInit {

  allStocks: StockEntry[] = [];
  loading: boolean = true;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchAllStocks();
  }

  fetchAllStocks() {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    // 1️⃣ Get stock list (customer holdings)
    this.http.get<any>('http://127.0.0.1:8000/stocks/list/', { headers }).subscribe({
      next: (response) => {
        if (response && response.data) {
          this.allStocks = response.data.map((item: StockEntry) => ({
            ...item,
            Value_Invested: item.Purchase_Price * item.Quantity_Purchased
          }));

          // 2️⃣ After list, fetch realtime data
          this.updateWithRealtime();
        }
      },
      error: (err) => {
        console.error('Error fetching stock list:', err);
        this.loading = false;
      }
    });
  }

  updateWithRealtime() {
    this.http.get<RealTimeStock[]>('http://127.0.0.1:8000/stocks/realtime/').subscribe({
      next: (realtimeData) => {
        this.allStocks = this.allStocks
          .map(stock => {
            const match = realtimeData.find(rt => rt.ticker === stock.Ticker);
            if (match) {
              const currentValue = match.close_price * stock.Quantity_Purchased;
              const profitLoss = currentValue - (stock.Purchase_Price * stock.Quantity_Purchased);
              return {
                ...stock,
                Current_Value: currentValue,
                Profit_Loss: profitLoss
              };
            }
            return stock;
          })
          // 3️⃣ Only keep profitable stocks
          .filter(stock => (stock.Profit_Loss ?? 0) > 0);

        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching realtime stock data:', err);
        this.loading = false;
      }
    });
  }

  formatINR(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  }
}
