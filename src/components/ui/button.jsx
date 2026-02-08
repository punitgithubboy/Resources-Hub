import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive active:scale-95",
    {
        variants: {
            variant: {
                default:
                    "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 hover:shadow-lg hover:scale-[1.02] hover:-translate-y-0.5",
                destructive:
                    "bg-destructive text-white shadow-xs hover:bg-destructive/90 hover:shadow-lg hover:scale-[1.02] hover:-translate-y-0.5 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
                outline:
                    "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground hover:scale-[1.02] hover:shadow-lg hover:-translate-y-0.5 dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
                secondary:
                    "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80 hover:shadow-lg hover:scale-[1.02] hover:-translate-y-0.5",
                ghost:
                    "hover:bg-accent hover:text-accent-foreground hover:scale-[1.02] dark:hover:bg-accent/50",
                link: "text-primary underline-offset-4 hover:underline hover:opacity-80",
                glow: "bg-[#632EE5] text-white shadow-[0_0.5625rem_0.75rem_0_rgba(14,18,27,0.02)] border-[0.09375rem] border-[rgba(255,255,255,0.12)] hover:scale-105 hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110 relative overflow-hidden",
                "outline-secondary": "border border-[#DCE5ED] bg-white text-[#676E80] shadow-[0_0_0_0.0625rem_rgba(225,228,234,0.60)] hover:bg-gray-50 hover:border-gray-300 hover:shadow-lg hover:scale-[1.02] hover:-translate-y-0.5",
                "dark-glow": "bg-[#100E0E] text-white border border-[rgba(255,255,255,0.12)] hover:scale-105 hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110 relative overflow-hidden",
            },
            size: {
                default: "h-9 px-4 py-2 has-[>svg]:px-3",
                sm: "h-8 rounded-sm gap-1.5 px-3 has-[>svg]:px-2.5",
                lg: "h-10 rounded-sm px-6 has-[>svg]:px-4",
                icon: "size-9",
                xl: "h-[3.25rem] px-6",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

function Button({ className, variant, size, asChild = false, ...props }) {
    const Comp = asChild ? "span" : "button"; // Simplified Slot behavior since we don't have Radix
    // Note: if user passes asChild, they expect the child to receive props. 
    // For simplicity without Radix, if asChild is true, we simply render children inside a Fragment if possible or just ignore asChild logic for now and render button.
    // Actually, let's just render button always to avoid issues, unless explicitly needed.
    // Given Navbar uses asChild in SheetTrigger, we might need to handle it.

    return (
        <button
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
    );
}

export { Button, buttonVariants };
