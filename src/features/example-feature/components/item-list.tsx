import type { ExampleItem } from "@/features/example-feature/types";

export function ItemList({ items }: { items: ExampleItem[] }) {
  return (
    <ul className="space-y-1">
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}
