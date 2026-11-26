import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppRoutingModule } from './app-routing-module';
import { Showmovie } from './components/showmovie/showmovie';

describe('AppRoutingModule', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AppRoutingModule],
    });
  });

  it('routes /movie-by-id to the movie lookup component', () => {
    const route = TestBed.inject(Router).config.find(
      (configuredRoute) => configuredRoute.path === 'movie-by-id',
    );

    expect(route?.component).toBe(Showmovie);
  });
});
