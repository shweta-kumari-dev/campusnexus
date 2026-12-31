export default function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto max-w-8xl container-px ${className}`}>{children}</div>
  );
}
