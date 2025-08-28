import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserInfo {
  id: string;
  name: string;
  email: string;
  
}

interface AuthState {
  token: string | null;
  userInfo: UserInfo | null;
  role: string | null;
}

const initialState: AuthState = {
  token: null,
  userInfo: null,
  role: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (
      state,
      action: PayloadAction<{ token: string; userInfo: UserInfo; role: string }>
    ) => {
      state.token = action.payload.token;
      state.userInfo = action.payload.userInfo;
      state.role = action.payload.role;
    },
    logout: (state) => {
      state.token = null;
      state.userInfo = null;
      state.role = null;
    },
    setUserInfo: (state, action: PayloadAction<UserInfo | null>) => {
      state.userInfo = action.payload;
    },
  },
});

export const { login, logout, setUserInfo } = authSlice.actions;
export default authSlice.reducer;
