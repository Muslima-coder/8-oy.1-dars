import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ProductType } from "../@types/ProductType";

const initialState:ProductType[] = []

export const saveSlice = createSlice({
    name:"saveList",
    initialState,
    reducers:{
        collectSaveList:(state, action: PayloadAction<ProductType>) => {
            const isBor = state.some(item => item.id == action.payload.id)
            if(isBor){
                const deleteIndex = state.findIndex(item => item.id == action.payload.id)
                state.splice(deleteIndex, 1)
            }
            else{
                state.push(action.payload)
            }
        }
    }
})

export const {collectSaveList} = saveSlice.actions