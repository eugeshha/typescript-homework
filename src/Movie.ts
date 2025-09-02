import { MovieInfo, CartItem } from './types';

export class Movie implements CartItem {
  public readonly id: number;
  public readonly name: string;
  public readonly year: number;
  public readonly country: string;
  public readonly tagline: string;
  public readonly genre: string[];
  public readonly duration: number;
  public readonly price: number;

  constructor(movieInfo: MovieInfo) {
    this.id = movieInfo.id;
    this.name = movieInfo.name;
    this.year = movieInfo.year;
    this.country = movieInfo.country;
    this.tagline = movieInfo.tagline;
    this.genre = [...movieInfo.genre]; // создаем копию массива
    this.duration = movieInfo.duration;
    this.price = movieInfo.price;
  }

  public getInfo(): string {
    return `${this.name} (${this.year}) - ${this.country}`;
  }

  public getGenres(): string {
    return this.genre.join(', ');
  }

  public getDuration(): string {
    const hours = Math.floor(this.duration / 60);
    const minutes = this.duration % 60;
    return `${this.duration} мин. / ${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  }

  public getFullInfo(): string {
    return `${this.name}
Год: ${this.year}
Страна: ${this.country}
Слоган: «${this.tagline}»
Жанр: ${this.getGenres()}
Время: ${this.getDuration()}`;
  }
}
