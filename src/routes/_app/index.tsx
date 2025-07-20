import { createFileRoute } from "@tanstack/react-router";
import Index from "../../features/index/Index";

export const Route = createFileRoute("/_app/")({
  component: Index,
});
