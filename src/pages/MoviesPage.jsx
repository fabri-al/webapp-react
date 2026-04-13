import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard"

import axios from 'axios';

function MoviesPage() {

	const [movies, setMovies] = useState([]);

	useEffect(() => {
		axios.get("http://localhost:3001/api/movies").then(response => {
			console.log(response.data);
			setMovies(response.data);
		}).catch(err => console.error("Ops...", err.message));
	}, []);

	return <>
		<h1>Elenco dei film</h1>
		<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci, alias.</p>

		<div className="cards-container">
			{movies.map((libro, i) => <MovieCard key={i} movie={libro} />)}
		</div>

	</>
}

export default MoviesPage