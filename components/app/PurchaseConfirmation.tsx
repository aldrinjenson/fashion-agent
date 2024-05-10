import React from "react";
import { vapi } from "../../lib/vapi.sdk";
import { MessageTypeEnum } from "../../lib/types/conversation.type";

interface PurchaseConfirmationProps {
  type: "confirm" | "purchase";
  item: {
    description: string;
    title: string;
    img: string;
    brand: string;
    price: number;
  };
  params: any;
}

function PurchaseConfirmation({
  type = "confirm",
  item,
  params = {},
}: PurchaseConfirmationProps) {
  const confirmPurchase = () => {
    vapi.send({
      type: MessageTypeEnum.ADD_MESSAGE,
      message: {
        role: "user",
        content: `Looks good to me. Let's go ahead.`,
      },
    });
  };

  return (
    <div className={`bg-slate-100 rounded-xl`}>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap -mx-4">
          <div className="w-full lg:w-1/2 px-4 mb-8 lg:mb-0">
            <img
              className="w-full rounded-lg shadow-lg"
              src={item.img}
              alt="Fashion Item Image"
              width={200}
            />
          </div>
          <div className="w-full lg:w-1/2 px-4">
            <h1 className="text-3xl font-bold mb-4">{item.title}</h1>

            {type === "purchase" ? (
              <p className="bg-green-500 text-white rounded-md w-full px-4 py-3 mb-6">
                Your purchase has been confirmed successfully.
              </p>
            ) : null}
            <p className="text-lg mb-6">{item.description}</p>
            <div className="mb-6">
              <p className="text-xl font-bold mb-2">Price:</p>
              <p className="text-lg">${item.price}</p>
            </div>
            {type === "confirm" ? (
              <button
                onClick={confirmPurchase}
                className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                type="button"
              >
                Confirm Purchase
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export { PurchaseConfirmation };
