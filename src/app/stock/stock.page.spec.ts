import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, Subject, throwError } from 'rxjs';
import { StockPage } from './stock.page';
import { StockService, Stock } from '../core/stock';
import { Auth } from '../core/auth';

const RICE: Stock = { id: 1, productId: 7, productName: 'Arroz', productImage: '', currentQuantity: 5, minimumQuantity: 2 };

describe('StockPage', () => {
  let component: StockPage;
  let fixture: ComponentFixture<StockPage>;
  let stockService: { getAll: ReturnType<typeof vi.fn>; adjustStock: ReturnType<typeof vi.fn> };
  let auth: { hasPermission: ReturnType<typeof vi.fn> };

  function setup(canAdjust: boolean) {
    stockService = {
      getAll: vi.fn().mockReturnValue(of([RICE])),
      adjustStock: vi.fn().mockReturnValue(of({ ...RICE, currentQuantity: 15 })),
    };
    auth = { hasPermission: vi.fn().mockImplementation((code: string) => canAdjust && code === 'stock.adjust') };
    TestBed.configureTestingModule({
      providers: [
        { provide: StockService, useValue: stockService },
        { provide: Auth, useValue: auth },
      ],
    });
    fixture = TestBed.createComponent(StockPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }

  function receiveButtons(): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('ion-button.btn-receive'));
  }

  it('should create', () => {
    setup(true);
    expect(component).toBeTruthy();
  });

  it('shows "Ingresar" per product when the user has stock.adjust', () => {
    setup(true);
    expect(receiveButtons().length).toBe(1);
    expect(receiveButtons()[0].textContent?.trim()).toBe('Ingresar');
  });

  it('hides "Ingresar" without the stock.adjust permission', () => {
    setup(false);
    expect(receiveButtons().length).toBe(0);
  });

  it('sends a stock income with the quantity and reason, then refreshes and confirms', () => {
    setup(true);
    component.openReceiveForm(RICE);
    component.receiveQuantity = 10;
    component.receiveReason = ' Proveedor ';

    component.confirmReceive();

    expect(stockService.adjustStock).toHaveBeenCalledWith(7, 'in', 10, 'Proveedor');
    expect(component.stockToReceive).toBeNull();
    expect(component.successMessage).toBe('Mercadería ingresada.');
    expect(stockService.getAll).toHaveBeenCalledTimes(2);
  });

  it.each([null, '', 0, -3, 2.5])('does not call the service for an invalid quantity (%s)', (quantity) => {
    setup(true);
    component.openReceiveForm(RICE);
    component.receiveQuantity = quantity as number | string | null;

    component.confirmReceive();

    expect(stockService.adjustStock).not.toHaveBeenCalled();
    expect(component.errorMessage).toBe('Ingresá una cantidad entera mayor a cero.');
    expect(component.saving).toBe(false);
  });

  it('blocks repeated submissions while saving', () => {
    setup(true);
    const pending = new Subject<Stock>();
    stockService.adjustStock.mockReturnValue(pending.asObservable());
    component.openReceiveForm(RICE);
    component.receiveQuantity = 3;

    component.confirmReceive();
    component.confirmReceive();

    expect(component.saving).toBe(true);
    expect(stockService.adjustStock).toHaveBeenCalledTimes(1);
  });

  it('shows the backend message on error and allows retrying', () => {
    setup(true);
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    stockService.adjustStock.mockReturnValue(throwError(() => ({ error: { message: 'No tiene permiso para ajustar stock' } })));
    component.openReceiveForm(RICE);
    component.receiveQuantity = 3;

    component.confirmReceive();

    expect(component.errorMessage).toBe('No tiene permiso para ajustar stock');
    expect(component.saving).toBe(false);
    expect(component.stockToReceive).toBe(RICE);
  });

  it('falls back to a generic message when the backend sends none', () => {
    setup(true);
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    stockService.adjustStock.mockReturnValue(throwError(() => ({ status: 0 })));
    component.openReceiveForm(RICE);
    component.receiveQuantity = 3;

    component.confirmReceive();

    expect(component.errorMessage).toBe('No se pudo ingresar la mercadería');
  });
});
