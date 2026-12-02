import React, {useState, useEffect} from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import './styles.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import MoviesGrid from './components/MoviesGrid.jsx'
import WatchList from "./components/WatchList.jsx"
import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom"

function App() {
   const [movies, setMovies]=useState([]);
   const [watchList, setWatchList]=useState([]);
    useEffect(()=> {
               fetch("movies.json")
               .then(response=>response.json()
           .then(data=>setMovies(data)))
   
           
   
       },[])

       const toggleWatchList= (movieId)=>{
        setWatchList(prev=> prev.includes(movieId)? prev.filter(id=> id!==movieId):
         [...prev, movieId])
       }

  return (
    <div className="App">
      {/* <header className="header">
        <h1>Welcome to Moviedux</h1>
      </header> */}
      <div className="container">
        <Header>

        </Header>
        <Router>
          <nav>
            <ul>
              <li>
                <Link to="/"> Home</Link>
              </li>
               <li>
                <Link to="/watchlist"> Watch List</Link>
              </li>
            </ul>
          </nav>
          <Routes>
            <Route path="/" element={<MoviesGrid movies={movies} watchList={watchList} toggleWatchList={toggleWatchList}></MoviesGrid>}></Route>
            <Route path="/watchlist" element={<WatchList watchList={watchList} movies={movies} toggleWatchList={toggleWatchList}></WatchList>}></Route>



            
          </Routes>
        </Router>
       

      </div>
      <Footer></Footer>
    </div>
  )
}

export default App;
