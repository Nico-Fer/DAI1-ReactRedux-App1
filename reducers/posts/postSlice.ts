import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface Post {
  userId?: number;
  id: number;
  title: string;
  body: string;
}

type Status = 'idle' | 'sending-post' | 'loading-posts' | 'succeeded' | 'failed-sending-posts' | 'failed-loading-posts';

interface PostsState {
  items: Post[];
  status: Status;
  error: string | null;
}

const initialState: PostsState = {
  items: [],
  status: 'idle',
  error: null,
};

export const fetchPosts = createAsyncThunk<Post[]>(
  'posts/fetchPosts',
  async () => {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/posts?_limit=10'
    );
    if (!response.ok) {
      throw new Error('Error al obtener posts');
    }
    const data = await response.json();
    return data as Post[];
  }
);

export const addPost = createAsyncThunk<Post, Partial<Post>>(
  'posts/addPost',
  async (newPost) => {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/posts',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost),
      }
    );
    if (!response.ok) {
      throw new Error('Error al crear el post');
    }
    const data = await response.json();
    return data as Post;
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {

  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading-posts';
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed-loading-posts';
        state.error = action.error.message ?? null;
      })      
      .addCase(addPost.pending, (state) => {
        state.status = 'sending-post';
        state.error = null;
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.status = 'succeeded';
       
        state.items.unshift(action.payload);
      })
      .addCase(addPost.rejected, (state, action) => {
        state.status = 'failed-sending-posts';
        state.error = action.error.message ?? null;
      });
  },
});

export default postsSlice.reducer;
