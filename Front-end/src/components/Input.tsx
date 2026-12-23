const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input
      {...props}

      className="text[#32343E] w-[350px] rounded-sm bg-[#fff] px-2 py-2 text-xs placeholder-gray-600 outline-none"
    />
  );
};

export default Input;
