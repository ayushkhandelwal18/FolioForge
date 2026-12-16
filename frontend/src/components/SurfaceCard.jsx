export default function SurfaceCard({
  as: Component = 'div',
  interactive = false,
  padding = 'p-6',
  className = '',
  children,
  ...props
}) {
  return (
    <Component
      className={`card-surface min-w-0 ${interactive ? 'card-interactive' : ''} ${padding} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
