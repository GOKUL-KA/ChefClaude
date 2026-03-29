import ReactMarkdown from 'react-markdown'
import loading from "../images/Loading.gif"


export default function ClaudeRecipe(props) {

  const Recipe = () => (
    <>
      <h1>Chef Claude Recommends:</h1>
      <article className="suggested-recipe-container" aria-live="polite">
        <ReactMarkdown>{props.recipe}</ReactMarkdown> 
      </article>
    </>
  )

  const Loading = () => (
    <div className='loading'>
      <div>
      <h3>Your recipe is being prepared....</h3>
      <p>Please Wait.</p>
      </div>
      <img src={ loading } alt="Loading" />
    </div>
  )


  return (
    <section id='recipe-sec'>
      { !props.recipe ? <Loading /> : <Recipe /> } 
    </section>
  )
}
