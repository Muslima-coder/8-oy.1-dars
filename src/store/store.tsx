// import { configureStore } from "@reduxjs/toolkit";
// import { likeSlice } from "./likeSlice";


// export const store = configureStore({
//     reducer:likeSlice.reducer,
// })

import { configureStore } from "@reduxjs/toolkit";
import { likeSlice } from "./likeSlice";
import { saveSlice } from "./saveSlice";

export const store = configureStore({
  reducer: {
    like: likeSlice.reducer,
    save: saveSlice.reducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
