import React, { useRef, useState } from "react";
import toast from "react-hot-toast";
import { createPost } from "../api/posts";

export default function UnControlledForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const input = {
      title: String(formData.get("title")),
      body: String(formData.get("body")),
    };

    console.log(input);

    try {
      setIsSubmitting(true);
      await createPost(input);
      toast.success("Post created successfully");
    } catch (error) {
      toast.error("Something went wrong");
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div>
      <h1>Create a post (Uncontrolled Form)</h1>
      <form ref={formRef} onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter Title" name="title" />
        <input type="text" placeholder="Enter Body" name="body" />
        <button type="submit" disabled={isSubmitting}>
          Submit
        </button>
      </form>
    </div>
  );
}
