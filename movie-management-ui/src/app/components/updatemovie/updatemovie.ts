import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MovieService } from '../../services/movie';
import { MovieModel } from '../../movie';


@Component({
  selector: 'app-movie-update',
  standalone: false,
  templateUrl: './updatemovie.html',
  styleUrls: ['./updatemovie.css']
})

export class MovieUpdate implements OnInit {
  movieId!: number;
  movieForm!: FormGroup;
  movieNotFound = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService

  ) { }


  ngOnInit(): void {
    this.movieForm = this.fb.group({
      movieId: [{ value: null, disabled: true }],
      movieName: ['', [Validators.required, Validators.minLength(2)]],
      director: ['', Validators.required],
      genre: ['', Validators.required],
      rating: [null, [Validators.required, Validators.min(0), Validators.max(10)]],
      releaseYear: [null, [Validators.required, Validators.min(1888), Validators.max(2100)]]
    });
    this.movieId = Number(this.route.snapshot.paramMap.get('movieId'));
    this.loadMovie();

  }


  loadMovie(): void {
    const movie = this.movieService.getMovieById(this.movieId);
    if (movie) {
      this.movieForm.patchValue({
        movieId: movie.movieId,
        movieName: movie.movieName,
        director: movie.director,
        genre: movie.genre,
        rating: movie.rating,
        releaseYear: movie.releaseYear
      });
    } else {
      this.movieNotFound = true;
    }
  }

  updateMovie(): void {
    if (this.movieForm.invalid) {
      this.movieForm.markAllAsTouched();
      return;
    }

    const updatedMovie: MovieModel = {
      movieId: this.movieId,
      ...this.movieForm.getRawValue()
    };


    const updated = this.movieService.updateMovie(this.movieId, updatedMovie);
    if (updated) {
      alert('Movie updated successfully');
      this.router.navigate(['/movies']);
    } else {
      alert('Unable to update movie');
    }
  }


  cancel(): void {
    this.router.navigate(['/movies']);
  }

}






