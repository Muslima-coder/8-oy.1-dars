import { useSelector } from "react-redux"
import ProductCard from "../components/ProductCard"
import { useNavigate } from "react-router-dom"
import type { RootState } from "../store/store"
import type { ProductType } from "../@types/ProductType"
import { DeleteIcon, SaveIcon } from "../assets/icons"

const SingleLiked = () => {
  const navigate = useNavigate()
  const likes = useSelector((state: RootState) => state.like)

  return (
    <div className="containers p-5 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <div>
          {likes.length === 0 ? (
            <h1 className="font-bold text-[28px] text-white">No liked products</h1>
          ) : (
            <div>
              <h1 className="font-bold text-[28px] text-white">Liked Products</h1>
              <p className="text-gray-400 mt-2">You have {likes.length} liked product{likes.length !== 1 ? 's' : ''}</p>
            </div>
          )}
        </div>
        <button 
          onClick={() => navigate('/')} 
          className="p-2 w-[100px] rounded-2xl bg-gray-500 hover:bg-gray-600 text-white cursor-pointer transition-all hover:scale-105"
        >
          Main
        </button>
      </div>

      {likes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <p className="text-gray-400 text-lg mb-6">Start liking products to see them here!</p>
          <button 
            onClick={() => navigate('/')} 
            className="py-2 px-6 bg-red-500 hover:bg-red-600 text-white rounded-2xl font-medium transition-all hover:scale-105"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap gap-5 mx-auto justify-between space-y-3">
          {likes.map((item: ProductType) => (
            <ProductCard icon1={<DeleteIcon/>} icon2={<SaveIcon/>} key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}

export default SingleLiked
