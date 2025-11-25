import { CSSProperties, useEffect, useRef, useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import styles from "./DropDownStructure.module.css";
import { PlatForms } from "../../hooks/usePlatform";

// General type for item values

// Prop types for the dropdown component
interface Props {
  options: PlatForms[]; // It can either be an array of strings or objects with label and value
  onSelect: (value: PlatForms) => void; // The callback when an item is selected
  placeholder?: string; // Placeholder text when no item is selected
  isPlaceHolderStable?: boolean; // Whether the placeholder is dynamic
  isPlaceHolderStableData?: string;
  mySelected: PlatForms | null;
}
const stylesOverflow: CSSProperties = {
  overflowY: "scroll",
  height: "28.5rem",
};

function DropDownStructure({
  options,
  onSelect,
  placeholder = "Select an option",
  isPlaceHolderStable = false,
  isPlaceHolderStableData,
  mySelected,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // const newText = options.find(plat=> {
  //   if(plat.id === myPlatform?.id) return plat
  // })

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleItemClick = (value: PlatForms) => {
    onSelect(value);
    setIsOpen(false);
  };

  const handleOutsideClick = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <div className={styles.container} ref={dropdownRef}>
      <button
        className={`${styles.btn} ${isOpen ? styles.btnActive : ""}`}
        onClick={toggleDropdown}
      >
        {mySelected?.name || "Platform"}
        <span>
          <FaChevronDown className={isOpen ? styles.rotateSVG : ""} />
        </span>
      </button>
      {isOpen && (
        <ul style={options.length > 7 ? stylesOverflow : {}}>
          {options.map((option, index) => (
            <li
              key={index}
              onClick={() => {
                handleItemClick(option);
              }}
            >
              {option.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DropDownStructure;
