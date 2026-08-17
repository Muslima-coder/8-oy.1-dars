import type { FC, ReactNode } from "react"
import { useDispatch } from "react-redux"
import type { ProductType } from "../@types/ProductType"
import { collectLikeList } from "../store/likeSlice"
import { collectSaveList } from "../store/saveSlice"

interface ProductCardProps {
  item: ProductType
  icon1: ReactNode
  icon2: ReactNode
}

const ProductCard: FC<ProductCardProps> = ({ item, icon1, icon2 }) => {
  const dispatch = useDispatch()

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    } catch {
      return "Unknown date"
    }
  }

  return (
    <div className="w-[350px] p-3 rounded-2xl bg-gray-950 shadow-lg hover:shadow-2xl hover:scale-[1.03] duration-700 shadow-white text-white transition-all">
      <img 
        className="mb-[20px] rounded-2xl object-contain mx-auto w-full h-[200px]" 
        src={item.images[0]} 
        alt={item.title}
        loading="lazy"
      />
      <div className="p-3">
        <h2 className="text-[22px] mb-2 font-bold line-clamp-1">{item.title}</h2>
        <p className="mb-2 line-clamp-2 text-gray-300">{item.description}</p>
        <p className="mb-2">
          <span className="font-bold">Category:</span> <span className="text-blue-400">{item.category.name}</span>
        </p>
        <p className="mb-3">
          <span className="font-bold">Price:</span> <span className="text-red-500 font-bold">${item.price.toFixed(2)}</span>
        </p>
        <p className="font-semibold text-[14px] mb-3 text-gray-400">{formatDate(item.creationAt)}</p>
        <div className="flex items-center justify-between gap-2">
          <button 
            onClick={() => dispatch(collectLikeList(item))} 
            className="flex-1 py-3 px-4 border-[2px] hover:shadow-white hover:shadow-lg duration-500 border-red-400 hover:border-red-500 rounded-2xl cursor-pointer transition-all hover:bg-red-400/10"
            title="Add to likes"
          >
            {icon1}
          </button>
          <button 
            onClick={() => dispatch(collectSaveList(item))} 
            className="flex-1 py-3 px-4 border-[2px] hover:shadow-white hover:shadow-lg duration-500 border-blue-400 hover:border-blue-500 rounded-2xl cursor-pointer transition-all hover:bg-blue-400/10"
            title="Save product"
          >
            {icon2}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard