import { useState } from "react";

export default function Film() {
  const [search, setSearch] = useState("");

  const movies = [
    { id: 1, title: "interstellar", episode: 1 },
    { id: 2, title: "nama", episode: 1 },
    { id: 3, title: "paradise kiss", episode: 1 },
    { id: 4, title: "interstellar", episode: 2 },
  ];

  function handleSearchChange(event: React.ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Rechercher un film..."
        value={search}
        onChange={handleSearchChange}
      />

      <ul>
        {filteredMovies.map((movie) => (
          <li key={movie.id}>
            {movie.title} (Episode {movie.episode})
          </li>
        ))}
      </ul>
    </div>
  );
}