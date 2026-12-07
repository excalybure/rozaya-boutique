export const COLLECTOR_OFFER = {
  listName: "The Collector's List",
  shortDiscount: "10%",
  discountPhrase: "10% off",
  successMessage:
    "Thank you — please check your inbox for your welcome note and 10% first-purchase code.",
} as const;

export const COLLECTOR_STORAGE_KEY = "rozaya_collector_list_status";
export const COLLECTOR_SUBSCRIBED_EVENT = "rozaya:collector-subscribed";

export type CollectorSignupSource = "footer" | "sold-product" | "slide-in";
