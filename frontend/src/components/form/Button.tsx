import React from "react";
import { HiOutlineRefresh } from "react-icons/hi";

interface ButtonInterface{
    label: string,
    icon?: React.ElementType;
    isLoading?: boolean,
}

function Button({ 
    label, 
    icon = HiOutlineRefresh, 
    isLoading = false
 }: ButtonInterface) {
    const Icon = icon;
  return (
    <>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex justify-center items-center px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-xl hover:bg-white/20 transition-all duration-300 group shadow-lg"
      >
        {isLoading ? (
            <Icon className="animate-spin h-5 w-5" />
        ) : (
            label
        )}
      </button>
    </>
  );
}

export default Button;
