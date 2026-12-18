import React, { useState } from "react";
import { createPost, type FormInput } from "../api/posts.ts";
import { toast } from "react-hot-toast";

export default function ControlledForm() {
  const [formData, setFormData] = useState<FormInput>({
    title: "",
    body: "",
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);

    // Call API here
    try {
      setIsSubmitting(true);
      await createPost(formData);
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
      <h1>Create a Post (Controlled Form)</h1>
      <form onSubmit={handleSubmit}>
        <label>Title:</label>
        <input
          type="text"
          placeholder="Enter Title"
          onChange={(e) =>
            setFormData((prevData) => {
              return {
                ...prevData,
                title: e.target.value,
              };
            })
          }
        />
        <label>Body:</label>
        <input
          type="text"
          placeholder="Enter Body"
          onChange={(e) =>
            setFormData((prevData) => {
              return {
                ...prevData,
                body: e.target.value,
              };
            })
          }
        />
        <button type="submit" disabled={isSubmitting}>
          Submit
        </button>
      </form>
    </div>
  );
}
