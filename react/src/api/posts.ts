import axios from "axios";
import { z } from "zod";

export const PostSchema = z.object({
  id: z.number(),
  title: z.string(),
  body: z.string(),
  userId: z.number(),
});

export type Post = z.infer<typeof PostSchema>;

export const FormInputSchema = z.object({
  title: z.string(),
  body: z.string(),
});

export type FormInput = z.infer<typeof FormInputSchema>;

export const CreatePostResponseSchema = PostSchema.omit({
  userId: true,
});

export type CreatePostResponse = z.infer<typeof CreatePostResponseSchema>;

export const createPost = async (
  input: FormInput,
): Promise<CreatePostResponse> => {
  const response = await axios.post(
    "https://jsonplaceholder.typicode.com/posts",
    input,
  );
  return CreatePostResponseSchema.parse(response.data);
};
