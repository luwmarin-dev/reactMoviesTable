import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Joi from 'joi';
import Form from './common/form';
import { getGenres } from '../services/fakeGenreService'; // Usually plural in Vidly
import { getMovie, saveMovie } from '../services/fakeMovieService';


class MovieForm extends Form {
    state = { 
        data: { title: '', genreId: '', numberInStock: 0, dailyRentalRate: 0 },
        genres: [],
        errors: {}
    };

    schema = Joi.object({
        _id: Joi.string(),
        title: Joi.string().required().label("Title"),
        genreId: Joi.string().required().label("Genre"),
        numberInStock: Joi.number().required().min(0).max(100).label("Number in Stock"),
        dailyRentalRate: Joi.number().required().min(0).max(10).label("Daily Rental Rate")
    });

    componentDidMount() {
        // 1. Load Genres
        const genres = getGenres();
        this.setState({ genres });

        // 2. Access ID via the wrapper props
        const movieId = this.props.params.id; 
        if (movieId === "new") return;

        const movie = getMovie(movieId);
        // Using navigate instead of history.replace
        if (!movie) return this.props.navigate("/not-found", { replace: true });

        this.setState({ data: this.mapToViewModel(movie) });
    }

    mapToViewModel(movie) {
        return {
            _id: movie._id,
            title: movie.title,
            genreId: movie.genre._id,
            numberInStock: movie.numberInStock,
            dailyRentalRate: movie.dailyRentalRate
        };
    }

    doSubmit = () => {
        saveMovie(this.state.data);
        // Use navigate from the wrapper
        this.props.navigate("/movies");
    }

    render() { 
        // Notice: NO hooks here anymore!
        return (
            <div>
                <h1>Movie Form {this.props.params.id}</h1> 
                <form onSubmit={this.handleSubmit}>
                    {this.renderInput("title", "Title")}
                    {this.renderSelect("genreId", "Genre", this.state.genres)}
                    {this.renderInput("numberInStock", "Number in Stock", "number")}
                    {this.renderInput("dailyRentalRate", "Daily Rental Rate", "number")}
                    {this.renderButton("Save")}
                </form>
            </div>
        );
    }
}

function withRouter(Component) {
  return (props) => {
    const params = useParams();
    const navigate = useNavigate();

    return (
      <Component
        {...props}
        params={params}
        navigate={navigate}
      />
    );
  };
}



export default withRouter(MovieForm);