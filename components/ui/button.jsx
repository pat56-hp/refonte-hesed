import React from "react";

export default function Button({ className, children, ...props }) {
  return (
    <button
      className={`bg-primary rounded-sm text-white text-sm py-2 px-4 flex items-center gap-2 hover:cursor-pointer hover:bg-foreground transition-colors duration-150  ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
