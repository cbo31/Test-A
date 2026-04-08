import { useState } from 'react'
import Time from '/src/components/Time.jsx'
import Bandwidth from './components/Bandwidth';

function App() {
  const [text, setText] = useState("");

  return(
    <div>
      <button onClick={() => setText("")}>Back</button>
      <button onClick={() => setText("time")}>Time</button>
      <button onClick={() => setText("bandwidth")}>Bandwidth</button>

      {text === "time" && <Time />}
      {text === "bandwidth" && <Bandwidth />}
    </div>
  )
}

export default App
