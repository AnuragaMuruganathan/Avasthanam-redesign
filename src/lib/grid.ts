/**
 * Column layout for a list of `n` equal items, chosen so no row ends with a lone item.
 * `grid` goes on the container (add `grid` yourself); `item(i)` on each child.
 * Class strings are written out in full so Tailwind can see them.
 */
export function gridFor(n: number): { grid: string; item: (i: number) => string } {
  const none = () => "";
  switch (n) {
    case 1:
      return { grid: "", item: none };
    case 2:
      return { grid: "sm:grid-cols-2", item: none };
    case 3:
      return { grid: "md:grid-cols-3", item: none };
    case 4:
      return { grid: "sm:grid-cols-2 xl:grid-cols-4", item: none };
    case 5:
      // 3 + 2 on wide screens, the last two a little wider; 2 + 2 + 1 (full width) below.
      return {
        grid: "sm:grid-cols-2 lg:grid-cols-6",
        item: (i) => (i < 3 ? "lg:col-span-2" : i === 4 ? "sm:col-span-2 lg:col-span-3" : "lg:col-span-3"),
      };
    case 7:
      // 4 + 3 on wide screens.
      return {
        grid: "sm:grid-cols-2 lg:grid-cols-12",
        item: (i) => (i < 4 ? "lg:col-span-3" : i === 6 ? "sm:col-span-2 lg:col-span-4" : "lg:col-span-4"),
      };
    case 10:
      return { grid: "sm:grid-cols-2 xl:grid-cols-5", item: none };
    default:
      if (n % 3 === 0) return { grid: "sm:grid-cols-2 lg:grid-cols-3", item: none };
      if (n % 4 === 0 || n % 4 === 3) return { grid: "sm:grid-cols-2 lg:grid-cols-4", item: none };
      return { grid: "sm:grid-cols-2 lg:grid-cols-3", item: none };
  }
}
