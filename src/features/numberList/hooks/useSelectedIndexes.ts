import { useMemo } from "react";
import { useNumberList } from "./useNumberList";

export const useSelectedIndexes = () => {
  const { list, selected } = useNumberList();

  return useMemo(() => {
    if (selected === null) return new Set<number>();

    const indexes = new Set<number>();
    list.forEach((item, index) => {
      if (item === selected) indexes.add(index);
    });

    return indexes;
  }, [list, selected]);
};
