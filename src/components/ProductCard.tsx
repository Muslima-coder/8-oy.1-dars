import type { FC } from "react"
import { useDispatch } from "react-redux"
import type { ProductType } from "../@types/ProductType"
import { collectLikeList } from "../store/likeSlice"
import { collectSaveList } from "../store/saveSlice"

const ProductCard:FC<{item:ProductType, icon1:any, icon2:any}> = ({item, icon1, icon2}) => {
    const dispatch = useDispatch()

  return (
    <div className="w-[350px] p-3 rounded-2xl bg-gray-950 shadow-lg hover:shadow-2xl hover:scale-[1.03] duration-700 shadow-white text-white">
        <img className="mb-[20px] rounded-2xl object-contain mx-auto" src={item.images[0]} alt="Product Img" width={300} height={200} />
        <div className="p-3">
            <h2 className="text-[22px] mb-2 font-bold line-clamp-1 ">{item.title}</h2>
            <p className="mb-2 line-clamp-2">{item.description}</p>
            <p><span className="font-bold ">Price:</span> <span className="text-red-600 font-bold">{item.price}$</span></p>
            <p className="font-semibold text-[20px] mb-3">{item.creationAt.split("T")[0] || item.creationAt.split("T")[1].split(".")[0] }</p>
            <div className="flex items-center justify-between">
                <button onClick={() => dispatch(collectLikeList(item))} className="py-3 px-4 border-[2px] hover:shadow-white hover:shadow-lg duration-500 border-slate-400 rounded-2xl cursor-pointer ">{icon1}</button>
                <button onClick={() => dispatch(collectSaveList(item))} className="py-3 px-4 border-[2px] hover:shadow-white hover:shadow-lg duration-500 border-slate-400 rounded-2xl cursor-pointer ">{icon2}</button>
            </div>
        </div>
    </div>
  )
}

export default ProductCard