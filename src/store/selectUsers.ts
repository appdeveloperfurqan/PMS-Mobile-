import { Member } from "@/screens/mainScreens/addMember";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AddMemberState {
  users: Member[];
}

const initialState: AddMemberState = {
  users: [],
};

const selectUsers = createSlice({
  name: "selectUsers",
  initialState,
  reducers: {
    selectUser: (state, action: PayloadAction<Member>) => {
      if (!state.users.find((u) => u.id === action.payload.id)) {
        state.users.push(action.payload);
      }
    },
    selectUsersBulk: (state, action: PayloadAction<Member[]>) => {
      const newUsers = action.payload.filter(
        (user) => !state.users.find((u) => u._id === user._id)
      );
      state.users.push(...newUsers);
    },
    removeUser: (state, action: PayloadAction<number>) => {
      state.users = state.users.filter((user) => user.id !== action.payload);
    },
    clearUsers: (state) => {
      state.users = [];
    },
  },
});

export const { selectUser, selectUsersBulk, removeUser, clearUsers } =
  selectUsers.actions;
export default selectUsers.reducer;
