import React from "react";

function Dropdown({ products = [] }) {
  const categories = products
    .map((item) => item.category)
    .filter((category, index, self) => self.indexOf(category) === index);

  return (
    <div className="dropdown dropdown-bottom dropdown-end">
      <div tabIndex={0} role="button" className="btn m-1">
        Category
      </div>
      <ul
        tabIndex={0}
        className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
      >
        {categories.map((category, index) => (
          <li key={index}>
            <a>{category}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dropdown;
