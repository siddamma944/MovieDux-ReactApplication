import React from 'react'
import '../styles.css' 
import MovieCard from './MovieCard.jsx'

export default function WatchList({movies, watchList, toggleWatchList}){
    return (
        <div>
            <h1 className="title"> Your Watch List</h1>
            <div className="watchlist">{
                watchList.map(id => {
                    const movie=movies.find(movie => movie.id === id);
                    if (!movie) return null;
                    return <MovieCard movie={movie} key={movie.id} toggleWatchList={toggleWatchList} isWatchListed={watchList.includes(movie.id)} />;
                })
            }</div>
        </div>
    );
}