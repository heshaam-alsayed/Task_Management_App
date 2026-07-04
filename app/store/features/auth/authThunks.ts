import { getUserAction } from "@/server-actions/auth/getUser";
import { login } from "@/server-actions/auth/login";
import { logoutAction } from "@/server-actions/auth/logout";
import signup, { SignupFormData } from "@/server-actions/auth/signup";
import { LoginFormData } from "@/hooks/useLoginForm";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getCurrentUser = createAsyncThunk(
  "auth/getCurrentUser",
  async (_, { rejectWithValue }) => {
    const result = await getUserAction();
    if (!result.success) {
      return rejectWithValue(result.error || "Failed to get user");
    }
    return result.data;
  },
);

export const signupUser = createAsyncThunk(
  "auth/signupUser",
  async (data: SignupFormData, { rejectWithValue }) => {
    const result = await signup(data);
    if (!result.success) {
      return rejectWithValue(result.error || "Error in network or server try again later");
    }
    return result.data;
  },
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (data: LoginFormData, { rejectWithValue }) => {
    const result = await login(data);
    if (!result.success) {
      return rejectWithValue(result.error || "Error in network or server try again later");
    }
    return result.data;
  },
);

export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, { rejectWithValue }) => {
    const result = await logoutAction();
    if (!result.success) {
      return rejectWithValue(result.error || "Logout failed");
    }
    return result.data;
  },
);
