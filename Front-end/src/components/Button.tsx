type ButtonType = {
  title: string;
  variant?: "default" | "outline";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({ title, variant = "default", ...props }: ButtonType) => {
  const buttonVariant = () => {
    if (variant === "default") {
      return "w-full cursor-pointer rounded-sm border-1 border-[#C92A0E] bg-[#C92A0E] py-2 text-xs font-bold text-[#fff]";
    } else if (variant === "outline") {
      return "w-full cursor-pointer rounded-sm border-2 border-[#fff] bg-[#fff] py-2 text-xs font-bold text-red-500";
    }
  };

  return (
    <button {...props} className={buttonVariant()}>
      {title}
    </button>
  );
};

export default Button;
