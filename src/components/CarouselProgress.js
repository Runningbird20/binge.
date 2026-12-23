function point(angle, radius) {
  const radians = angle * Math.PI / 180;
  return `${36 + radius * Math.cos(radians)} ${36 + radius * Math.sin(radians)}`;
}

export default function CarouselProgress({ slides, index, progressRef, onSelect }) {
  const step = 360 / slides.length;

  return (
    <svg
      ref={progressRef}
      className="st-hero-progress"
      viewBox="0 0 72 72"
      role="group"
      aria-label="Choose featured title"
    >
      {slides.map((slide, slideIndex) => {
        const start = -90 + slideIndex * step;
        const arc = `M ${point(start + 10, 28)} A 28 28 0 0 1 ${point(start + step - 10, 28)}`;
        const hitArea = `M 36 36 L ${point(start, 36)} A 36 36 0 0 1 ${point(start + step, 36)} Z`;
        const active = slideIndex === index;
        return (
          <g
            key={`${slide.media_type}:${slide.id}`}
            className="st-hero-progress-segment"
            role="button"
            tabIndex={0}
            aria-label={`Show ${slide.title} (${slideIndex + 1} of ${slides.length})`}
            aria-current={active ? 'true' : undefined}
            onClick={() => onSelect(slideIndex)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                event.stopPropagation();
                onSelect(slideIndex);
              }
            }}
          >
            <path className="st-hero-progress-hit" d={hitArea} />
            <path className="st-hero-progress-track" d={arc} />
            {(active || slideIndex < index) && (
              <path
                className={`st-hero-progress-fill${active ? ' is-active' : ''}`}
                d={arc}
                pathLength={1}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
