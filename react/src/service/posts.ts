import axios from "axios";
import { z } from "zod";

export const PostSchema = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(),
  body: z.string(),
});

export type Post = z.infer<typeof PostSchema>;

export const FormInputSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  body: z.string().trim().min(1, "Title is required"),
});

export type FormInput = z.infer<typeof FormInputSchema>;

export const CreatePostResponseSchema = PostSchema.omit({
  userId: true,
});

export type CreatePostResponse = z.infer<typeof CreatePostResponseSchema>;

export const createPost = async (
  input: FormInput,
): Promise<CreatePostResponse> => {
  // validate the user input
  const validatedInput = FormInputSchema.parse(input);
  const response = await axios.post(
    "https://jsonplaceholder.typicode.com/posts",
    validatedInput,
  );

  // validate the response
  return CreatePostResponseSchema.parse(response.data);
};
