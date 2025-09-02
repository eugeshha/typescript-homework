import { Cart } from '../Cart';
import { Movie } from '../Movie';
import { MovieInfo } from '../types';

describe('Cart', () => {
  let cart: Cart;
  let movie1: Movie;
  let movie2: Movie;
  let movie3: Movie;

  beforeEach(() => {
    cart = new Cart();
    
    const movieInfo1: MovieInfo = {
      id: 1,
      name: 'Интерстеллар',
      year: 2014,
      country: 'США, Великобритания',
      tagline: 'Следующий шаг человечества станет величайшим',
      genre: ['фантастика', 'драма', 'приключения'],
      duration: 169,
      price: 299
    };

    const movieInfo2: MovieInfo = {
      id: 2,
      name: 'Начало',
      year: 2010,
      country: 'США, Великобритания',
      tagline: 'Твой разум - место преступления',
      genre: ['фантастика', 'боевик', 'триллер'],
      duration: 148,
      price: 249
    };

    const movieInfo3: MovieInfo = {
      id: 3,
      name: 'Мстители',
      year: 2012,
      country: 'США',
      tagline: 'Avengers Assemble!',
      genre: ['фантастика', 'боевик', 'фэнтези', 'приключения'],
      duration: 137,
      price: 199
    };

    movie1 = new Movie(movieInfo1);
    movie2 = new Movie(movieInfo2);
    movie3 = new Movie(movieInfo3);
  });

  describe('add', () => {
    test('should add item to cart', () => {
      cart.add(movie1);
      expect(cart.getItemCount()).toBe(1);
      expect(cart.getItems()).toContain(movie1);
    });

    test('should add multiple items to cart', () => {
      cart.add(movie1);
      cart.add(movie2);
      cart.add(movie3);
      expect(cart.getItemCount()).toBe(3);
      expect(cart.getItems()).toContain(movie1);
      expect(cart.getItems()).toContain(movie2);
      expect(cart.getItems()).toContain(movie3);
    });

    test('should add Movie objects to cart and verify they implement CartItem', () => {
      // Проверяем, что Movie объекты можно добавить в корзину
      cart.add(movie1);
      cart.add(movie2);
      
      const items = cart.getItems();
      expect(items).toHaveLength(2);
      
      // Проверяем, что объекты имеют необходимые свойства CartItem
      items.forEach(item => {
        expect(item).toHaveProperty('id');
        expect(item).toHaveProperty('name');
        expect(item).toHaveProperty('price');
        expect(typeof item.id).toBe('number');
        expect(typeof item.name).toBe('string');
        expect(typeof item.price).toBe('number');
      });
    });
  });

  describe('getItems', () => {
    test('should return empty array for empty cart', () => {
      const items = cart.getItems();
      expect(items).toEqual([]);
      expect(Array.isArray(items)).toBe(true);
    });

    test('should return copy of items array', () => {
      cart.add(movie1);
      cart.add(movie2);
      
      const items1 = cart.getItems();
      const items2 = cart.getItems();
      
      expect(items1).toEqual(items2);
      expect(items1).not.toBe(items2); // разные ссылки на массивы
    });
  });

  describe('sum', () => {
    test('should return 0 for empty cart', () => {
      const sum: number = cart.sum();
      expect(sum).toBe(0);
    });

    test('should return correct sum for single item', () => {
      cart.add(movie1);
      const sum: number = cart.sum();
      expect(sum).toBe(299);
    });

    test('should return correct sum for multiple items', () => {
      cart.add(movie1); // 299
      cart.add(movie2); // 249
      cart.add(movie3); // 199
      const sum: number = cart.sum();
      expect(sum).toBe(747);
    });
  });

  describe('sumWithDiscount', () => {
    beforeEach(() => {
      cart.add(movie1); // 299
      cart.add(movie2); // 249
      cart.add(movie3); // 199
      // Общая сумма: 747
    });

    test('should return correct sum with 0% discount', () => {
      const sum: number = cart.sumWithDiscount(0);
      expect(sum).toBe(747);
    });

    test('should return correct sum with 10% discount', () => {
      const sum: number = cart.sumWithDiscount(10);
      expect(sum).toBe(672.3);
    });

    test('should return correct sum with 50% discount', () => {
      const sum: number = cart.sumWithDiscount(50);
      expect(sum).toBe(373.5);
    });

    test('should return correct sum with 100% discount', () => {
      const sum: number = cart.sumWithDiscount(100);
      expect(sum).toBe(0);
    });

    test('should throw error for negative discount', () => {
      expect(() => {
        cart.sumWithDiscount(-1);
      }).toThrow('Скидка должна быть от 0 до 100 процентов');
    });

    test('should throw error for discount greater than 100', () => {
      expect(() => {
        cart.sumWithDiscount(101);
      }).toThrow('Скидка должна быть от 0 до 100 процентов');
    });

    test('should handle decimal discount values', () => {
      const sum: number = cart.sumWithDiscount(15.5);
      expect(sum).toBe(631.215);
    });
  });

  describe('removeItem', () => {
    beforeEach(() => {
      cart.add(movie1);
      cart.add(movie2);
      cart.add(movie3);
    });

    test('should remove item by id', () => {
      cart.removeItem(2);
      expect(cart.getItemCount()).toBe(2);
      expect(cart.getItems()).not.toContain(movie2);
      expect(cart.getItems()).toContain(movie1);
      expect(cart.getItems()).toContain(movie3);
    });

    test('should remove first item', () => {
      cart.removeItem(1);
      expect(cart.getItemCount()).toBe(2);
      expect(cart.getItems()).not.toContain(movie1);
    });

    test('should remove last item', () => {
      cart.removeItem(3);
      expect(cart.getItemCount()).toBe(2);
      expect(cart.getItems()).not.toContain(movie3);
    });

    test('should throw error when removing non-existent item', () => {
      expect(() => {
        cart.removeItem(999);
      }).toThrow('Товар с id 999 не найден в корзине');
    });

    test('should throw error when removing from empty cart', () => {
      const emptyCart = new Cart();
      expect(() => {
        emptyCart.removeItem(1);
      }).toThrow('Товар с id 1 не найден в корзине');
    });
  });

  describe('clear', () => {
    test('should clear empty cart', () => {
      cart.clear();
      expect(cart.getItemCount()).toBe(0);
      expect(cart.getItems()).toEqual([]);
    });

    test('should clear cart with items', () => {
      cart.add(movie1);
      cart.add(movie2);
      cart.add(movie3);
      
      cart.clear();
      expect(cart.getItemCount()).toBe(0);
      expect(cart.getItems()).toEqual([]);
    });
  });

  describe('getItemCount', () => {
    test('should return 0 for empty cart', () => {
      expect(cart.getItemCount()).toBe(0);
    });

    test('should return correct count for items', () => {
      cart.add(movie1);
      expect(cart.getItemCount()).toBe(1);
      
      cart.add(movie2);
      expect(cart.getItemCount()).toBe(2);
      
      cart.add(movie3);
      expect(cart.getItemCount()).toBe(3);
    });

    test('should return correct count after removal', () => {
      cart.add(movie1);
      cart.add(movie2);
      cart.add(movie3);
      expect(cart.getItemCount()).toBe(3);
      
      cart.removeItem(2);
      expect(cart.getItemCount()).toBe(2);
    });
  });
});
