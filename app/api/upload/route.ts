
import { NextRequest, NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

// This example must run in the Node.js runtime.
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    // TODO: Verify that the current user is an admin.
    // Do not expose an unauthenticated upload endpoint.

    const formData = await request.formData();
    const file = formData.get("image");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { message: "Image is required" },
        { status: 400 }
      );
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { message: "Only JPG, PNG and WebP images are allowed" },
        { status: 400 }
      );
    }

    const MAX_SIZE = 4 * 1024 * 1024;

    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { message: "Image must be smaller than 4MB" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadResult = await new Promise<any>(
      (resolve, reject) => {
        cloudinary.uploader.upload_stream(
          {
            folder: "restaurant-app/products",
            resource_type: "image",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        ).end(buffer);
      }
    );

    return NextResponse.json(
      {
        message: "Image uploaded successfully",
        imageUrl: uploadResult.secure_url,
        publicId: uploadResult.public_id,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Image upload error:", error);

    return NextResponse.json(
      { message: "Image upload failed" },
      { status: 500 }
    );
  }
}
