import { Link } from "react-router-dom"

function MovieCard({ movie }) {

	//Stesse proprietà con cui mi verrebbe restituito dalla webapi
	const { id, title, director, abstract, image } = movie;
	const apiAssetsUrl = "http://localhost:3001/static/movies";

	return <div className="card">
		<img src={`${apiAssetsUrl}/${image}`} alt={title} />
		<h2>{title}</h2>
		<h3>{director}</h3>
		<p>{abstract}</p>
		<Link to={`/movies/${id}`}>Vai ai dettagli</Link>
	</div>
}

export default MovieCard;