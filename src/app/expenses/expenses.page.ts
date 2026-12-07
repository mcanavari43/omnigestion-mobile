import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonButton, IonInput, IonModal, IonText, IonButtons } from '@ionic/angular';
import { LogoutButton } from '../core/logout-button';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService, Expense } from '../core/expense';

@Component({
  selector: 'app-expenses',
  templateUrl: './expenses.page.html',
  styleUrls: ['./expenses.page.scss'],
  imports: [IonButtons, LogoutButton, IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonButton, IonInput, IonModal, IonText, CommonModule, FormsModule],
})
export class ExpensesPage implements OnInit {

  expenses: Expense[] = [];
  showForm = false;
  newExpense: Partial<Expense> = {};
  selectedFile: File | null = null;
  savedExpenseId: number | null = null;
  errorMessage = '';
  // Blocks repeated taps on "Guardar" while a request is in flight (avoids duplicate expenses)
  saving = false;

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
    this.selectedFile = null;
    this.savedExpenseId = null;
    this.errorMessage = '';
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.saving = false;
  }

  saveExpense() {
    if (this.saving) {
      return;
    }
    this.saving = true;
    this.errorMessage = '';
    // The expense was already created and only its receipt failed: retry the upload only
    if (this.savedExpenseId) {
      if (this.selectedFile) {
        this.uploadReceipt(this.savedExpenseId, this.selectedFile);
      } else {
        this.closeForm();
      }
      return;
    }
    this.expenseService.create(this.newExpense).subscribe({
      next: (created) => {
        if (this.selectedFile && created.id) {
          this.uploadReceipt(created.id, this.selectedFile);
        } else {
          this.closeForm();
          this.loadExpenses();
        }
      },
      error: (err) => {
        console.error('Error al crear gasto:', err);
        this.saving = false;
        this.errorMessage = err.error?.message ?? 'No se pudo registrar el gasto';
        this.cdr.detectChanges();
      }
    });
  }

  private uploadReceipt(expenseId: number, file: File) {
    this.expenseService.uploadReceipt(expenseId, file).subscribe({
      next: () => {
        this.closeForm();
        this.loadExpenses();
      },
      error: (err) => {
        this.savedExpenseId = expenseId;
        this.saving = false;
        this.errorMessage = err.error?.message ?? 'No se pudo subir el comprobante';
        this.cdr.detectChanges();
        this.loadExpenses();
      }
    });
  }

}
