export default function IndredientsList(props) {
  
  const ingredients = props.ingredients

  return (
        <section>
          <div className='ingredients-list'>
            {ingredients.length === 0 ? <h1>Your ingredients goes here:</h1> : <h1>Your ingredients at hand:</h1>}
            <ul>
              { props.content } 
            </ul>
            {ingredients.length < 3 && <p className='warning'>Add atleast 3 ingredients.</p> }
          </div> 
          <div className= 'action-box'>
            <div className='gen-recipe'>
              <h2>Ready for recipe?</h2>
              <p>Generate a recipe for your ingredients</p>
            </div>
            <button type="button" disabled = {ingredients.length < 3} onClick = {props.showRecipe}>Get recipe</button>
          </div>
        </section>
  ) 
}
