import { useSelector } from "react-redux"
import ProductCard from "../components/ProductCard"
import { useNavigate } from "react-router-dom"
import type { RootState } from "../store/store"
import { DeleteIcon, SaveIcon } from "../assets/icons"

const SingleLiked = () => {
  const navigate = useNavigate()
  const likes = useSelector((state: RootState) => state.like.likeList)

  return (
    <div className=" containers p-5">
      <div className="flex items-center justify-between mb-5">
        {likes.length === 0 ? (<h1 className="font-bold text-[25px] text-white">No liked products</h1>) 
        : (<h1 className="font-bold text-[25px] text-white">Liked Products</h1>)}
        <button onClick={() => navigate('/')} className="p-2 w-[100px] rounded-2xl bg-gray-500 text-white cursor-pointer">Main</button>
      </div>
        <div className="flex flex-wrap gap-5 mx-auto justify-between space-y-3">
         { likes.map(item => (
            <ProductCard icon1={<DeleteIcon/>} icon2={<SaveIcon/>} key={item.id} item={item} />
          ))}
        </div>
    </div>
  )
}

export default SingleLiked
