import type { FunctionComponent } from "react";
import { useNumberList } from "./hooks/useNumberList";
import NumberListItem from "./components/NumberListItem";
import NewNumber from "./components/NewNumber";

interface NumberListProps {}

const NumberList: FunctionComponent<NumberListProps> = () => {
  const list = useNumberList((state) => state.list);

  return (
    <>
      <h1>Number List</h1>

      <NewNumber />

      {list.length > 0 ? (
        <ul className="list-none p-0">
          {list.map((value, index) => (
            <NumberListItem key={index} index={index} value={value} />
          ))}
        </ul>
      ) : (
        <p>No numbers in the list.</p>
      )}
    </>
  );
};

export default NumberList;
