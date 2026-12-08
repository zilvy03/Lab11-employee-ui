import React, { useState } from 'react';

interface ListGroupProps {
  heading: string;
  items: string[];
  initialIndex?: number;
  onItemClick?: (item: string) => void;
}

const ListGroup: React.FC<ListGroupProps> = ({
  heading,
  items,
  initialIndex,
  onItemClick,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(
    initialIndex ?? null
  );

  const handleClick = (
    event: React.MouseEvent<HTMLLIElement>,
    index: number,
    item: string
  ) => {
    console.log(`Item index: ${index}`, event);
    setSelectedIndex(index);
    onItemClick?.(item);
  };

  return (
    <>
      <h3>{heading}</h3>
      {items.length === 0 ? (
        <p>No items available.</p>
      ) : (
        <ul className="list-group">
          {items.map((item, index) => (
            <li
              key={item}
              className={`list-group-item ${
                selectedIndex === index ? 'active' : ''
              }`}
              onClick={(e) => handleClick(e, index, item)}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default ListGroup;