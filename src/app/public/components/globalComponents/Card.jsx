import * as React from "react";
import { cn } from "@/lib/utils/cn";

// Card wrapper
export const Card = React.forwardRef(function Card(
  { className, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-3xl border bg-white shadow-sm transition-all hover:shadow-md duration-300 ease-in-out",
        className
      )}
      {...props}
    />
  );
});

// Card Header
export const CardHeader = React.forwardRef(function CardHeader(
  { className, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn("p-4 flex flex-col gap-1.5", className)}
      {...props}
    />
  );
});

// Card Title
export const CardTitle = React.forwardRef(function CardTitle(
  { className, ...props },
  ref
) {
  return (
    <h3
      ref={ref}
      className={cn("text-gray-400 text-sm tracking-tight", className)}
      {...props}
    />
  );
});

// Card Content
export const CardContent = React.forwardRef(function CardContent(
  { className, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn("text-gray-700 m-3 mt-0 cp-4 flex flex-col gap-2", className)}
      {...props}
    />
  );
});
