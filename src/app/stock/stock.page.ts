import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonBadge, IonButton, IonInput, IonModal, IonText, IonToast, IonButtons } from '@ionic/angular';
import { LogoutButton } from '../core/logout-button';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StockService, Stock } from '../core/stock';
import { Auth } from '../core/auth';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-stock',
  templateUrl: './stock.page.html',
  styleUrls: ['./stock.page.scss'],
  imports: [IonButtons, LogoutButton, IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonBadge, IonButton, IonInput, IonModal, IonText, IonToast, CommonModule, FormsModule],
})
export class StockPage implements OnInit {

  stockList: Stock[] = [];
  imageBaseUrl = environment.apiUrl.replace('/api', '/uploads/products');

  // "Ingresar mercadería": stock income from a supplier (requires stock.adjust)
  stockToReceive: Stock | null = null;
  receiveQuantity: number | string | null = null;
  receiveReason = '';
  errorMessage = '';
  successMessage = '';
  // Blocks repeated taps on "Confirmar ingreso" while a request is in flight (avoids duplicate incomes)
  saving = false;

  constructor(
    private stockService: StockService,
    private auth: Auth,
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

  /** Same rule as the web: the owner or an employee with stock.adjust can receive goods. */
  canReceiveGoods(): boolean {
    return this.auth.hasPermission('stock.adjust');
  }

  openReceiveForm(stock: Stock) {
    this.stockToReceive = stock;
    this.receiveQuantity = null;
    this.receiveReason = '';
    this.errorMessage = '';
    this.saving = false;
  }

  closeReceiveForm() {
    this.stockToReceive = null;
    this.saving = false;
  }

  confirmReceive() {
    if (!this.stockToReceive || this.saving) {
      return;
    }
    const raw = this.receiveQuantity;
    const quantity = Number(raw);
    // The backend takes an Integer quantity and rejects values <= 0
    if (raw === null || raw === '' || !Number.isInteger(quantity) || quantity <= 0) {
      this.errorMessage = 'Ingresá una cantidad entera mayor a cero.';
      return;
    }
    this.saving = true;
    this.errorMessage = '';
    this.stockService.adjustStock(this.stockToReceive.productId, 'in', quantity, this.receiveReason.trim()).subscribe({
      next: () => {
        this.closeReceiveForm();
        this.successMessage = 'Mercadería ingresada.';
        this.loadStock();
      },
      error: (err) => {
        console.error('Error al ingresar mercadería:', err);
        this.saving = false;
        this.errorMessage = err.error?.message ?? 'No se pudo ingresar la mercadería';
        this.cdr.detectChanges();
      }
    });
  }

}
