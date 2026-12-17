// src/api/posts.ts
/* 
  1. Only handle api calls related to posts here
  2. You can make axios instance instead of using axios directly
*/
import axios from "axios";
import { z } from "zod";

// 1. Define the response structure
const PostSchema = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(),
  body: z.string(),
});

export type Post = z.infer<typeof PostSchema>;

export const getPosts = async (): Promise<Post[]> => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/posts",
  );

  // Validates the entire response structure at runtime
  return PostSchema.array().parse(response.data);
};
