import {createSice} from "@reduxjs/toolkit";

const initialState = {
  theme: "light",
  user: { name: "Naitik Gupta", age: 20 },
  lang: "en",
};

const AppSlice = createSice({