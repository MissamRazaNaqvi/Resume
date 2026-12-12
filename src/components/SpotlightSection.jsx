import { useRef } from 'react';

/**
 * Wraps a page band with the Hero's cursor-tracking dot-matrix illumination
 * and radial spotlight glow using zero-rerender CSS variable updates.
 */
export default function SpotlightSection({
  id,
  as: Component = 'section',
  alwaysVisible = false,
  className = '',
  children,
}) {
  const containerRef = useRef(null);

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.round(event.clientX - rect.left);
    const y = Math.round(event.clientY - rect.top);
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  };

  return (
    <Component
      ref={containerRef}
      id={id}
      onPointerMove={handlePointerMove}
      style={{ '--mx': '65%', '--my': '40%' }}
      className={`group/spotlight relative overflow-hidden ${className}`}
    >
      {/* Subtle resting dot matrix across section */}
      <div
        className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)] dark:opacity-15"
        aria-hidden="true"
      />

      {/* Interactive cursor-tracking dot-matrix illumination */}
      <div
        className={`bg-dot-matrix pointer-events-none absolute inset-0 [mask-image:radial-gradient(360px_circle_at_var(--mx)_var(--my),black_18%,transparent_78%)] transition-opacity duration-500 ease-out ${
          alwaysVisible
            ? 'opacity-70 dark:opacity-55'
            : 'spotlight-hover-only opacity-0 group-hover/spotlight:opacity-75 dark:group-hover/spotlight:opacity-60'
        }`}
        aria-hidden="true"
      />

      {/* Interactive radial spotlight aura */}
      <div
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(500px_circle_at_var(--mx)_var(--my),rgba(59,130,246,0.11),transparent_70%)] transition-opacity duration-500 ease-out dark:bg-[radial-gradient(500px_circle_at_var(--mx)_var(--my),rgba(59,130,246,0.14),transparent_70%)] ${
          alwaysVisible
            ? 'opacity-100'
            : 'spotlight-hover-only opacity-0 group-hover/spotlight:opacity-100'
        }`}
        aria-hidden="true"
      />

      <div className="relative z-10">{children}</div>
    </Component>
  );
}
