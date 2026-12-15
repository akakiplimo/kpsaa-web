type StripesProps = {
  /** Which way the bars run. */
  direction?: 'row' | 'column';
  tone: 'red' | 'green';
  /** Include the long bar (false leaves just the three short ones). */
  long?: boolean;
  /** Put the short bars first. */
  reverse?: boolean;
  className?: string;
};

/** The striped bar motif from the design: one long bar followed by three short ones. */
export function Stripes({
  direction = 'column',
  tone,
  long = true,
  reverse = false,
  className = '',
}: StripesProps) {
  const bars = long ? ['long', 'a', 'b', 'c'] : ['a', 'b', 'c'];
  if (reverse) bars.reverse();
  return (
    <div
      aria-hidden="true"
      className={`stripes stripes--${direction} stripes--${tone} ${className}`}
    >
      {bars.map((bar) => (
        <span key={bar} className={`stripes__bar stripes__bar--${bar}`} />
      ))}
    </div>
  );
}
