import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { Recipe } from '../data/recipes'
import heroImg from '../assets/hero.png'

interface RecipeDetailPageProps {
  recipes: Recipe[]
  favorites: string[]
  onToggleFavorite: (slug: string) => void
}

export function RecipeDetailPage({ recipes, favorites, onToggleFavorite }: RecipeDetailPageProps) {
  const { slug } = useParams()
  const navigate = useNavigate()

  const recipe = useMemo(
    () => recipes.find((item) => item.slug === slug),
    [recipes, slug],
  )

  if (!recipe) {
    return (
      <main className="page page--detail">
        <div className="detail-not-found">
          <h2>Recette introuvable</h2>
          <p>Cette recette n’existe pas dans le catalogue.</p>
          <button type="button" onClick={() => navigate('/')}>Retour à l’accueil</button>
        </div>
      </main>
    )
  }

  const isFavorite = favorites.includes(recipe.slug)

  return (
    <main className="page page--detail">
      <section className="detail-header">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="detail-image"
          onError={(e) => {
            const img = e.currentTarget as HTMLImageElement
            if (img.src !== heroImg) img.src = heroImg
          }}
        />
        <div className="detail-summary">
          <span className="eyebrow">Recette détaillée</span>
          <h1>{recipe.title}</h1>
          <p>{recipe.description}</p>
          <div className="detail-meta">
            <span>{recipe.duration}</span>
            <span>{recipe.difficulty}</span>
          </div>
          <button
            type="button"
            className={`favorite-button ${isFavorite ? 'favorite-button--active' : ''}`}
            onClick={() => onToggleFavorite(recipe.slug)}
          >
            {isFavorite ? 'Retirer des favoris ♥' : 'Ajouter aux favoris ♡'}
          </button>
        </div>
      </section>

      <section className="detail-content">
        <div>
          <h2>Ingrédients</h2>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Étapes de préparation</h2>
          <ol>
            {recipe.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  )
}
