import { getGenres } from "./fakeGenreService";

const genres = getGenres();

const movies = [
  {
    _id: "1",
    title: "Terminator",
    genre: genres[0],
    numberInStock: 6,
    dailyRentalRate: 2.5,
    liked: true
  },
  {
    _id: "2",
    title: "Die Hard",
    genre: genres[0],
    numberInStock: 5,
    dailyRentalRate: 2.5
  },
  {
    _id: "3",
    title: "Get Out",
    genre: genres[2],
    numberInStock: 8,
    dailyRentalRate: 3.5
  },
  {
    _id: "4",
    title: "Trip to Italy",
    genre: genres[1],
    numberInStock: 7,
    dailyRentalRate: 3.5
  },
  {
    _id: "5",
    title: "Airplane",
    genre: genres[1],
    numberInStock: 7,
    dailyRentalRate: 3.5
  },
  {
    _id: "6",
    title: "Wedding Crashers",
    genre: genres[3],
    numberInStock: 7,
    dailyRentalRate: 3.5
  }
];

export function getMovies() {
  return movies;
}

export function getMovie(id) {
  return movies.find(m => m._id === id);
}

export function saveMovie(movie) {
  let movieInDb = movies.find(m => m._id === movie._id) || {};
  movieInDb.title = movie.title;
  movieInDb.genre = genres.find(g => g._id === movie.genreId);
  movieInDb.numberInStock = movie.numberInStock;
  movieInDb.dailyRentalRate = movie.dailyRentalRate;

  if (!movieInDb._id) {
    movieInDb._id = Date.now().toString();
    movies.push(movieInDb);
  }

  return movieInDb;
}

export function deleteMovie(id) {
  const index = movies.findIndex(m => m._id === id);
  movies.splice(index, 1);
}
