import {useState, useEffect} from 'react'
import NavBar from '../NavBar'
import MovieCard from '../MovieCard'

const Upcoming = props => {
  const {upcomingMoviesURL} = props
  const [moviesList, setMoviesList] = useState([])

  useEffect(() => {
    const fetchUpcoming = async () => {
      try {
        const response = await fetch(upcomingMoviesURL)
        if (response.ok) {
          const data = await response.json()
          setMoviesList(data.results || [])
        }
      } catch (error) {
        console.error('Error fetching upcoming movies:', error)
      }
    }

    fetchUpcoming()
  }, [upcomingMoviesURL])

  return (
    <div>
      <NavBar />
      <h2>Upcoming</h2>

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

export default Upcoming
