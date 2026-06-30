"use client";

import App from "@/App";
import QueryProvider from "@/components/QueryProvider";

export default function Page() {
  return (
    <QueryProvider>
      <App />
    </QueryProvider>
  );
}
