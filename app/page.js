"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import MovieCard from "@/components/MovieCard";

export default function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/movies?q=${query}`);
      const data = await res.json();
      console.log("Movies:", data);

      setMovies(data.Search || []);
      setLoading(false);
    } catch (error) {
      alert("Something went wrong!");
    }
  };

  return (
    <main className="min-h-screen bg-gray-800">
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6 text-yellow-400">
          🎥 Explore the World of Cinema
        </h1>
        <div className=" flex gap-3">
          <Input
            type="text"
            value={query}
            placeholder="Search Movies..."
            onChange={(e) => setQuery(e.target.value)}
            className="text-white"
          />
          <Button onClick={handleSearch}>Search</Button>
        </div>
        {loading && (
          <p className="text-white font-medium mt-2">Loading movies...</p>
        )}
        <MovieCard movies={movies} />
      </div>
    </main>
  );
}
