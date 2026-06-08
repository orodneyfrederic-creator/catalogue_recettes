import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Recipe } from '../data/recipes'

interface AddRecipePageProps {
  onAddRecipe: (recipe: Recipe) => void
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9àâäéèêëîïôöùûüç]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function AddRecipePage({ onAddRecipe }: AddRecipePageProps) {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [duration, setDuration] = useState('')
  const [difficulty, setDifficulty] = useState<'Facile' | 'Moyen' | 'Difficile'>('Facile')
  const [ingredients, setIngredients] = useState<string[]>([''])
  const [steps, setSteps] = useState<string[]>([''])
  const [imageData, setImageData] = useState<string | null>(null)

  const handleFile = (file?: File) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setImageData(String(reader.result))
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title) return

    let baseSlug = slugify(title)
    const uniqueSuffix = Date.now().toString(36).slice(-4)
    const slug = `${baseSlug}-${uniqueSuffix}`

    const newRecipe: Recipe = {
      slug,
      title,
      description,
      image: imageData || '',
      duration: duration || '—',
      difficulty,
      ingredients: ingredients.filter(Boolean),
      steps: steps.filter(Boolean),
    }

    onAddRecipe(newRecipe)
    navigate(`/recette/${slug}`)
  }

  return (
    <main className="page page--add">
      <h1>Ajouter une recette</h1>
      <form onSubmit={handleSubmit} className="add-recipe-form">
        <label>
          Titre
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>

        <label>
          Description
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>

        <label>
          Durée
          <input value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="ex: 30 min" />
        </label>

        <label>
          Difficulté
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as any)}>
            <option>Facile</option>
            <option>Moyen</option>
            <option>Difficile</option>
          </select>
        </label>

        <fieldset>
          <legend>Ingrédients</legend>
          {ingredients.map((ing, i) => (
            <div key={i} className="field-row">
              <input value={ing} onChange={(e) => setIngredients((s) => s.map((v, idx) => (idx === i ? e.target.value : v)))} />
              <button type="button" onClick={() => setIngredients((s) => s.filter((_, idx) => idx !== i))}>Supprimer</button>
            </div>
          ))}
          <button type="button" onClick={() => setIngredients((s) => [...s, ''])}>Ajouter un ingrédient</button>
        </fieldset>

        <fieldset>
          <legend>Étapes</legend>
          {steps.map((st, i) => (
            <div key={i} className="field-row">
              <input value={st} onChange={(e) => setSteps((s) => s.map((v, idx) => (idx === i ? e.target.value : v)))} />
              <button type="button" onClick={() => setSteps((s) => s.filter((_, idx) => idx !== i))}>Supprimer</button>
            </div>
          ))}
          <button type="button" onClick={() => setSteps((s) => [...s, ''])}>Ajouter une étape</button>
        </fieldset>

        <label>
          Photo (optionnel)
          <input type="file" accept="image/*" onChange={(e) => handleFile(e.target.files?.[0])} />
        </label>

        {imageData && (
          <div className="preview">
            <img src={imageData} alt="Aperçu" style={{ maxWidth: 320 }} />
          </div>
        )}

        <div style={{ marginTop: 12 }}>
          <button type="submit">Ajouter la recette</button>
        </div>
      </form>
    </main>
  )
}

export default AddRecipePage
