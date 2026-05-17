import { Button } from "@/components/ui/button";
import { ItemList } from "@/features/example-feature/components/item-list";

export default function Home() {
  const items = [
    { id: "1", name: "First item" },
    { id: "2", name: "Second item" },
  ];

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 p-8">
      <h1 className="text-2xl font-semibold">Nutricopilot</h1>
      <p className="text-sm text-gray-600">
        Next.js + TypeScript scaffold following the bulletproof-react structure.
      </p>
      <ItemList items={items} />
      <Button>Get started</Button>
    </main>
  );
}
