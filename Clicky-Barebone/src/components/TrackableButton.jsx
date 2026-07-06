'use client';

/**
 * TrackableButton - A reusable wrapper that auto-attaches data-track-* attributes
 * for the analytics system. Use this for any clickable element that should be tracked.
 */
export default function TrackableButton({
  children,
  section,
  category,
  action,
  label,
  href = '#',
  as = 'a',
  className = '',
  id = '',
  onClick,
  ...rest
}) {
  const Tag = as;

  const trackProps = {
    'data-track-section': section,
    'data-track-category': category,
    'data-track-action': action,
    'data-track-label': label,
  };

  const handleClick = (e) => {
    if (href === '#') {
      e.preventDefault();
    }
    if (onClick) onClick(e);
  };

  if (as === 'a') {
    return (
      <a
        href={href}
        className={className}
        id={id}
        onClick={handleClick}
        {...trackProps}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Tag
      className={className}
      id={id}
      onClick={handleClick}
      tabIndex={0}
      role="button"
      {...trackProps}
      {...rest}
    >
      {children}
    </Tag>
  );
}
