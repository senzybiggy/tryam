import { ClothsyError, friendlyMessage } from "clothsy-ai";
import { clothsy } from "@/lib/clothsy";

export const maxDuration = 60;

const MAX_BYTES = 4 * 1024 * 1024;
const IMAGE_TYPES = ["image/jpeg", "image/png"];

function fail(message: string, status: number) {
  return Response.json({ message }, { status });
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

function errorResponse(error: unknown) {
  if (error instanceof ClothsyError) {
    return fail(friendlyMessage(error), error.status ?? 500);
  }
  return fail("Virtual try-on isn't available right now. Please try again later.", 500);
}

// POST: start a try-on with a shopper-uploaded garment ("Try Anything" mode).
// Form fields: photo (person file), garment (garment file), title, consent.
export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("Cross-site requests are not allowed.", 403);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("Please upload a photo to try this on.", 400);
  }

  if (form.get("consent") !== "true") {
    return fail("Consent is required before a try-on can run.", 400);
  }

  const photo = form.get("photo");
  const garment = form.get("garment");
  if (!(photo instanceof File) || !(garment instanceof File)) {
    return fail("Add both your photo and a photo of the garment.", 400);
  }
  for (const [label, file] of [["Your photo", photo], ["The garment photo", garment]] as const) {
    if (!IMAGE_TYPES.includes(file.type)) return fail(`${label} must be a JPEG or PNG image.`, 400);
    if (file.size > MAX_BYTES) return fail(`${label} is too large — 4 MB maximum.`, 400);
  }

  const rawTitle = String(form.get("title") ?? "").trim();
  const title = (rawTitle || "Garment").slice(0, 120);

  try {
    const client = clothsy();
    const [personImage, garmentImage] = await Promise.all([
      client.images.upload(new Uint8Array(await photo.arrayBuffer()), {
        filename: photo.name || "person.jpg",
        contentType: photo.type as "image/jpeg" | "image/png",
      }),
      client.images.upload(new Uint8Array(await garment.arrayBuffer()), {
        filename: garment.name || "garment.jpg",
        contentType: garment.type as "image/jpeg" | "image/png",
      }),
    ]);
    const tryon = await client.tryons.create({
      person: { imageId: personImage.id },
      garment: { imageId: garmentImage.id },
      title,
      consent: true,
    });
    return Response.json({ id: tryon.id });
  } catch (error) {
    return errorResponse(error);
  }
}

// GET ?id=<tryonId>: report the try-on's status.
export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return fail("Missing try-on id.", 400);
  try {
    const result = await clothsy().tryons.retrieve(id);
    return Response.json({
      status: result.status,
      resultUrl: result.resultUrl ?? null,
      message: result.message ?? null,
    });
  } catch (error) {
    return errorResponse(error);
  }
}
