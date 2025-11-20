"use client";
import { Card, CardContent } from "@/components/ui/card";
import React from "react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

const Favorites = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchFavorites = async () => {
      const res = await fetch("/api/favorites");
      const data = await res.json();
      setMovies(data);
    };
    fetchFavorites();
  }, []);

  const handleDelete = async (id) => {
    await fetch(`/api/favorites/${id}`, {
      method: "DELETE",
    });
    setMovies(movies.filter((m) => m._id !== id));
    toast.success("Movie Removed from Favorites ")
  };

  return (
    <main className="bg-gray-800 min-h-screen p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-yellow-400 font-bold text-3xl mb-4">
          🎬 Your Movie Picks
        </h1>
        <p className="text-white text-lg">
          All the films you've saved in one place. Ready to rewatch or
          recommend!
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
          {movies.map((movie) => (
            <Card key={movie._id}>
              <CardContent>
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="rounded-md "
                />
                <h2 className="font-bold text-lg mt-2">{movie.Title}</h2>
                <p className="text-gray-500 mb-2">{movie.Year}</p>
                <Button
                  variant="destructive"
                  onClick={() => handleDelete(movie._id)}
                >
                  Delete
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Favorites;
