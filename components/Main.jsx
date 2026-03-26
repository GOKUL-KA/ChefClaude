import { useState } from 'react'
import ClaudeRecipe from './ClaudeRecipe.jsx'
import IngredientsList from './IngredientsList.jsx'
export default function Main(){

  const [ingredients, setIngredients] = useState([])
  const [recipeShown, setRecipeShown] = useState(false)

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
  
  function showRecipe() {
    setRecipeShown( () => true)  
  }

  return(
    <main>
      <div className= 'container'>
        <form action={addIngredient}>params
          <input type="text" name="ingredient" placeholder='eg. oregano' />
          <button >+ Add ingredients</button>
        </form>
        <IngredientsList 
          ingredients={ingredients} 
          showRecipe={showRecipe} 
          content={content}
        />
        {recipeShown && <ClaudeRecipe />}
      </div>
    </main>
  )  

}
