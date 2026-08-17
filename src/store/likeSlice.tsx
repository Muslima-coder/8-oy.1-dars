import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ProductType } from "../@types/ProductType";

const initialState: ProductType[] = []

export const likeSlice = createSlice({
    name: "likeList",
    initialState,
    reducers: {
        collectLikeList: (state, action: PayloadAction<ProductType>) => {
            const existingIndex = state.findIndex((item) => item.id === action.payload.id)
            
            if (existingIndex >= 0) {
                // Remove if already exists
                state.splice(existingIndex, 1)
            } else {
                // Add if doesn't exist
                state.push(action.payload)
            }
        },
        removeLike: (state, action: PayloadAction<number>) => {
            return state.filter((item) => item.id !== action.payload)
        },
        clearLikes: () => {
            return []
        }
    }
})

export const { collectLikeList, removeLike, clearLikes } = likeSlice.actions
export default likeSlice.reducer