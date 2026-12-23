export const Button = ({
  className = "",
  size = "default",
  children,
  href,
  type = "button",
  ...props
}) => {
  const baseClasses =
    "relative inline-flex items-center justify-center overflow-hidden rounded-full border border-transparent font-medium bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-[background-color,box-shadow,transform] duration-200 hover:bg-primary/90 hover:shadow-primary/35 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60";

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    default: "px-6 py-3 text-base",
    lg: "px-5 py-3.5 text-base sm:px-8 sm:py-4 sm:text-lg",
  };
  const classes = `${baseClasses} ${sizeClasses[size]} ${className}`;
  const content = (
    <span className="relative flex items-center justify-center gap-2">
      {children}
    </span>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
};
