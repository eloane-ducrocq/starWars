import { useEffect, useState } from "react";
import "./App.css";
import Film from "./pages/Film";
import Personnage from "./pages/Personnage";
import Planete from "./pages/Planete";
import FilmDetails from "./pages/FilmsDetails";
import { Route, Routes,useParams } from "react-router";
import Header from "./components/header";


function App() {
  const [data, setData] = useState<string[]>([]);

  async function asyncFunction() {
    const response = await fetch("https://swapi.info/api/");
    const data = await response.json();
    setData(data);
  }
  useEffect(() => {
    asyncFunction();
  }, []);

  return (
    <>
      <Header /> 

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <h2>Accueil</h2>
                <p>
                  Star Wars Explorer est une application qui vous permet
                  d'explorer le monde de Star Wars.
                </p>
                <div>{data.films}</div>
              </>
            }
          />
         <Route path="/film" element={<Film/>} />
<Route path="/personnage" element={<Personnage name="agathe" />} />
<Route path="/planete" element={<Planete name="jupiter" />} />
<Route path="/filmsDetails/:id" element={<FilmDetails/>} />
          <Route path="*" element={<p>Page introuvable</p>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
