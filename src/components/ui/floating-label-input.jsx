import * as React from "react";
import { cn } from "../../lib/utils";

const FloatingLabelInput = React.forwardRef(
    ({ className, label, id, ...props }, ref) => {
        return (
            <div className="relative flex w-full h-12 rounded-2xl">
                <input
                    className={cn(
                        "peer w-full bg-transparent outline-none px-4 text-base rounded-2xl bg-white border border-[#b4b4b4] focus:border-[#4070f4] focus:shadow-md",
                        className
                    )}
                    id={id}
                    placeholder=" "
                    required
                    ref={ref}
                    {...props}
                />
                <label
                    className={cn(
                        "absolute top-1/2 translate-y-[-50%] bg-white left-4 px-1 duration-150 pointer-events-none",
                        "peer-focus:top-0 peer-focus:left-3 peer-focus:text-xs peer-focus:text-[#4070f4]",
                        "peer-valid:-top-0 peer-valid:left-3 peer-valid:text-xs peer-valid:text-[#4070f4]",
                        "peer-autofill:-top-0 peer-autofill:left-3 peer-autofill:text-xs peer-autofill:text-[#4070f4]",
                        "font-medium text-sm text-[#b4b4b4]",
                    )}
                    htmlFor={id}
                >
                    {label}
                </label>
            </div>
        );
    }
);
FloatingLabelInput.displayName = "FloatingLabelInput";

export { FloatingLabelInput };
