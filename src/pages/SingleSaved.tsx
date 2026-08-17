import { useSelector } from "react-redux"
import ProductCard from "../components/ProductCard"
import { useNavigate } from "react-router-dom"
import type { RootState } from "../store/store"
import type { ProductType } from "../@types/ProductType"
import { DeleteIcon, LikeIcon } from "../assets/icons"

const SingleSaved = () => {
  const navigate = useNavigate()
  const saved = useSelector((state: RootState) => state.save)

  return (
    <div className="containers p-5 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <div>
          {saved.length === 0 ? (
            <h1 className="font-bold text-[28px] text-white">No saved products</h1>
          ) : (
            <div>
              <h1 className="font-bold text-[28px] text-white">Saved Products</h1>
              <p className="text-gray-400 mt-2">You have {saved.length} saved product{saved.length !== 1 ? 's' : ''}</p>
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

      {saved.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <p className="text-gray-400 text-lg mb-6">Save products to view them later!</p>
          <button 
            onClick={() => navigate('/')} 
            className="py-2 px-6 bg-violet-500 hover:bg-violet-600 text-white rounded-2xl font-medium transition-all hover:scale-105"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap gap-5 mx-auto justify-between space-y-3">
          {saved.map((item: ProductType) => (
            <ProductCard icon1={<LikeIcon/>} icon2={<DeleteIcon/>} key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}

export default SingleSaved
