import { create } from "zustand";

interface NumberList {
  list: number[];
  selected: number | null;
  setSelected: (value: number | null) => void;
  add: (value: number) => void;
  remove: (index: number) => void;
}

export const useNumberList = create<NumberList>()((set) => ({
  list: [],

  selected: null,

  setSelected: (value) =>
    set((state) => ({
      selected: state.selected === value ? null : value,
    })),

  add: (value) =>
    set((state) => ({
      list: state.list.concat(value),
    })),

  remove: (index) =>
    set((state) => ({
      list: state.list.filter((_, i) => i !== index),
    })),
}));
