// /app/components/common/Button.tsx
"use client";

import React, { forwardRef } from "react";
import { cn } from "@/app/lib/cn";

// 1. Define distinct visual variants
type ButtonVariants = "primary" | "success" | "danger" | "warning" | "default";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariants;
    isLoading?: boolean; // Added support for loading state
    children: React.ReactNode;
}

// 2. Modern "Tinted" Styles (Light BG, Dark Text)
// If you prefer solid buttons, swap "bg-blue-500/10" for "bg-blue-500" and text to "text-white"
const VARIANT_STYLES: Record<ButtonVariants, string> = {
    primary: "bg-blue-500/10 text-blue-600 hover:bg-blue-500/20 border-blue-200/50 focus-visible:ring-blue-500 cursor-pointer",
    success: "bg-green-500/10 text-green-600 hover:bg-green-500/20 border-green-200/50 focus-visible:ring-green-500 cursor-pointer",
    danger: "bg-red-500/10 text-red-600 hover:bg-red-500/20 border-red-200/50 focus-visible:ring-red-500 cursor-pointer",
    warning: "bg-yellow-500/10 text-yellow-700 hover:bg-yellow-500/20 border-yellow-200/50 focus-visible:ring-yellow-500 cursor-pointer",
    default: "bg-gray-500/10 text-gray-700 hover:bg-gray-500/20 border-gray-200/50 focus-visible:ring-gray-500 cursor-pointer",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ children, variant = "default", className, disabled, isLoading, ...props }, ref) => {

        return (
            <button
                ref={ref}
                type="button"
                disabled={disabled || isLoading} // Disable when loading
                aria-disabled={disabled || isLoading}
                className={cn(
                    // --- Layout ---
                    "relative inline-flex items-center justify-center gap-2",
                    "h-9 px-4 py-1.5", // Slightly taller for better touch targets
                    "rounded-lg border", // Added border for better definition

                    // --- Typography ---
                    "text-sm font-semibold tracking-wide",

                    // --- Interaction / Animation ---
                    "transition-all duration-200 ease-out",
                    "active:scale-95", // The "Press" effect
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1",

                    // --- State Handling ---
                    "disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed",

                    // --- Variant Injection ---
                    VARIANT_STYLES[variant],

                    // --- User Overrides ---
                    className
                )}
                {...props}
            >
                {/* Loading Spinner / Icon Support */}
                {isLoading && (
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                )}

                {children}
            </button>
        );
    }
);

Button.displayName = "Button";

/* Convenience Exports */
export const PrimaryButton = (props: Omit<ButtonProps, "variant">) => (
    <Button variant="primary" {...props} />
);

export const SuccessButton = (props: Omit<ButtonProps, "variant">) => (
    <Button variant="success" {...props} />
);

export const DangerButton = (props: Omit<ButtonProps, "variant">) => (
    <Button variant="danger" {...props} />
);

export const WarningButton = (props: Omit<ButtonProps, "variant">) => (
    <Button variant="warning" {...props} />
);

export const DefaultButton = (props: Omit<ButtonProps, "variant">) => (
    <Button variant="default" {...props} />
);