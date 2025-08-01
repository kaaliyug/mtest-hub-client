import HomePage from "./pages/HomePage.jsx"
import {Routes, Route} from "react-router"
import "./style.css"

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </>
  )
}

export default App
