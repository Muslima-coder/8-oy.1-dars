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
  const likes = useSelector((state: RootState) => state.like.likeList)
  const saved = useSelector((state: RootState) => state.save.saveList)
  // const likes = useSelector((state:{likeList:ProductType[]}) => state.likeList)
  // const saved = useSelector((state:{saveList:ProductType[]}) => state.saveList)
  const [products, setProducts] = useState<ProductType[]>([])

  useEffect(() => {
    axios.get("https://api.escuelajs.co/api/v1/products").then(res => {
      setProducts(res.data)
    })
  }, [])

  return (
    <div className="containers ">
    <div className="p-5 justify-between items-center flex">
        <button onClick={() => navigate('/singleLiked')} className=" cursor-pointer  py-2 px-4 hover:scale-[1.1] duration-500 rounded-2xl bg-red-500 shadow-sm shadow-white text-white font-medium">liked ({likes.length})</button>
         <h1 className="font-bold text-white text-center text-[30px]">All Products</h1>
        <button onClick={() => navigate('/singleSaved')} className="cursor-pointer  py-2 px-4 hover:scale-[1.1] duration-500 rounded-2xl bg-violet-500 shadow-sm shadow-white text-white font-medium">saved ({saved.length})</button>
    </div>
    <div className="p-5 flex items-center flex-wrap justify-between space-y-13">
      {products.map(item => <ProductCard icon1={<LikeIcon/>} icon2={<SaveIcon/>} key={item.id} item={item}/>)}
    </div>
    </div>
  )
}

export default Home