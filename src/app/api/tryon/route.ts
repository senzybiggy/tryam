import { createTryOnRoute } from "clothsy-ai/next";
import { getGarment } from "@/lib/garments";

export const maxDuration = 60;

export const { POST, GET } = createTryOnRoute({
  // Runs on the server only. The browser sends a garment slug, never an
  // image URL, so shoppers cannot point a try-on at arbitrary images.
  // The API key stays in the CLOTHSY_API_KEY server environment variable.
  resolveProduct: (productId, request) => {
    const garment = getGarment(productId);
    if (!garment) return null;
    const imageUrl = new URL(garment.image, request.url).toString();
    return { imageUrl, title: garment.title };
  },
});
