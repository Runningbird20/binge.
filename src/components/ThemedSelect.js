import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

function normalizeOptions(options = []) {
  if (options.length) {
    return options.map((option) => (
      typeof option === 'object'
        ? option
        : { value: option, label: option }
    ));
  }

  return [];
}

export default function ThemedSelect({
  value,
  onChange,
  options = [],
  className = '',
  variant = 'pill',
  label = '',
  'aria-label': ariaLabel,
  disabled = false,
  onClick,
  style,
  // An icon (or any node) to show instead of the chosen value and chevron:
  // the control becomes a button that only opens the menu. Give it an
  // aria-label naming the value too, and a title for the mouse.
  trigger = null,
  title,
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef(null);
  const menuRef = useRef(null);
  const [menuStyle, setMenuStyle] = useState(null);
  const [menuUp, setMenuUp] = useState(false);
  const normalizedOptions = useMemo(() => normalizeOptions(options), [options]);
  const selectedIndex = Math.max(0, normalizedOptions.findIndex((option) => String(option.value) === String(value)));
  const selectedOption = normalizedOptions[selectedIndex] || normalizedOptions[0] || { label: '' };
  const controlLabel = ariaLabel || label || 'Select option';
  const iconTrigger = Boolean(trigger);

  useEffect(() => {
    if (!open) return undefined;

    function handlePointerDown(event) {
      if (!rootRef.current?.contains(event.target) && !menuRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      setActiveIndex(selectedIndex);
    }
  }, [open, selectedIndex]);

  // The menu renders on document.body, pinned next to the control, so a
  // parent with overflow: hidden (title hero, cards, sheets) can't clip it.
  // It opens upward when there isn't room below.
  const placeMenu = useCallback(() => {
    const control = rootRef.current?.querySelector('.themed-select-control');
    if (!control) return;
    // The status control sits inside a pill with a leading check icon.
    // Anchor to that whole pill so the menu doesn't shift to the right.
    const anchor = variant === 'pill' ? rootRef.current.closest('.td-status') || control : control;
    const rect = anchor.getBoundingClientRect();
    const width = Math.min(Math.max(rect.width, 180), window.innerWidth - 16);
    // A small icon trigger lines the menu up with its right edge; a wide
    // control centres it.
    const left = iconTrigger ? rect.right - width : rect.left + (rect.width - width) / 2;
    const estimated = Math.min(260, normalizedOptions.length * 44 + 16);
    const below = window.innerHeight - rect.bottom;
    const up = below < estimated + 12 && rect.top > below;
    setMenuUp(up);
    setMenuStyle({
      position: 'fixed',
      zIndex: 4000,
      left: Math.max(8, Math.min(left, window.innerWidth - width - 8)),
      right: 'auto',
      width,
      top: up ? 'auto' : rect.bottom + 7,
      bottom: up ? window.innerHeight - rect.top + 7 : 'auto',
      maxHeight: Math.max(120, Math.min(260, (up ? rect.top : below) - 16)),
    });
  }, [normalizedOptions.length, variant, iconTrigger]);

  useLayoutEffect(() => {
    if (!open) return undefined;
    placeMenu();
    window.addEventListener('resize', placeMenu);
    window.addEventListener('scroll', placeMenu, true);
    return () => {
      window.removeEventListener('resize', placeMenu);
      window.removeEventListener('scroll', placeMenu, true);
    };
  }, [open, placeMenu]);

  function emitChange(nextValue) {
    onChange?.({ target: { value: nextValue } });
  }

  function selectOption(option) {
    if (!option || option.disabled) return;
    emitChange(option.value);
    setOpen(false);
  }

  function handleKeyDown(event) {
    if (disabled) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }

      const direction = event.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex((current) => {
        let next = current;
        for (let i = 0; i < normalizedOptions.length; i += 1) {
          next = (next + direction + normalizedOptions.length) % normalizedOptions.length;
          if (!normalizedOptions[next]?.disabled) return next;
        }
        return current;
      });
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (open) {
        selectOption(normalizedOptions[activeIndex]);
      } else {
        setOpen(true);
      }
      return;
    }

    if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  return (
    <div
      ref={rootRef}
      className={`themed-select${open ? ' themed-select--open' : ''}${disabled ? ' themed-select--disabled' : ''}${className ? ` ${className}` : ''}`}
      style={style}
      onClick={onClick}
    >
      {label && <span className="themed-select-label">{label}</span>}
      <button
        type="button"
        className="themed-select-control"
        aria-label={controlLabel}
        title={title}
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => !disabled && setOpen((current) => !current)}
        onKeyDown={handleKeyDown}
      >
        {trigger || (
          <>
            <span className="themed-select-value">{selectedOption.label}</span>
            <span className="themed-select-chevron" aria-hidden="true" />
          </>
        )}
      </button>
      {open && menuStyle && createPortal(
        <div ref={menuRef} className={`themed-select-menu${variant ? ` themed-select-menu--${variant}` : ''}${menuUp ? ' themed-select-menu--up' : ''}`} role="listbox" aria-label={controlLabel} style={menuStyle}>
          {normalizedOptions.map((option, index) => {
            const selected = String(option.value) === String(value);
            const active = index === activeIndex;
            return (
              <button
                type="button"
                key={`${option.value}-${index}`}
                role="option"
                aria-selected={selected}
                className={`themed-select-option${selected ? ' selected' : ''}${active ? ' active' : ''}`}
                disabled={option.disabled}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => selectOption(option)}
              >
                {option.icon && <span className="themed-select-option-icon">{option.icon}</span>}
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>,
        document.body,
      )}
    </div>
  );
}
