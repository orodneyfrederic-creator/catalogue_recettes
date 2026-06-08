import { useMemo, useState } from 'react'
import type { Recipe } from '../data/recipes'
import { RecipeCard } from '../components/RecipeCard'

interface HomePageProps {
  recipes: Recipe[]
  favorites: string[]
  onToggleFavorite: (slug: string) => void
}

export function HomePage({ recipes, favorites, onToggleFavorite }: HomePageProps) {
  const [search, setSearch] = useState('')
  
  const filteredRecipes = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) {
      return recipes
    }

    return recipes.filter((recipe) => {
      const inTitle = recipe.title.toLowerCase().includes(query)
      const inIngredients = recipe.ingredients.some((ingredient) =>
        ingredient.toLowerCase().includes(query),
      )
      return inTitle || inIngredients
    })
  }, [recipes, search])

  return (
    <main className="page page--home">
      <section className="hero-panel">
        <div>
          <span className="eyebrow">Catalogue de recettes</span>
          <h1>Explore les recettes et crée ta liste de favoris</h1>
          <p>Recherche par titre ou ingrédient et consulte les étapes de préparation.</p>
        </div>
        <div className="search-panel">
          <label htmlFor="search">Recherche</label>
          <input
            id="search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Ex : tomate, curry, banane"
          />
        </div>
      </section>

      <section className="recipe-grid">
        {filteredRecipes.length === 0 ? (
          <div className="empty-state">
            <p>Aucune recette ne correspond à ta recherche.</p>
          </div>
        ) : (
          filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.slug}
              recipe={recipe}
              isFavorite={favorites.includes(recipe.slug)}
              onToggleFavorite={onToggleFavorite}
            />
          ))
        )}
      </section>
    </main>
  )
}
