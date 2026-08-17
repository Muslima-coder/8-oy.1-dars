import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ProductType } from "../@types/ProductType";

const initialState: ProductType[] = []

export const saveSlice = createSlice({
    name: "saveList",
    initialState,
    reducers: {
        collectSaveList: (state, action: PayloadAction<ProductType>) => {
            const existingIndex = state.findIndex((item) => item.id === action.payload.id)
            
            if (existingIndex >= 0) {
                // Remove if already exists
                state.splice(existingIndex, 1)
            } else {
                // Add if doesn't exist
                state.push(action.payload)
            }
        },
        removeSave: (state, action: PayloadAction<number>) => {
            return state.filter((item) => item.id !== action.payload)
        },
        clearSaves: () => {
            return []
        }
    }
})

export const { collectSaveList, removeSave, clearSaves } = saveSlice.actions
export default saveSlice.reducer