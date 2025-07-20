import { createFileRoute } from "@tanstack/react-router";
import NumberList from "../../features/numberList/NumberList";

export const Route = createFileRoute("/_app/number-list")({
  component: NumberList,
});
