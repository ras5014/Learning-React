import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost, type FormInput } from "../service/posts";
import toast from "react-hot-toast";

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: FormInput) => createPost(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast.success("Post created successfully");
    },
    onError: (error) => {
      console.error(error);
      toast.error("Failed to create post");
    },
  });
};
