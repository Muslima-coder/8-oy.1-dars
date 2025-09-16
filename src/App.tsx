import { Route, Routes } from "react-router-dom"
import { Home, SingleLiked, SingleSaved } from "./pages"

const App = () => {
  return (
      <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/singleLiked" element={<SingleLiked/>} />
      <Route path="/singleSaved" element={<SingleSaved/>} />
    </Routes>
  )
}

export default App