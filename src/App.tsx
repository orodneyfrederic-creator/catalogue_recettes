import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { RecipeDetailPage } from './pages/RecipeDetailPage'
import { FavoritesPage } from './pages/FavoritesPage'
import AddRecipePage from './pages/AddRecipePage'
import { recipes as initialRecipes } from './data/recipes'
import './App.css'

function App() {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem('favoriteRecipes')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [recipesState, setRecipesState] = useState(() => {
    try {
      const saved = window.localStorage.getItem('recipesData')
      return saved ? JSON.parse(saved) : initialRecipes
    } catch {
      return initialRecipes
    }
  })

  useEffect(() => {
    window.localStorage.setItem('favoriteRecipes', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    try {
      window.localStorage.setItem('recipesData', JSON.stringify(recipesState))
    } catch {
      // ignore
    }
  }, [recipesState])

  const handleToggleFavorite = (slug: string) => {
    setFavorites((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    )
  }

  const handleAddRecipe = (recipe: any) => {
    setRecipesState((cur: any[]) => [recipe, ...cur])
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="site-header">
          <div className="brand">
            <span className="brand-name">Catalogue</span>
            <span className="brand-subtitle">Recettes de cuisine</span>
          </div>
          <nav className="site-nav" aria-label="Navigation principale">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}>
              Toutes les recettes
            </NavLink>
              <NavLink to="/favoris" className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}>
                Favoris
              </NavLink>
              <NavLink to="/ajouter" className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}>
                Ajouter
              </NavLink>
          </nav>
        </header>

        <Routes>
          <Route
            path="/"
            element={<HomePage recipes={recipesState} favorites={favorites} onToggleFavorite={handleToggleFavorite} />}
          />
          <Route
            path="/recette/:slug"
            element={<RecipeDetailPage recipes={recipesState} favorites={favorites} onToggleFavorite={handleToggleFavorite} />}
          />
          <Route
            path="/favoris"
            element={<FavoritesPage recipes={recipesState} favorites={favorites} onToggleFavorite={handleToggleFavorite} />}
          />
          <Route path="/ajouter" element={<AddRecipePage onAddRecipe={handleAddRecipe} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
