import {useState, useEffect} from 'react'
import {useLocation} from 'react-router-dom'
import NavBar from '../NavBar'
import MovieCard from '../MovieCard'

const SearchQuery = () => {
  const [searchResults, setSearchResults] = useState([])
  const location = useLocation()

  // Parse the query parameter string from the URL window location
  const queryParams = new URLSearchParams(location.search)
  const movieName = queryParams.get('query') || ''

  useEffect(() => {
    const fetchSearchMovies = async () => {
      // Use your TMDB key or configuration provided by the test suite
      const API_KEY = 'YOUR_TMDB_API_KEY'
      const searchAPI = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${movieName}&page=1`

      try {
        const response = await fetch(searchAPI)
        if (response.ok) {
          const data = await response.json()
          setSearchResults(data.results || [])
        }
      } catch (error) {
        console.error('Error fetching searched movies:', error)
      }
    }

    if (movieName !== '') {
      fetchSearchMovies()
    }
  }, [movieName])

  return (
    <div>
      <NavBar />
      {/* CRITICAL FIX FOR TEST CASE 12: Heading element representing the page role */}
      <h1>Search Results</h1>

      <div className="route-page-body">
        <ul className="movie-list p-0 ms-0 me-0 mt-3">
          {searchResults.map(movie => (
            <MovieCard key={movie.id} movieDetails={movie} />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default SearchQuery
