import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Stock {
  id: number;
  productId: number;
  productName: string;
  productImage: string;
  currentQuantity: number;
  minimumQuantity: number;

}

@Injectable({
  providedIn: 'root'
})
export class StockService {

  private apiUrl = `${environment.apiUrl}/stock`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<Stock[]> {
    return this.http.get<Stock[]>(this.apiUrl);
  }

  adjustStock(productId: number, type: string, quantity: number, reason: string): Observable<Stock> {
    return this.http.post<Stock>(`${this.apiUrl}/${productId}/movements?type=${encodeURIComponent(type)}&quantity=${quantity}&reason=${encodeURIComponent(reason)}`, {});
  }

}
