import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'tabs',
    loadComponent: () => import('./tabs/tabs.page').then((m) => m.TabsPage),
    children: [
      {
        path: 'stock',
        loadComponent: () => import('./stock/stock.page').then(m => m.StockPage)
      },
      {
        path: 'expenses',
        loadComponent: () => import('./expenses/expenses.page').then(m => m.ExpensesPage)
      },
      {
        path: '',
        redirectTo: 'stock',
        pathMatch: 'full'
      },
    ]
  },
];
