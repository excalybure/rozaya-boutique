export const COLLECTOR_OFFER = {
  listName: "The Collector's List",
  shortDiscount: "20%",
  discountPhrase: "20% off",
  successMessage:
    "Thank you — please check your inbox for your welcome note and 20% first-purchase code.",
} as const;

export const COLLECTOR_STORAGE_KEY = "rozaya_collector_list_status";
export const COLLECTOR_SUBSCRIBED_EVENT = "rozaya:collector-subscribed";

export type CollectorSignupSource = "footer" | "sold-product" | "slide-in";
