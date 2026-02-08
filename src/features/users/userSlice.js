import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async () => {
    const res = await fetch(API_URL);
    return res.json();
  }
);

export const addUser = createAsyncThunk(
  'users/addUser',
  async (user) => {
    const res = await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify(user),
      headers: { 'Content-Type': 'application/json' },
    });
    return res.json();
  }
);

export const updateUser = createAsyncThunk(
  'users/updateUser',
  async (user) => {
    const res = await fetch(`${API_URL}/${user.id}`, {
      method: 'PUT',
      body: JSON.stringify(user),
      headers: { 'Content-Type': 'application/json' },
    });
    return res.json();
  }
);

export const deleteUser = createAsyncThunk(
  'users/deleteUser',
  async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    return id;
  }
);

const userSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    selectedUser: null,
  },
  reducers: {
    setSelectedUser(state, action) {
      state.selectedUser = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.list = action.payload.map(u => ({
          id: u.id,
          firstName: u.name.split(' ')[0],
          lastName: u.name.split(' ')[1] || '',
          phone: u.phone,
          email: u.email,
          address: u.address?.street || '',
        }));
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.list.push({ ...action.payload, id: Date.now() });
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const index = state.list.findIndex(u => u.id === action.payload.id);
        state.list[index] = action.payload;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.list = state.list.filter(u => u.id !== action.payload);
      });
  },
});

export const { setSelectedUser } = userSlice.actions;
export default userSlice.reducer;
