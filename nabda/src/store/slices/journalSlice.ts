import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { JournalEntry, BabyMessage } from "../../types";

interface JournalState {
  entries: JournalEntry[];
  babyMessages: BabyMessage[];
}

const initialState: JournalState = {
  entries: [],
  babyMessages: [],
};

const journalSlice = createSlice({
  name: "journal",
  initialState,
  reducers: {
    addEntry: (state, action: PayloadAction<JournalEntry>) => {
      state.entries.unshift(action.payload);
    },
    updateEntry: (state, action: PayloadAction<JournalEntry>) => {
      const index = state.entries.findIndex((e) => e.id === action.payload.id);
      if (index !== -1) {
        state.entries[index] = action.payload;
      }
    },
    deleteEntry: (state, action: PayloadAction<string>) => {
      state.entries = state.entries.filter((e) => e.id !== action.payload);
    },
    addBabyMessage: (state, action: PayloadAction<BabyMessage>) => {
      state.babyMessages.unshift(action.payload);
    },
    updateBabyMessage: (state, action: PayloadAction<BabyMessage>) => {
      const index = state.babyMessages.findIndex((m) => m.id === action.payload.id);
      if (index !== -1) {
        state.babyMessages[index] = action.payload;
      }
    },
    deleteBabyMessage: (state, action: PayloadAction<string>) => {
      state.babyMessages = state.babyMessages.filter((m) => m.id !== action.payload);
    },
  },
});

export const {
  addEntry,
  updateEntry,
  deleteEntry,
  addBabyMessage,
  updateBabyMessage,
  deleteBabyMessage,
} = journalSlice.actions;
export default journalSlice.reducer;
