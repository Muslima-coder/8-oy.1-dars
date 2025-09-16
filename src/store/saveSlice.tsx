import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ProductType } from "../@types/ProductType";

const initialState = {
    saveList:[]
}

export const saveSlice = createSlice({
    name:"saveList",
    initialState,
    reducers:{
        collectSaveList:(state, action: PayloadAction<ProductType>) => {
            const isBor = state.saveList.some(item => item.id == action.payload.id)
            if(isBor){
                const deleteIndex = state.saveList.findIndex(item => item.id == action.payload.id)
                state.saveList.splice(deleteIndex, 1)
            }
            else{
                state.saveList.push(action.payload)
            }
        }
    }
})

export const {collectSaveList} = saveSlice.actions