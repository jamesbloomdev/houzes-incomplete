import React from "react";

export default function RoundedButton({
    label = "Click",
    onClick,
    disabled = false,
    className = "",
    type = "button",
    padding = "py-2 px-5",
}) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`text-lg border-[#5b8b8b] bg-[#5b8b8b] text-white font-semibold shadow-md transition-all
      hover:bg-transparent hover:text-black hover:border-black border
      ${padding} rounded-full
      ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      ${className}`}
        >
            {label}
        </button>
    );
}
