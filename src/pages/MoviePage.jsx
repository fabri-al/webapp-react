import { Link } from "react-router-dom"
import ReviewCard from "../components/ReviewCard";
import ReviewForm from "../components/ReviewForm";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import axios from "axios";

function MoviePage() {


	const { id } = useParams();

		const [movie, setMovie] = useState({});

	function getMovieData() {
		axios.get(`http://localhost:3001/api/movies/${id}`).then(response => {
			console.log(response.data);
			setMovie(response.data);
		}).catch(err => console.error("Ops...", err.message));
	}

	useEffect(() => {

		console.log("Siamo sulla pagina per movieId: ", id);
		getMovieData();

	}, [id]);

	return <>
		<Link to="/movies">Torna alla lista film</Link>
		<h1>{movie.title}</h1>
		<div>Media recensioni: {movie.average_review}</div>
		<p>{movie.abstract}</p>

		<div className="cards-container">
			{movie.reviews?.map((recensione, i) => <ReviewCard key={i} review={recensione} />)}
		</div>

		<Link to="/movies/1">Vai al mio film preferito</Link>

		<br />
		<br />

		<ReviewForm movieId={movie.id} onNewReview={getMovieData} />
	</>
}

export default MoviePage