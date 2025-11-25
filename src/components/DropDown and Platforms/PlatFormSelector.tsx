import usePlatform from "../../hooks/usePlatform";
import useStore from "../../Store";
import DropDownStructure from "./DropDownStructure";


function PlatFormSelector() {
  const { data: platforms } = usePlatform();
  const onSelectedPlatform = useStore(s=> s.onUpdatePlatform);
  const myPlatform = useStore(s=> s.gameQuery.platform)

  return (
    <>
      <DropDownStructure
        options={platforms.results}
        onSelect={(value) => onSelectedPlatform(value)}
        placeholder="Platform"
        mySelected={myPlatform !}
      />
    </>
  );
}

export default PlatFormSelector;
