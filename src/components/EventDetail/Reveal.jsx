/**
 * Reveal wrapper: Renders section content reliably without hiding
 * or breaking under ScrollTrigger or Lenis unmounts.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  className = '',
}) {
  return (
    <Tag className={className}>
      {children}
    </Tag>
  )
}
