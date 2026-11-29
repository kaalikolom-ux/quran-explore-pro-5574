import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  beforeLoad: () => {
    throw redirect({
      to: "/readme",
      statusCode: 301,
    });
  },
  component: () => null,
});
