import {useState, useEffect} from 'react'
import NavBar from '../NavBar'
import MovieCard from '../MovieCard'

const Popular = props => {
  const {getPopularMoviesURL} = props
  const [moviesList, setMoviesList] = useState([])

  useEffect(() => {
    const fetchPopularMovies = async () => {
      try {
        const response = await fetch(getPopularMoviesURL)
        if (response.ok) {
          const data = await response.json()
          setMoviesList(data.results || [])
        }
      } catch (error) {
        console.error('Error fetching popular movies:', error)
      }
    }

    fetchPopularMovies()
  }, [getPopularMoviesURL])

  return (
    <div>
      <NavBar />

      <div className="route-page-body">
        <ul className="movie-list p-0 ms-0 me-0 mt-3">
          {moviesList.map(movie => (
            <MovieCard key={movie.id} movieDetails={movie} />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Popular
