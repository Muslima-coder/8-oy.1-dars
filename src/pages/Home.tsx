import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import axios from "axios"
import type { ProductType } from "../@types/ProductType"
import ProductCard from "../components/ProductCard"
import { useNavigate } from "react-router-dom"
import type { RootState } from "../store/store"
import { LikeIcon, SaveIcon } from "../assets/icons"

const Home = () => {
  const navigate = useNavigate()
  const likes = useSelector((state: RootState) => state.like)
  const saved = useSelector((state: RootState) => state.save)
  const [products, setProducts] = useState<ProductType[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await axios.get("https://api.escuelajs.co/api/v1/products")
        setProducts(res.data)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to fetch products"
        setError(errorMessage)
        console.error("Error fetching products:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <div className="containers ">
    <div className="p-5 justify-between items-center flex">
        <button onClick={() => navigate('/singleLiked')} className=" cursor-pointer  py-2 px-4 hover:scale-[1.1] duration-500 rounded-2xl bg-red-500 shadow-sm shadow-white text-white font-medium">liked ({likes.length})</button>
         <h1 className="font-bold text-white text-center text-[30px]">All Products</h1>
        <button onClick={() => navigate('/singleSaved')} className="cursor-pointer  py-2 px-4 hover:scale-[1.1] duration-500 rounded-2xl bg-violet-500 shadow-sm shadow-white text-white font-medium">saved ({saved.length})</button>
    </div>
    
    {loading && (
      <div className="p-5 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        <p className="text-white mt-4 text-lg">Loading products...</p>
      </div>
    )}
    
    {error && (
      <div className="p-5 text-center">
        <p className="text-red-500 text-lg font-semibold mb-4">Error: {error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="py-2 px-6 bg-blue-500 hover:bg-blue-600 text-white rounded-2xl font-medium transition"
        >
          Retry
        </button>
      </div>
    )}
    
    {!loading && !error && products.length === 0 && (
      <div className="p-5 text-center">
        <p className="text-white text-lg">No products available</p>
      </div>
    )}
    
    {!loading && !error && products.length > 0 && (
      <div className="p-5 flex items-center flex-wrap justify-between space-y-13">
        {products.map(item => <ProductCard icon1={<LikeIcon/>} icon2={<SaveIcon/>} key={item.id} item={item}/>)}
      </div>
    )}
    </div>
  )
}

export default Home