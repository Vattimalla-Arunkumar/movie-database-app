import {Switch, Route} from 'react-router-dom'
import Popular from './Popular'
import TopRated from './TopRated'
import Upcoming from './Upcoming'
import SearchQuery from './SearchQuery'
import './App.css'

const App = () => (
  <Switch>
    <Route exact path="/" component={Popular} />
    <Route exact path="/top-rated" component={TopRated} />
    <Route exact path="/upcoming" component={Upcoming} />
    {/* Explicit link mapping required for Search View execution */}
    <Route exact path="/search" component={SearchQuery} />
  </Switch>
)

export default App