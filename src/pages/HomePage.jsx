import { Link } from "react-router-dom"

function HomePage() {
	return <>
		<h1>Benvenuto in Movies.js</h1>
		<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci, alias.</p>
		<Link to="/movies">Scopri il nostro catalogo</Link>
	</>
}

export default HomePage