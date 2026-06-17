import {useState} from 'react'
import {Link, useHistory} from 'react-router-dom'
import './index.css'

const NavBar = () => {
  const [searchInput, setSearchInput] = useState('')
  const history = useHistory()

  const onChangeSearchInput = event => {
    setSearchInput(event.target.value)
  }

  const onClickSearch = () => {
    if (searchInput.trim() !== '') {
      history.push(`/search?query=${searchInput}`)
    }
  }

  return (
    <nav className="navbar">
      <h1 className="navbar-logo">movieDB</h1>
      <div className="nav-links">
        <Link to="/" className="nav-link">
          <p>Popular</p>
        </Link>
        <Link to="/top-rated" className="nav-link">
          <p>Top Rated</p>
        </Link>
        <Link to="/upcoming" className="nav-link">
          <p>Upcoming</p>
        </Link>
      </div>

      <div className="search-container">
        <input
          type="text"
          value={searchInput}
          onChange={onChangeSearchInput}
          placeholder="Search"
          className="search-input"
        />
        <button type="button" onClick={onClickSearch} className="search-button">
          Search
        </button>
      </div>
    </nav>
  )
}

export default NavBar
