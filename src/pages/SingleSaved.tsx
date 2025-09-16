import { useSelector } from "react-redux"
import ProductCard from "../components/ProductCard"
import { useNavigate } from "react-router-dom"
import type { RootState } from "../store/store"
import { DeleteIcon, LikeIcon } from "../assets/icons"

const SingleSaved = () => {
  const navigate = useNavigate()
  const saved = useSelector((state: RootState) => state.save.saveList)

  return (
    <div className=" containers p-5">
      <div className="flex items-center justify-between mb-5">
        {saved.length === 0 ? (<h1 className="font-bold text-[25px] text-white">No saved products</h1>) 
        : (<h1 className="font-bold text-[25px] text-white">Saved Products</h1>)}
        <button onClick={() => navigate('/')} className="p-2 w-[100px] rounded-2xl bg-gray-500 text-white cursor-pointer">Main</button>
      </div>
        <div className="flex flex-wrap gap-5 mx-auto justify-between space-y-3">
         {saved.map(item => (
            <ProductCard icon1={<LikeIcon/>} icon2={<DeleteIcon/>} key={item.id} item={item} />
          ))}
        </div>
    </div>
  )
}

export default SingleSaved
