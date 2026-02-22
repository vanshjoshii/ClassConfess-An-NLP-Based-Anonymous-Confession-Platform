export default function Logo({ size = 28, withText = true, className = '', onClick }) {
  return (
    <div className={`flex items-center gap-2 ${className}`} onClick={onClick} role={onClick ? 'button' : undefined} aria-label="ClassConfess home" tabIndex={onClick ? 0 : -1}>
      <img src="/classconfess-logo.svg" alt="ClassConfess logo" style={{ width: size, height: size }} />
      {withText && (
        <span className="font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-fuchsia-400 to-indigo-400 drop-shadow">ClassConfess</span>
      )}
    </div>
  );
}