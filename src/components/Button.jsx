export default function Button({ href, variant = 'gold', children, external, ...rest }) {
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return <a className={`btn btn-${variant}`} href={href} {...ext} {...rest}>{children}</a>
}
