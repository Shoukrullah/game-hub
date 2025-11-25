import { PlatForms } from "../../hooks/usePlatform";
import useStore from "../../Store";
import DropDownStructure from "./DropDownStructure";

const sort: PlatForms[] = [
  { id: Date.now(), name: "Relevance", slug: "" },
  { id: Date.now(), name: "Date added", slug: "-added" },
  { id: Date.now(), name: "Name", slug: "name" },
  { id: Date.now(), name: "Release date", slug: "-released" },
  { id: Date.now(), name: "Popularity", slug: "-metacritic" },
  { id: Date.now(), name: "Average rating", slug: "-rating" },
];

function SortSelector() {
  const mySort = useStore(s=> s.gameQuery.sort);
  const onHandelSort = useStore(s=> s.onUpdateSort)
  return (
    <>
      <DropDownStructure
        mySelected={mySort!}
        options={sort}
        onSelect={(value) => onHandelSort(value)}
        placeholder="Order by : "
        isPlaceHolderStable={true}
      />
    </>
  );
}

export default SortSelector;
