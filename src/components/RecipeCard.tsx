import { Link } from 'react-router-dom'
import type { Recipe } from '../data/recipes'
import heroImg from '../assets/hero.png'

interface RecipeCardProps {
  recipe: Recipe
  isFavorite: boolean
  onToggleFavorite: (slug: string) => void
}

export function RecipeCard({ recipe, isFavorite, onToggleFavorite }: RecipeCardProps) {
  return (
    <article className="recipe-card">
      <Link to={`/recette/${recipe.slug}`} className="recipe-card-link">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="recipe-card-image"
          onError={(e) => {
            const img = e.currentTarget as HTMLImageElement
            if (img.src !== heroImg) img.src = heroImg
          }}
        />
        <div className="recipe-card-body">
          <h3>{recipe.title}</h3>
          <p>{recipe.description}</p>
        </div>
      </Link>
      <div className="recipe-card-footer">
        <div className="recipe-card-meta">
          <span>{recipe.duration}</span>
          <span>{recipe.difficulty}</span>
        </div>
        <button
          type="button"
          className={`favorite-button ${isFavorite ? 'favorite-button--active' : ''}`}
          onClick={() => onToggleFavorite(recipe.slug)}
          aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>
    </article>
  )
}
