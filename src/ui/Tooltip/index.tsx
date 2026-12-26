import { type FC, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import styles from "./Tooltip.module.css";
import { TooltipPlacement } from "./Tooltip.types";
import type { ITooltip } from "./Tooltip.types";
import { placeTooltip } from "./Tooltip.utils";

export const Tooltip: FC<ITooltip> = ({ content, placement = TooltipPlacement.TOP, children }) => {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef(0);
  const [isOpen, setIsOpen] = useState(false);

  const toggle = useCallback((open: boolean, delay = 0) => {
    clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setIsOpen(open), delay);
  }, []);

  const hideOutside = useCallback(
    ({ target }: Pick<Event, "target">) => {
      if (!tooltipRef.current?.contains(target as Node)) toggle(false);
    },
    [toggle]
  );

  useEffect(() => () => clearTimeout(timerRef.current), []);

  useLayoutEffect(() => {
    if (!wrapperRef.current || !tooltipRef.current) return;

    placeTooltip(placement, wrapperRef.current, tooltipRef.current);
    window.addEventListener("scroll", hideOutside, true);
    return () => window.removeEventListener("scroll", hideOutside, true);
  }, [isOpen, placement, content, hideOutside]);

  if (!content) return children;

  return (
    <span
      ref={wrapperRef}
      className={styles.container}
      onMouseEnter={() => toggle(true, 500)}
      onMouseLeave={() => toggle(false, 100)}
      onFocus={() => toggle(true, 500)}
      onBlur={() => toggle(false, 100)}
      onMouseDown={hideOutside}
    >
      {children}
      {isOpen &&
        createPortal(
          <div ref={tooltipRef} role="tooltip" className={styles.content}>
            {content}
          </div>,
          document.body
        )}
    </span>
  );
};
