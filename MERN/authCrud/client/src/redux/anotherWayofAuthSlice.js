import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../components/axiosInstance.js";

// -------------------- Helpers --------------------
const saveAuth = ({ token, user }) => {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
};

const clearAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// -------------------- Async Thunk Factory --------------------
const createAuthThunk = (name, url) =>
  createAsyncThunk(`auth/${name}`, async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(url, formData);
      return res.data; // { token, user }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || `${name} failed`);
    }
  });

// Use the factory for signup & login
export const signupUser = createAuthThunk("signup", "/signup");
export const loginUser = createAuthThunk("login", "/login");

// -------------------- Slice --------------------
const token = localStorage.getItem("token") || null;
const user = localStorage.getItem("user")
  ? JSON.parse(localStorage.getItem("user"))
  : null;

const authSlice = createSlice({
  name: "auth",
  initialState: { user, token, loading: false, error: null },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      clearAuth();
    },
  },
  extraReducers: (builder) => {
    [signupUser, loginUser].forEach((thunk) => {
      builder
        .addCase(thunk.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        .addCase(thunk.fulfilled, (state, action) => {
          state.loading = false;
          state.user = action.payload.user;
          state.token = action.payload.token;
          saveAuth(action.payload);
        })
        .addCase(thunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload;
        });
    });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
