import { useState } from 'react'
import ClaudeRecipe from './ClaudeRecipe.jsx'
import IngredientsList from './IngredientsList.jsx'
import getRecipeFromClaude from '../AI.js'  
import showdown from 'showdown'

export default function Main(){

  const [ingredients, setIngredients] = useState(['chicken', 'rice', 'peas'])
  const [loading, setLoading] = useState(false)
  const [recipe, setRecipe] = useState('')

  var content = ingredients.map( ingredient => 
    <li key = {ingredient}>
      {ingredient}</li>
  )

  function addIngredient(formData) {
    
    console.log(`'+ Add ingredient' button clicked`) 
    const newIngredient = formData.get("ingredient")

    if(newIngredient){
      setIngredients(prevIngredients => [...prevIngredients, newIngredient])
      console.log(`New ingredient: ${newIngredient}`)

    }
    console.log(ingredients)
  }

  async function getRecipe() {


    setRecipe('')
    setLoading(true)
    try {
      const response = await getRecipeFromClaude(ingredients)
      console.log(response)
      setRecipe(response)
    }
    catch (err){
      console.error(err)
    }
  }

  return(
    <main>
      <div className= 'container'>
        <form action={addIngredient}>
          <input type="text" name="ingredient" placeholder='eg. oregano' />
          <button >+ Add ingredients</button>
        </form>
        <IngredientsList 
          ingredients={ingredients} 
          getRecipe={getRecipe} 
          content={content}
        />
        {loading && <ClaudeRecipe recipe = {recipe}  />}
      </div>
    </main>
  )  

}
