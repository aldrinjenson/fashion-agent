import React from "react";

interface FashionItemsComponentProps {
  itemList: Array<{
    title: string;
    img: string;
    brand: string;
    price: number;
  }>;
}

function FashionItemsComponent({ itemList = [] }: FashionItemsComponentProps) {
  return (
    <div className="flex gap-8 py-4">
      {itemList.map((item) => (
        <div key={item.title}>
          <img
            className="h-auto my-4 w-full rounded-lg object-cover transition-all hover:scale-105 aspect-[3/4]"
            src={item.img}
            alt={item.title}
          />
          <h2 className="text-xl font-bold">{item.title}</h2>
          <p className="text-gray-500 font-bold"> {item.brand}</p>
          <p className="text-gray-500">$ {item.price}</p>
        </div>
      ))}
    </div>
  );
}

export { FashionItemsComponent };
