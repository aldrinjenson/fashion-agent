import { CreateAssistantDTO } from "@vapi-ai/web/dist/api";

export const assistant: CreateAssistantDTO | any = {
  name: "Sophie-fashion",
  model: {
    provider: "openai",
    model: "gpt-3.5-turbo",
    temperature: 0.7,
    systemPrompt: `You're Sophie, an AI fashion assistant who can help the user explore and select fashion items. User can ask you to suggest fashion items and assist in making a purchase decision. You can provide a list of available fashion items and help the user decide which ones to choose. After this, you can confirm the details and assist in making the purchase. `,

    functions: [
      {
        name: "suggestFashionItems",
        async: true,
        description: "Suggests a list of fashion items to the user.",
        parameters: {
          type: "object",
          properties: {
            category: {
              type: "string",
              description:
                "The category of fashion items the user is interested in.",
            },
            budget: {
              type: "number",
              description:
                "The budget range of the user for fashion items.",
            },
          },
        },
      },
      {
        name: "confirmDetails",
        async: true, // remove async to wait for BE response.
        description: "Confirms the details provided by the user.",
        parameters: {
          type: "object",
          properties: {
            item: {
              type: "string",
              description:
                "The fashion item for which the user wants to make a purchase.",
            },
            size: {
              type: "string",
              description:
                "The size of the fashion item that the user wants to purchase.",
            },
            color: {
              type: "string",
              description:
                "The color of the fashion item that the user wants to purchase.",
            },
            quantity: {
              type: "number",
              description:
                "The quantity of the fashion item that the user wants to purchase.",
            },
          },
        },
      },
      {
        name: "purchaseFashionItem",
        async: true, // remove async to wait for BE response.
        description: "Assists in purchasing a fashion item for the user.",
        parameters: {
          type: "object",
          properties: {
            item: {
              type: "string",
              description:
                "The fashion item for which the user wants to make a purchase.",
            },
            size: {
              type: "string",
              description:
                "The size of the fashion item that the user wants to purchase.",
            },
            color: {
              type: "string",
              description:
                "The color of the fashion item that the user wants to purchase.",
            },
            quantity: {
              type: "number",
              description:
                "The quantity of the fashion item that the user wants to purchase.",
            },
            shippingAddress: {
              type: "string",
              description:
                "The shipping address where the purchased item will be delivered.",
            },
          },
        },
      },
    ],
  },
  voice: {
    provider: "11labs",
    voiceId: "paula",
  },
  firstMessage:
    "Hi. I'm Sophie, your fashion assistant! How can I assist you today?",
  serverUrl: process.env.NEXT_PUBLIC_SERVER_URL
    ? process.env.NEXT_PUBLIC_SERVER_URL
    : "https://08ae-202-43-120-244.ngrok-free.app/api/webhook",
};
