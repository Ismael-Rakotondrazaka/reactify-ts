import { type FunctionComponent } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNumberList } from "../hooks/useNumberList";

interface NewNumberProps {}

const NewNumber: FunctionComponent<NewNumberProps> = () => {
  const schema = z.object({
    value: z.number(),
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
    getValues,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      value: 0, // Default value for the input
    },
  });

  const addToList = useNumberList((state) => state.add);

  const onSubmit: SubmitHandler<z.infer<typeof schema>> = (data) => {
    addToList(data.value);
  };

  const decrement = () => {
    setValue("value", Number(getValues("value")) - 1);
  };
  const increment = () => {
    setValue("value", Number(getValues("value")) + 1);
  };
  const randomize = () => {
    setValue("value", Math.floor(Math.random() * 100));
  };

  console.log(watch("value")); // watch input value by passing the name of it

  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-lg font-semibold">Add New Number</h2>

      <button onClick={decrement}>Minus</button>
      <input
        type="number"
        className="border p-2 rounded"
        {...register("value")}
      />
      {errors.value?.message && (
        <span className="text-red-500">{errors.value.message}</span>
      )}
      <button onClick={increment}>Plus</button>
      <button onClick={randomize}>Randomize</button>

      <button
        onClick={handleSubmit(onSubmit)}
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        Add Number
      </button>
    </div>
  );
};

export default NewNumber;
