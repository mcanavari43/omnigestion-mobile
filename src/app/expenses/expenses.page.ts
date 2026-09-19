import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonButton, IonInput, IonModal } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService, Expense } from '../core/expense';

@Component({
  selector: 'app-expenses',
  templateUrl: './expenses.page.html',
  styleUrls: ['./expenses.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonButton, IonInput, IonModal, CommonModule, FormsModule],
})
export class ExpensesPage implements OnInit {

  expenses: Expense[] = [];
  showForm = false;
  newExpense: Partial<Expense> = {};
  selectedFile: File | null = null;

  constructor(
    private expenseService: ExpenseService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadExpenses();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0] ?? null;
  }

  loadExpenses() {
    this.expenseService.getAll().subscribe({
      next: (data) => {
        this.expenses = data;
        this.cdr.detectChanges();
      }
    });
  }

  openForm() {
    this.newExpense = {};
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
  }

  saveExpense() {
    this.expenseService.create(this.newExpense).subscribe({
      next: (created) => {
        if (this.selectedFile && created.id) {
          this.expenseService.uploadReceipt(created.id, this.selectedFile).subscribe({
            next: () => {
              this.closeForm();
              this.loadExpenses();
            },
            error: (err) => {
              console.error('Error al subir comprobante:', err);
              this.closeForm();
              this.loadExpenses();
            }
          });
        } else {
          this.closeForm();
          this.loadExpenses();
        }
      },
      error: (err) => console.error('Error al crear gasto:', err)
    });
  }

}
