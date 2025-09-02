import { Movie } from '../Movie';
import { MovieInfo } from '../types';

describe('Movie', () => {
  let movieInfo: MovieInfo;
  let movie: Movie;

  beforeEach(() => {
    movieInfo = {
      id: 1,
      name: 'Интерстеллар',
      year: 2014,
      country: 'США, Великобритания',
      tagline: 'Следующий шаг человечества станет величайшим',
      genre: ['фантастика', 'драма', 'приключения'],
      duration: 169,
      price: 299
    };
    movie = new Movie(movieInfo);
  });

  test('should create movie with correct properties', () => {
    expect(movie.id).toBe(1);
    expect(movie.name).toBe('Интерстеллар');
    expect(movie.year).toBe(2014);
    expect(movie.country).toBe('США, Великобритания');
    expect(movie.tagline).toBe('Следующий шаг человечества станет величайшим');
    expect(movie.genre).toEqual(['фантастика', 'драма', 'приключения']);
    expect(movie.duration).toBe(169);
    expect(movie.price).toBe(299);
  });

  test('should create a copy of genre array', () => {
    const originalGenre = movieInfo.genre;
    const movieGenre = movie.genre;
    
    expect(movieGenre).toEqual(originalGenre);
    expect(movieGenre).not.toBe(originalGenre); // разные ссылки на массивы
    
    // Изменение оригинального массива не должно влиять на фильм
    originalGenre.push('триллер');
    expect(movie.genre).toEqual(['фантастика', 'драма', 'приключения']);
  });

  test('should return correct info string', () => {
    const info: string = movie.getInfo();
    expect(info).toBe('Интерстеллар (2014) - США, Великобритания');
  });

  test('should return correct genres string', () => {
    const genres: string = movie.getGenres();
    expect(genres).toBe('фантастика, драма, приключения');
  });

  test('should return correct duration string', () => {
    const duration: string = movie.getDuration();
    expect(duration).toBe('169 мин. / 02:49');
  });

  test('should handle duration with only minutes', () => {
    const shortMovieInfo: MovieInfo = {
      ...movieInfo,
      duration: 45
    };
    const shortMovie: Movie = new Movie(shortMovieInfo);
    expect(shortMovie.getDuration()).toBe('45 мин. / 00:45');
  });

  test('should handle duration with exact hours', () => {
    const exactHourMovieInfo: MovieInfo = {
      ...movieInfo,
      duration: 120
    };
    const exactHourMovie: Movie = new Movie(exactHourMovieInfo);
    expect(exactHourMovie.getDuration()).toBe('120 мин. / 02:00');
  });

  test('should return correct full info string', () => {
    const fullInfo: string = movie.getFullInfo();
    const expectedInfo = `Интерстеллар
Год: 2014
Страна: США, Великобритания
Слоган: «Следующий шаг человечества станет величайшим»
Жанр: фантастика, драма, приключения
Время: 169 мин. / 02:49`;
    expect(fullInfo).toBe(expectedInfo);
  });

  test('should implement CartItem interface', () => {
    expect(movie.id).toBeDefined();
    expect(movie.name).toBeDefined();
    expect(movie.price).toBeDefined();
    expect(typeof movie.id).toBe('number');
    expect(typeof movie.name).toBe('string');
    expect(typeof movie.price).toBe('number');
  });
});
