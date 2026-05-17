const required = (name: string, value: string | undefined): string => {
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
};

export const env = {
  APP_URL: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  API_URL: required("NEXT_PUBLIC_API_URL", process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api"),
} as const;
