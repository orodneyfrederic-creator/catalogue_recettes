import type { Recipe } from '../data/recipes'
import { RecipeCard } from '../components/RecipeCard'

interface FavoritesPageProps {
  recipes: Recipe[]
  favorites: string[]
  onToggleFavorite: (slug: string) => void
}

export function FavoritesPage({ recipes, favorites, onToggleFavorite }: FavoritesPageProps) {
  const favoriteRecipes = recipes.filter((recipe) => favorites.includes(recipe.slug))

  return (
    <main className="page page--favorites">
      <section className="hero-panel">
        <div>
          <span className="eyebrow">Favoris</span>
          <h1>Tes recettes préférées</h1>
          <p>Retrouve rapidement les recettes que tu as mises de côté.</p>
        </div>
      </section>

      {favoriteRecipes.length === 0 ? (
        <div className="empty-state">
          <p>Tu n’as pas encore ajouté de recette en favoris.</p>
        </div>
      ) : (
        <section className="recipe-grid">
          {favoriteRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.slug}
              recipe={recipe}
              isFavorite={favorites.includes(recipe.slug)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </section>
      )}
    </main>
  )
}
