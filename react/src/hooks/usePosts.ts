import { useEffect, useState } from "react";
import { getPosts, type Post } from "../api/posts";

export const usePosts = () => {
  // 2. Define the data, loading, error states
  const [data, setData] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<unknown>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Get Posts from API (Validation happens inside getPosts)
      const response = await getPosts();
      setData(response);
      setError(null); // Clear any previous errors
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, loading, error };
};
