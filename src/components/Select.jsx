import React, { useId } from "react";

const Select = React.forwardRef(
  ({ options = [], label, className = "", ...props }, ref) => {
    const id = useId();

    return (
      <>
        {label && (
          <label htmlFor={id} className={className}>
            {label}
          </label>
        )}
        <select {...props} id={id} className={className} ref={ref}>
          {options.length > 0 &&
            options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
        </select>
      </>
    );
  },
);

export default Select;
