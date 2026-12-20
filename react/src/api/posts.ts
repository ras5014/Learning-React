import axios from "axios";
import { z } from "zod";

// Define main schema
export const PostSchema = z.object({
  id: z.number(),
  title: z.string(),
  body: z.string(),
  userId: z.number(),
});

export type Post = z.infer<typeof PostSchema>;

// Define form input schema
export const FormInputSchema = z.object({
  title: z.string().trim().min(1, "title is required"),
  body: z.string().trim().min(1, "Body is required"),
});

export type FormInput = z.infer<typeof FormInputSchema>;

// Define API response schema
export const CreatePostResponseSchema = PostSchema.omit({
  userId: true,
});

export type CreatePostResponse = z.infer<typeof CreatePostResponseSchema>;

export const createPost = async (
  input: FormInput,
): Promise<CreatePostResponse> => {
  // User input validation
  const validatedInput = FormInputSchema.parse(input);
  const response = await axios.post(
    "https://jsonplaceholder.typicode.com/posts",
    validatedInput,
  );
  // Response is validated
  return CreatePostResponseSchema.parse(response.data);
};
