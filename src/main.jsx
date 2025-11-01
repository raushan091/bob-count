import { createRoot } from 'react-dom/client'
import {React} from 'react'

function App(){
  const [count, setCount]= React.useState(0)
  function Add(){
    setCount(count + 1)
  }
  function Subtract(){
    setCount(count - 1)
  }

  return(
    <main className="container">
            <h1>How many times will Bob say "state" in this section?</h1>
            <div className="counter">
                <button className="minus" aria-label="Decrease count">–</button>
                <h2 className="count">{count}</h2>
                <button className="plus" aria-label="Increase count">+</button>
            </div>
    </main>
  )
}


const root= createRoot(document.getElementById("root"))
root.render(
<>
<App/>
</>
  
)