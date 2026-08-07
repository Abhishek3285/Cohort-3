import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: {
    query: "",
    activeTab: "photos",
    results: [],
    loading: false,
    error: null,
  },
  reducers: {
    setQuery(state, actions) {
      state.query = actions.payload;
    },
    setActiveTabs(state, actions) {
      state.activeTab = actions.payload;
    },
    setResults(state, actions) {
      state.results = actions.payload;
      state.loading = false;
    },

    setLoading(state, actions) {
      state.loading = true;
      state.error = null;
    },
    setErrors(state, actions) {
      state.error = actions.payload;
      state.loading = false;
    },
    clearResults(state) {
      state.results = [];
    },
  },
});

export const {
  setQuery,
  setActiveTabs,
  setLoading,
  setResults,
  setErrors,
  clearResults,
} = searchSlice.actions;

export default searchSlice.reducer;
