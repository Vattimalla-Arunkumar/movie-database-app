import './index.css'

const MovieCard = props => {
  const {movieDetails} = props
  const {
    title,
    poster_path: posterPath,
    vote_average: voteAverage,
  } = movieDetails

  const baseImageUrl = 'https://image.tmdb.org/t/p/w500'

  return (
    <div className="movie-card">
      <img
        src={`${baseImageUrl}${posterPath}`}
        alt={title}
        className="movie-image"
      />
      <h3 className="movie-title">{title}</h3>
      <p className="movie-rating">{voteAverage}</p>
      <button type="button" className="view-details-btn">
        View Details
      </button>
    </div>
  )
}

export default MovieCard
