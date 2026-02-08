import * as React from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Button } from './button'

const FloatingLabelPasswordInput = React.forwardRef(
    ({ className, label, id, disabled, ...props }, ref) => {
        const [showPassword, setShowPassword] = React.useState(false)

        return (
            <div className="relative flex w-full h-12 rounded-full">
                <input
                    type={showPassword ? 'text' : 'password'}
                    className={cn(
                        "peer w-full bg-transparent outline-none px-4 text-base rounded-full bg-white border border-[#b4b4b4] focus:border-[#4070f4] focus:shadow-md",
                        "[&::-ms-reveal]:hidden [&::-ms-clear]:hidden", // Hide Edge/IE password reveal button
                        className
                    )}
                    id={id}
                    placeholder=" "
                    required
                    ref={ref}
                    disabled={disabled}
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
                <Button
                    type='button'
                    title={showPassword ? 'Hide password' : 'Show password'}
                    variant='ghost'
                    disabled={disabled}
                    className='text-muted-foreground absolute end-2 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full hover:bg-neutral-100 flex items-center justify-center p-0'
                    onClick={() => setShowPassword((prev) => !prev)}
                >
                    {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </Button>
            </div>
        )
    }
)
FloatingLabelPasswordInput.displayName = "FloatingLabelPasswordInput"

export { FloatingLabelPasswordInput }
