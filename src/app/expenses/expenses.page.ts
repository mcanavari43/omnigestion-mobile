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

  constructor(
    private expenseService: ExpenseService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadExpenses();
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
      next: () => {
        this.closeForm();
        this.loadExpenses();
      },
      error: (err) => console.error('Error al crear gasto:', err)
    });
  }

}
