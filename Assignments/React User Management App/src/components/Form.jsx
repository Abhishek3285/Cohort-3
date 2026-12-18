import { useForm } from "react-hook-form";
const Form = ({ setUsers, setToggle }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });
  const formData = (data) => {
    console.log(data);
    setUsers((prev) => [...prev, data]);
    reset();
    setToggle((prev) => !prev)
  };
  return (
    <div className=" flex flex-col gap-4 justify-center items-center h-100">
      <h1 className="text-2xl font-bold">Create User</h1>
      <form
        onSubmit={handleSubmit(formData)}
        className="w-90 bg-white p-4 rounded flex flex-col gap-4 border border-white "
      >
        <input
          {...register("name", {
            required: "Name is required",
            pattern: {
              value: /^\S.*$/,
              message: "Blank spaces are not allowed",
            },
          })}
          className="p-2 rounded border border-black"
          type="text"
          placeholder="Name"
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}
        <input
          {...register("email", {
            required: "Email is required",
            patter: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "enter valid email",
            },
          })}
          className="p-2 rounded border border-black"
          type="email"
          placeholder="Email"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
        <input
          {...register("contact", {
            required: "Contact is required",
            minLength: {
              value: 10,
              message: "Minimum 10 length are contact",
            },
            maxLength: {
              value: 10,
              message: "Maximum 10 length are contact",
            },
          })}
          className="p-2 rounded border border-black"
          type="number"
          placeholder="Contact"
        />
        {errors.contact && (
          <p className="text-red-500 text-sm">{errors.contact.message}</p>
        )}
        <input
          {...register("image", {
            required: "Image is required",
          })}
          className="p-2 rounded border border-black"
          type="url"
          placeholder="Image Url"
        />
        {errors.image && (
          <p className="text-red-500 text-sm">{errors.image.message}</p>
        )}
        <button className="bg-blue-600 p-2 rounded-xl cursor-pointer text-white font-semibold">
          Add user
        </button>
      </form>
    </div>
  );
};

export default Form;
