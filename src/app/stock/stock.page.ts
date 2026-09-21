import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonBadge } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { StockService, Stock } from '../core/stock';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-stock',
  templateUrl: './stock.page.html',
  styleUrls: ['./stock.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonBadge, CommonModule],
})
export class StockPage implements OnInit {

  stockList: Stock[] = [];
  imageBaseUrl = environment.apiUrl.replace('/api', '/uploads/products');

  constructor(
    private stockService: StockService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadStock();
  }

  loadStock() {
    this.stockService.getAll().subscribe({
      next: (data) => {
        this.stockList = data;
        this.cdr.detectChanges();
      }
    });
  }

}
