import { useState } from "react";

const Movies = () => {
    const [query, setQuery] = useState("");
    const [movie, setMovie] = useState(null);

    const searchMovie = async () => {
        const response = await fetch(
            `https://www.omdbapi.com/?t=${query}&apikey=c1c894ac`
        );
        const data = await response.json();
        setMovie(data);
    };

    return(
        <div className="p-8">
            <h1 className="text-3xl font-bold text-center mb-6">Пошук фільмів</h1>
            <div className="flex gap-4 justify-center">
                <input 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Назва фільму..."
                className="border p-2 rounded w-64"/>
                <button 
                onClick={searchMovie}
                className="bg-blue-500 text-white px-4 py-2 rounded">
                    Шукати
                </button>
            </div>
            <p 
            className="text-gray-400 text-sm mt-2 text-center">
                Введіть назву англійською
            </p>

            {movie && movie.Response === "True" && (
                <div className="mt-8 text-center">
                    <img src={movie.Poster} className="mx-auto md-4"/>
                    <h2 className="text-2xl font-bold">{movie.Title}</h2>
                    <p className="text-gray-500">{movie.Year}</p>
                    <p className="mt-4 max-w-lg mx-auto">{movie.Plot}</p>
                </div>
            )}
        </div>
    );
}

export default Movies;