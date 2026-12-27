/** Link styled as a button. `variant`: primary | ghost | text. */
export default function Button({ href, variant = 'primary', children, arrow = true, ...rest }) {
  return (
    <a href={href} className={`btn btn--${variant}`} {...rest}>
      <span className="btn__label">{children}</span>
      {arrow && (
        <svg className="btn__arrow" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </a>
  );
}
