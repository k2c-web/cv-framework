import clsx from "clsx";

export const Liste = ({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) => (
  <ul
    className={clsx(
      "ml-6 list-disc space-y-1 marker:text-[1.1em] marker:text-accent-strong",
      className,
    )}
  >
    {items.map((b, i) => (
      <li key={i}>{b}</li>
    ))}
  </ul>
);
