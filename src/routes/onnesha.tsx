import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/onnesha")({
  beforeLoad: () => {
    throw redirect({
      to: "/readme",
    });
  },
});
