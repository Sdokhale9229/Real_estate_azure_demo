import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedPropertyId: null,
  selectedProperty: null,
  cardData: null,
  loading: false,
  selectedPropertyName: null,
  currentWing: null,
  selectedWingId: null,
  selectedBookingFlat: null,
};

export const propertySlice = createSlice({
  name: "property",
  initialState,
  reducers: {
    fetchPropertyStart: (state, action) => {
      state.loading = true;
    },
    fetchPropertySuccess: (state, action) => {
      console.log("Action Payload : ", action.payload);
      state.loading = false;
      state.selectedProperty = [...action.payload.gridData];
      state.cardData = [...action.payload.cardsData];
      if (action.payload.gridData.length > 0) {
        state.currentWing = action.payload.gridData[0];
      }
    },
    fetchPropertyError: (state, action) => {
      state.loading = false;
    },
    resetProperty: (state, action) => {
      state.selectedProperty = null;
      state.selectedPropertyId = null;
      state.cardData = null;
      state.currentWing = null;
      state.selectedPropertyName = null;
    },
    setSelectedPropertyId: (state, action) => {
      state.selectedPropertyId = action.payload;
    },
    setSelectedPropertyName: (state, action) => {
      state.selectedPropertyName = action.payload;
    },
    setCurrentWing: (state, action) => {
      state.currentWing = action.payload;
    },
    setSelectedWingId: (state, action) => {
      state.selectedWingId = action.payload;
    },
    setSelectedBookingFlat: (state, action) => {
      state.selectedBookingFlat = action.payload;
    },
    resetSelectedBookingFlat: (state, action) => {
      state.selectedBookingFlat = null;
    },
  },
});

export const propertyReducer = propertySlice.reducer;
export const propertyActions = propertySlice.actions;

export const getPropertyLoadingState = (state) => state.currentProperty.loading;
export const getCurrentProperty = (state) =>
  state.currentProperty.selectedProperty;
export const getCardData = (state) => state.currentProperty.cardData;
export const getSelectedPropertyId = (state) =>
  state.currentProperty.selectedPropertyId;
export const getSelectedPropertyName = (state) =>
  state.currentProperty.selectedPropertyName;
export const getCurrentWing = (state) => state.currentProperty.currentWing;
export const getSelectedWingId = (state) =>
  state.currentProperty.selectedWingId;
export const getSelectedBookingFlat = (state) =>
  state.currentProperty.selectedBookingFlat;
