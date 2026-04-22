import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import NavBar from './components/NavBar'
import Card from './components/Card'
import { AppProvider } from './context/AppContext'

function App() {
  const [count, setCount] = useState(0)

  return (
    <AppProvider>
      <NavBar />

      <h2>You clicked here {count} times</h2>
      <button onClick={() => setCount(count + 1)}>Click me</button>
      <br /><br />
      
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-4">
            <Card 
              image={heroImg}
              title="Card Title 1"
              description="This is a description for card 1."
              link="#"
            />
          </div>
          <div className="col-md-4">
            <Card 
              image={viteLogo}
              title="Card Title 2"
              description="This is a description for card 2."
              link="#"
            />
          </div>
          <div className="col-md-4">
            <Card 
              image={reactLogo}
              title="Card Title 3"
              description="This is a description for card 3."
              link="#"
            />
          </div>
        </div>
      </div>
    </AppProvider>
  )
}

export default App
