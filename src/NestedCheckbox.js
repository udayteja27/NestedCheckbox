import React, { useState } from "react";

const NestedCheckbox = () => {
  const [checkedItems, setCheckedItems] = useState({
    selectAll: false,
    fruits: false,
    vegetables: false,
    apple: false,
    banana: false,
    carrot: false,
    spinach: false,
  });

  const handleChange = (key) => {
    let newChecked = { ...checkedItems };

    // Select All
    if (key === "selectAll") {
      const value = !checkedItems.selectAll;
      newChecked = Object.keys(newChecked).reduce((acc, k) => {
        acc[k] = value;
        return acc;
      }, {});
    }

    // Fruits
    else if (key === "fruits") {
      const value = !checkedItems.fruits;
      newChecked.fruits = value;
      newChecked.apple = value;
      newChecked.banana = value;
    }

    // Vegetables
    else if (key === "vegetables") {
      const value = !checkedItems.vegetables;
      newChecked.vegetables = value;
      newChecked.carrot = value;
      newChecked.spinach = value;
    }

    // Individual Items
    else {
      newChecked[key] = !checkedItems[key];
      // Update parent states
      newChecked.fruits = newChecked.apple && newChecked.banana;
      newChecked.vegetables = newChecked.carrot && newChecked.spinach;
    }

    // Update Select All
    newChecked.selectAll =
      newChecked.fruits &&
      newChecked.vegetables &&
      newChecked.apple &&
      newChecked.banana &&
      newChecked.carrot &&
      newChecked.spinach;

    setCheckedItems(newChecked);
  };

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={checkedItems.selectAll}
          onChange={() => handleChange("selectAll")}
        />
        Select All
      </label>

      <div style={{ marginLeft: 20 }}>
        <label>
          <input
            type="checkbox"
            checked={checkedItems.fruits}
            onChange={() => handleChange("fruits")}
          />
          Fruits
        </label>
        <div style={{ marginLeft: 20 }}>
          <label>
            <input
              type="checkbox"
              checked={checkedItems.apple}
              onChange={() => handleChange("apple")}
            />
            Apple
          </label>
          <label>
            <input
              type="checkbox"
              checked={checkedItems.banana}
              onChange={() => handleChange("banana")}
            />
            Banana
          </label>
        </div>

        <label>
          <input
            type="checkbox"
            checked={checkedItems.vegetables}
            onChange={() => handleChange("vegetables")}
          />
          Vegetables
        </label>
        <div style={{ marginLeft: 20 }}>
          <label>
            <input
              type="checkbox"
              checked={checkedItems.carrot}
              onChange={() => handleChange("carrot")}
            />
            Carrot
          </label>
          <label>
            <input
              type="checkbox"
              checked={checkedItems.spinach}
              onChange={() => handleChange("spinach")}
            />
            Spinach
          </label>
        </div>
      </div>
    </div>
  );
};

export default NestedCheckbox;
