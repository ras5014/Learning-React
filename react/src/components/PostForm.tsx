import { useForm, type SubmitHandler, Controller } from "react-hook-form";
import { FormInputSchema, type FormInput } from "../service/posts";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreatePost } from "../hooks/useCreatePost";

export default function PostForm() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormInput>({
    defaultValues: {
      title: "",
      body: "",
    },
    resolver: zodResolver(FormInputSchema),
  });

  const { mutateAsync: createPost } = useCreatePost();

  const onSubmit: SubmitHandler<FormInput> = async (data: FormInput) => {
    console.log(data);
    await createPost(data);
    reset();
  };

  return (
    <div>
      <h1>React Form with Controlled and Uncontrolled Inputs</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* register is used inside input fields to get the user inputs */}
        {/* Uncontrolled Input */}
        <input
          type="text"
          placeholder="Enter Title"
          {...register("title", { required: true })}
        />
        {/* error */}
        {errors.title && <span>{errors.title.message}</span>}

        {/* Controlled Input */}
        <Controller
          name="body"
          control={control}
          render={({ field }) => (
            <input type="text" placeholder="Enter Body" {...field} />
          )}
        />
        {errors.body && <span>{errors.title?.message}</span>}
        <button type="submit" disabled={isSubmitting}>
          Submit
        </button>
      </form>
    </div>
  );
}
