import { Movie } from './Movie';
import { Cart } from './Cart';
import { MovieInfo } from './types';

// Создаем информацию о фильмах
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

// Создаем объекты фильмов
const movie1: Movie = new Movie(movieInfo1);
const movie2: Movie = new Movie(movieInfo2);
const movie3: Movie = new Movie(movieInfo3);

// Создаем корзину
const cart: Cart = new Cart();

// Добавляем фильмы в корзину
cart.add(movie1);
cart.add(movie2);
cart.add(movie3);

console.log('=== Демонстрация работы с фильмами ===');
console.log(`Фильм 1: ${movie1.getInfo()}`);
console.log(`Жанры: ${movie1.getGenres()}`);
console.log(`Длительность: ${movie1.getDuration()}`);
console.log(`Цена: ${movie1.price} руб.`);

console.log('\n=== Полная информация о фильме "Мстители" ===');
console.log(movie3.getFullInfo());

console.log('\n=== Демонстрация работы с корзиной ===');
console.log(`Количество товаров в корзине: ${cart.getItemCount()}`);
console.log(`Общая стоимость без скидки: ${cart.sum()} руб.`);
console.log(`Общая стоимость со скидкой 10%: ${cart.sumWithDiscount(10)} руб.`);
console.log(`Общая стоимость со скидкой 20%: ${cart.sumWithDiscount(20)} руб.`);

console.log('\n=== Удаление товара из корзины ===');
console.log('Удаляем фильм "Начало" (id: 2)');
cart.removeItem(2);
console.log(`Количество товаров после удаления: ${cart.getItemCount()}`);
console.log(`Общая стоимость после удаления: ${cart.sum()} руб.`);

console.log('\n=== Список товаров в корзине ===');
cart.getItems().forEach((item, index) => {
  console.log(`${index + 1}. ${item.name} - ${item.price} руб.`);
});
