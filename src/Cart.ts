import { CartItem } from './types';

export class Cart {
  private items: CartItem[] = [];

  public add(item: CartItem): void {
    this.items.push(item);
  }

  public getItems(): CartItem[] {
    return [...this.items]; // возвращаем копию массива
  }

  public sum(): number {
    return this.items.reduce((total: number, item: CartItem): number => {
      return total + item.price;
    }, 0);
  }

  public sumWithDiscount(discount: number): number {
    if (discount < 0 || discount > 100) {
      throw new Error('Скидка должна быть от 0 до 100 процентов');
    }
    
    const totalSum: number = this.sum();
    const discountAmount: number = (totalSum * discount) / 100;
    return totalSum - discountAmount;
  }

  public removeItem(id: number): void {
    const index: number = this.items.findIndex((item: CartItem): boolean => item.id === id);
    
    if (index === -1) {
      throw new Error(`Товар с id ${id} не найден в корзине`);
    }
    
    this.items.splice(index, 1);
  }

  public clear(): void {
    this.items = [];
  }

  public getItemCount(): number {
    return this.items.length;
  }
}
