import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs) => twMerge(clsx(inputs));

export const Card = ({
    className,
    children,
    glass = false,
    ...props
}) => {
    return (
        <div
            className={cn(
                "bg-card text-card-foreground",
                glass ? "glass-card" : "rounded-lg border shadow-sm",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export const CardHeader = ({ className, children, ...props }) => (
    <div
        className={cn(
            "flex flex-col space-y-1.5 p-6",
            className
        )}
        {...props}
    >
        {children}
    </div>
);

export const CardTitle = ({ className, children, ...props }) => (
    <h3
        className={cn(
            "text-2xl font-semibold leading-none tracking-tight",
            className
        )}
        {...props}
    >
        {children}
    </h3>
);

export const CardContent = ({ className, children, ...props }) => (
    <div className={cn("p-6 pt-0", className)} {...props}>
        {children}
    </div>
);

export const CardFooter = ({ className, children, ...props }) => (
    <div
        className={cn("flex items-center p-6 pt-0", className)}
        {...props}
    >
        {children}
    </div>
);
