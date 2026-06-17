import {useState, useEffect} from 'react'
import NavBar from '../NavBar'
import MovieCard from '../MovieCard'

const TopRated = props => {
  const {topRatedMoviesURL} = props
  const [moviesList, setMoviesList] = useState([])

  useEffect(() => {
    const fetchTopRated = async () => {
      try {
        const response = await fetch(topRatedMoviesURL)
        if (response.ok) {
          const data = await response.json()
          setMoviesList(data.results || [])
        }
      } catch (error) {
        console.error('Error fetching top rated movies:', error)
      }
    }

    fetchTopRated()
  }, [topRatedMoviesURL])

  return (
    <div>
      <NavBar />
      <h2>Top Rated</h2>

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

export default TopRated
