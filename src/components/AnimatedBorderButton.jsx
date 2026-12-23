export const AnimatedBorderButton = ({
  children,
  className = "",
  href,
  type = "button",
  ...props
}) => {
  const classes = `animated-border group relative inline-flex items-center justify-center overflow-visible rounded-full border border-border bg-transparent px-5 py-3.5 text-base font-medium text-foreground transition-[border-color,background-color,color] duration-300 hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 sm:px-8 sm:py-4 sm:text-lg ${className}`;

  const content = (
    <>
      {/* Animated SVG Border */}
      <svg
        className="pointer-events-none absolute left-0 top-0 h-full w-full"
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        style={{ overflow: "visible" }}
      >
        <path
          d="M 30,1 A 29,29 0 0 0 1,30 L 1,30 A 29,29 0 0 0 30,59 L 170,59 A 29,29 0 0 0 199,30 L 199,30 A 29,29 0 0 0 170,1 Z"
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="2"
          strokeDasharray="400 550"
          strokeDashoffset="400"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animated-border-path"
        />
      </svg>
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </>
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
