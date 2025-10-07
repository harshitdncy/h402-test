import { h402NextMiddleware } from "@bit-gpt/h402-next";
import { imageGenerationPaymentRequirements } from "./paymentRequirements";

export const middleware = h402NextMiddleware({
    routes: {
      "/api/paywalled_route": {
        paymentRequirements: imageGenerationPaymentRequirements,
      },
    },
  });
  
  export const config = {
    matcher: ["/api/paywalled_route"],
  };