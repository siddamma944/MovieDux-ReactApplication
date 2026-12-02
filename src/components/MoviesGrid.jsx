import React, {useState, useEffect} from 'react'
import '../styles.css'
import MovieCard from './MovieCard.jsx'

export default function MoviesGrid({movies, watchList, toggleWatchList}){

    // const [movies, setMovies]=useState([]);
    const [search, setSearch]=useState("");
    const [genre, setGenre]=useState("All Generes");
    const [rating, setRating]=useState("All ratings");


    const handleSearchChange=(e)=>{
        setSearch(e.target.value);
    }
const handleGenreChange=(e)=>{
        setGenre(e.target.value);
    }
    const handleRatingChange=(e)=>{
        setRating(e.target.value);
    }

    const matchesGenre=(movie,genre)=>{
        return genre==="All Generes" || movie.genre.toLowerCase()===genre.toLowerCase();
    }
     const matchesSearch=(movie,search)=>{
        return movie.title.toLowerCase().includes(search.toLowerCase());

     }
      const MatchesRating=(movie, rating)=>{
        
            switch(rating){
                case "All":
                    return true;
                    case "Good":
                        return movie.rating>=8;
                        case "Ok":
                            return movie.rating>=6 && movie.rating<8;
                            case "Bad":
                                return movie.rating<6;
                    default:
                        return false;
            }
        }
        const filteredMovies= movies.filter((movie)=>
        matchesGenre(movie,genre) && matchesSearch(movie, search) && MatchesRating(movie,rating));
       




    // useEffect(()=> {
    //         fetch("movies.json")
    //         .then(response=>response.json()
    //     .then(data=>setMovies(data)))

        

    // },[])


    
    return ( 
    <div>
        <input type="text" className="search-input" placeholder="search movies here" value={search} 
        onChange={handleSearchChange}/>
        <div className="filter-bar">
            <div className="filter-slot">
                <label>Genre</label>
                <select className="filter-dropdown" value={genre} onChange={handleGenreChange}>
                    
                    <option>All Generes</option>
                    <option>drama</option>
                    <option>Action</option>
                    <option>Fantacy</option>
                    <option>Horror</option>
                </select>
            </div>
            <div className="filter-slot">
                <label>Rating</label>
                 <select className="filter-dropdown" value={rating} onChange={handleRatingChange}>
                    <option>All </option>
                    <option>Good</option>
                    <option>Ok</option>
                    <option>Bad</option>
                </select>
            </div>
        </div>
        <div className="movies-grid">{
       filteredMovies.map(movie => (
        <MovieCard movie={movie} key={movie.id} toggleWatchList={toggleWatchList} isWatchListed={watchList.includes(movie.id)} />
       ))
    }
        
    </div>
    </div>);
}