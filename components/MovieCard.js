"use client"
import React from 'react'
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'
import toast from "react-hot-toast";
const MovieCard = ({ movies }) => {

  const handleFavorites = async (movie) => {
    await fetch("/api/favorites", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(movie),
    });
    toast('Movie Added to Favorites 🎉', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  }


  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 gap-3 mt-5'>
      {
        movies.map((movie, i) => (
          <Card key={movie.imdbID + i}>
            <CardContent>
              <img src={movie.Poster} alt={movie.Title} className='rounded-md ' />
              <h2 className='font-bold text-lg mt-2'>{movie.Title}</h2>
              <p className='text-gray-500'>{movie.Year}</p>
              <Button className="bg-green-500 hover:bg-green-600 mt-2" onClick={() => handleFavorites(movie)}>
                + Add to Favorites
              </Button>
            </CardContent>
          </Card>
        ))
      }
    </div>
  )
}

export default MovieCard
