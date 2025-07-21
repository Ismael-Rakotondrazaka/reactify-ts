import { useMemo, type FunctionComponent } from "react";
import { useNumberList } from "../hooks/useNumberList";
import { useSelectedIndexes } from "../hooks/useSelectedIndexes";

interface NumberListItemProps {
  index: number;
  value: number;
}

const NumberListItem: FunctionComponent<NumberListItemProps> = ({
  index,
  value,
}) => {
  const removeNumber = useNumberList((state) => state.remove);

  const handleRemove = () => {
    removeNumber(index);
  };

  const selectedIndexes = useSelectedIndexes();

  const isActive = useMemo(
    () => selectedIndexes.has(index),
    [index, selectedIndexes]
  );

  const setSelected = useNumberList((state) => state.setSelected);

  const handleSelected = () => {
    if (isActive) {
      setSelected(null); // Deselect if already selected
    } else {
      setSelected(value); // Select the number
    }
  };

  return (
    <li className="flex items-center justify-between p-2 border-b">
      {isActive && <span className="">{"=>"}</span>}
      <button onClick={handleSelected}>{value}</button>
      <button
        className="text-red-500 hover:text-red-700"
        onClick={handleRemove}
      >
        Remove
      </button>
    </li>
  );
};

export default NumberListItem;
