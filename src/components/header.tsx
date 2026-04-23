import { useTheme } from "../contexts/ThemeContext"

export default function Header() {

const {theme, toggleTheme} = useTheme()
return(
<header>
        <h1>Star Wars Explorer</h1>
        <nav>
          <ul>
            <li>
              <a href="/">Accueil</a>
            </li>
            <li>
              <a href="/film">Films</a>
            </li>
            <li>
              <a href="/personnage">Personnages</a>
            </li>
            <li>
              <a href="/planete">Planètes</a>
            </li>
          </ul>
          <button onClick={toggleTheme} type="button">{theme === "light" ? "sombre" : "clair"}</button>
        </nav>
      </header>
)
}