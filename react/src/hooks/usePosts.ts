import { useQuery } from "@tanstack/react-query";
import { getPosts, type Post } from "../api/posts";

export const usePosts = () => {
  const { data, isPending, isError } = useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: getPosts,
  });
  return { data, isPending, isError };
};
