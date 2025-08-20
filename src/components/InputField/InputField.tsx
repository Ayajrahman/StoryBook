import React, { useState } from "react";

// Props interface
export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password" | "email";
  showClearButton?: boolean;
  showPasswordToggle?: boolean;
}

// Main component
export const InputField: React.FC<InputFieldProps> = ({
  value = "",
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = "outlined",
  size = "md",
  type = "text",
  showClearButton = false,
  showPasswordToggle = false,
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    onChange && onChange(e);
  };

  const handleClear = () => {
    setInputValue("");
    onChange && onChange({ target: { value: "" } } as any);
  };

  const handleTogglePassword = () => setShowPassword(!showPassword);

  // Sizes
  const sizeClasses = {
    sm: "py-2 px-3 text-sm",
    md: "py-3 px-4 text-base",
    lg: "py-4 px-5 text-lg",
  };

  // Variants
  const variantClasses = {
    filled: "bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700",
    outlined: "bg-white dark:bg-gray-900 border-2 border-gray-300 dark:border-gray-700",
    ghost: "bg-transparent border-b-2 border-gray-300 dark:border-gray-600",
  };

  // States
  const stateClasses = disabled
    ? "opacity-50 cursor-not-allowed"
    : invalid
    ? "border-red-500 focus:ring-red-500 focus:border-red-500"
    : "focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

  return (
    <div className="flex flex-col gap-2 w-full max-w-lg mx-auto">
      {/* Label */}
      {label && (
        <label
          className="
            block 
            text-sm sm:text-base md:text-lg 
            font-semibold 
            tracking-wide
            text-gray-800 dark:text-gray-200
            mb-1
            px-5
            transition-colors duration-300
            hover:text-blue-600 dark:hover:text-blue-400
          "
        >
          {label}
        </label>
      )}

      {/* Input wrapper */}
      <div className="relative w-full">
        <input
          type={showPasswordToggle && showPassword ? "text" : type}
          value={inputValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full rounded-xl shadow-sm transition-all duration-300 
            ${sizeClasses[size]} ${variantClasses[variant]} ${stateClasses} 
            focus:outline-none
            placeholder-gray-400 dark:placeholder-gray-500
          `}
        />

        {/* Clear button */}
        {showClearButton && inputValue && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-12 top-1/2 -translate-y-1/2 
                       text-gray-400 hover:text-red-500 
                       transition-colors duration-200"
          >
            ✕
          </button>
        )}

        {/* Password toggle */}
        {showPasswordToggle && type === "password" && !disabled && (
          <button
            type="button"
            onClick={handleTogglePassword}
            className="absolute right-2 top-1/2 -translate-y-1/2 
                       flex items-center justify-center
                       w-9 h-9 rounded-full
                       bg-gray-100 dark:bg-gray-700 shadow-md
                       hover:bg-gray-200 dark:hover:bg-gray-600
                       hover:scale-110 active:scale-95
                       transition-all duration-200
                       text-gray-600 dark:text-gray-300"
          >
            <span className="text-lg md:text-xl lg:text-2xl">
              {showPassword ? "🙈" : "👁️"}
            </span>
          </button>
        )}
      </div>

      {/* Helper / error text */}
      {helperText && !invalid && (
        <span className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm md:text-base">
          {helperText}
        </span>
      )}
      {invalid && errorMessage && (
        <span className="text-red-500 text-xs sm:text-sm md:text-base">
          {errorMessage}
        </span>
      )}
    </div>
  );
};
