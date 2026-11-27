import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { MovieService } from '../../services/movie-new';
import { MovieCreate } from './createmovie';

describe('Createmovie', () => {
  let component: MovieCreate;
  let fixture: ComponentFixture<MovieCreate>;
  let addMovie: ReturnType<typeof vi.fn>;
  let navigate: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    addMovie = vi.fn();
    navigate = vi.fn();

    await TestBed.configureTestingModule({
      declarations: [MovieCreate],
      imports: [ReactiveFormsModule],
      providers: [
        { provide: MovieService, useValue: { addMovie } },
        { provide: Router, useValue: { navigate } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieCreate);
    component = fixture.componentInstance;
    vi.spyOn(window, 'alert').mockImplementation(() => {});
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('sends the entered movie ID when creating a movie', () => {
    const movie = {
      movieId: 105,
      movieName: 'Arrival',
      director: 'Denis Villeneuve',
      genre: 'Science Fiction',
      rating: 7.9,
      releaseYear: 2016,
    };
    addMovie.mockReturnValue(of(movie));
    component.movieForm.setValue(movie);

    component.addMovie();

    expect(addMovie).toHaveBeenCalledWith(movie);
  });
});
