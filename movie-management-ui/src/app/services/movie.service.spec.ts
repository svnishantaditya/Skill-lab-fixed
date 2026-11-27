import { MovieService } from './movie';

describe('MovieService.updateMovie', () => {
  let service: MovieService;

  beforeEach(() => {
    service = new MovieService();
  });

  it('updates an existing movie', () => {
    const updatedDetails = {
      movieName: 'Interstellar Updated',
      director: 'Christopher Nolan',
      genre: 'Science Fiction',
      rating: 9,
      releaseYear: 2014,
    };

    expect(service.updateMovie(101, updatedDetails)).toBe(true);
    expect(service.getMovieById(101)).toEqual({
      movieId: 101,
      ...updatedDetails,
    });
  });

  it('returns false when the movie does not exist', () => {
    const updatedDetails = {
      movieName: 'Unknown',
      director: 'Unknown',
      genre: 'Unknown',
      rating: 0,
      releaseYear: 2000,
    };

    expect(service.updateMovie(999, updatedDetails)).toBe(false);
  });
});
