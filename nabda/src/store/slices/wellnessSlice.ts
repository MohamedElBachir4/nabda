import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface WellnessState {
  favoriteNameIds: string[];
}

const initialState: WellnessState = {
  favoriteNameIds: [],
};

const wellnessSlice = createSlice({
  name: "wellness",
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      const index = state.favoriteNameIds.indexOf(id);
      if (index === -1) {
        state.favoriteNameIds.push(id);
      } else {
        state.favoriteNameIds.splice(index, 1);
      }
    },
  },
});

export const { toggleFavorite } = wellnessSlice.actions;
export default wellnessSlice.reducer;
