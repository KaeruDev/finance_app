import { createSlice } from "@reduxjs/toolkit";
import { Roles, type UserInfo } from "../../models";
import { clearLocalStorage, persistLocalStorage } from "../../utilities/LocalStorage.utility";

export const EmptyUserState: UserInfo = {
  id: 0,
  name: "",
  email: "",
  role: Roles.GUEST,
};

export const userKey = "user";

export const userSlice = createSlice({
  name: "user",
  initialState: localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user") as string)
    : EmptyUserState,
  reducers: {
    createUser: (_state, action) => {
      persistLocalStorage <UserInfo>(userKey, action.payload);
      return action.payload;
    },
    updateUser: (state, action) => {
      const result = { ...state, ...action.payload }
      persistLocalStorage<UserInfo>(userKey, result);
      return result;
    },
    resetUser: () => {
      clearLocalStorage(userKey);
      return EmptyUserState;
    },
  },
});

export const { createUser, updateUser, resetUser } = userSlice.actions;

export default userSlice.reducer;