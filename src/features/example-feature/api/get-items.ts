import { apiClient } from "@/lib/api-client";
import type { ExampleItem } from "@/features/example-feature/types";

export function getItems(): Promise<ExampleItem[]> {
  return apiClient<ExampleItem[]>("/items");
}
