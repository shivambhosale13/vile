import { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

export default function CustomDropdown({
  placeholder = "Select...",
  value = "",
  defaultValue = "",
  options = [],
  onChange,
  className = "",
  ariaLabel = "Dropdown"
}) {
  const [open, setOpen] = useState(false);
  const [internalSelected, setInternalSelected] = useState(defaultValue);
  const dropdownRef = useRef(null);

  const selectedValue = value !== undefined && value !== "" ? value : internalSelected;

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  function handleSelect(option) {
    const val = typeof option === "object" ? option.value : option;
    setInternalSelected(val);
    if (onChange) {
      onChange(val);
    }
    setOpen(false);
  }

  const displayLabel = () => {
    if (!selectedValue) return placeholder;
    const matched = options.find((opt) => (typeof opt === "object" ? opt.value === selectedValue : opt === selectedValue));
    if (matched && typeof matched === "object") return matched.label;
    return selectedValue || placeholder;
  };

  return (
    <div className={`custom-dropdown-container ${className}`} ref={dropdownRef}>
      <button
        type="button"
        className={`custom-dropdown-trigger ${open ? "is-open" : ""} ${selectedValue ? "has-value" : ""}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
      >
        <span className="dropdown-label">{displayLabel()}</span>
        <FontAwesomeIcon
          icon={faChevronDown}
          className={`dropdown-chevron ${open ? "rotated" : ""}`}
        />
      </button>

      {open && (
        <div className="custom-dropdown-menu animate-fade-in" role="listbox">
          {options.map((opt) => {
            const optVal = typeof opt === "object" ? opt.value : opt;
            const optLabel = typeof opt === "object" ? opt.label : opt;
            const optSub = typeof opt === "object" ? opt.subtext : null;
            const isSelected = selectedValue === optVal;

            return (
              <div
                key={optVal}
                role="option"
                aria-selected={isSelected}
                className={`custom-dropdown-item ${isSelected ? "is-selected" : ""}`}
                onClick={() => handleSelect(opt)}
              >
                <div className="item-text">
                  <span className="item-title">{optLabel}</span>
                  {optSub && <span className="item-subtext">{optSub}</span>}
                </div>
                {isSelected && <span className="item-check">✓</span>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
