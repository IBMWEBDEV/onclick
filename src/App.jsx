import { useState } from "react"



function App() {
  
 const [okey,setOkey] = useState(10)

 const click = () => {
  
  if (okey > 0) {
    setOkey(okey - 1);
  }
 }

  return (
    
    <div>
      <h1>{okey}</h1>
      <button onClick={click}>Click me</button>
    </div>
    
  )
}

export default App
