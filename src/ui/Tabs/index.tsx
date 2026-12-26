import { FC, useEffect, useRef, useState } from "react";

import { Button } from "../Button";
import styles from "./Tabs.module.css";
import { ITabs } from "./Tabs.types";
import { ButtonKind } from "../ButtonContainer/ButtonContainer.types";
import { IconButton } from "../IconButton";
import { ChevronIcon } from "../Icons";

export const Tabs: FC<ITabs> = ({ items, value, onChange, disabled }) => {
  const listRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const update = () => {
    const el = listRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  useEffect(() => {
    update();
    const observer = new ResizeObserver(update);
    observer.observe(listRef.current!);
    return () => observer.disconnect();
  }, [items]);

  const scroll = (direction: 1 | -1) => listRef.current?.scrollBy({ left: direction * 200, behavior: "smooth" });
  const hasScroll = canScrollLeft || canScrollRight;

  return (
    <div className={styles.container}>
      {hasScroll && (
        <IconButton onClick={() => scroll(-1)} disabled={disabled || !canScrollLeft}>
          <ChevronIcon className={styles.iconLeft} />
        </IconButton>
      )}
      <div ref={listRef} className={styles.content} onScroll={update}>
        {items.map((item) => (
          <Button
            key={item.value}
            kind={item.value === value ? ButtonKind.PRIMARY : ButtonKind.SECONDARY}
            onClick={() => onChange(item.value)}
            disabled={disabled || item.disabled}
          >
            {item.label}
          </Button>
        ))}
      </div>
      {hasScroll && (
        <IconButton onClick={() => scroll(1)} disabled={disabled || !canScrollRight}>
          <ChevronIcon className={styles.iconRight} />
        </IconButton>
      )}
    </div>
  );
};
