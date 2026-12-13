import { Request, Response } from "express";
import { resolveR2Folder, uploadObjectToR2 } from "../config/r2.js";

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "image/svg+xml"];

function getRequestedFolder(req: Request) {
  return resolveR2Folder(req.query.folder ?? req.body?.folder);
}

export const uploadImage = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image file provided." });
    }

    const { buffer, originalname, mimetype } = req.file;

    if (!ALLOWED_MIME_TYPES.includes(mimetype)) {
      return res.status(400).json({
        message: "Invalid file type. Only JPEG, PNG, WEBP, GIF, AVIF, and SVG images are allowed.",
      });
    }

    const folder = getRequestedFolder(req);
    const result = await uploadObjectToR2(buffer, originalname, mimetype, folder);

    return res.status(200).json({
      message: `Image uploaded successfully to Cloudflare R2 (${result.folder}/)`,
      url: result.url,
      key: result.key,
      folder: result.folder,
    });
  } catch (error) {
    console.error("Cloudflare R2 Upload Error:", error);
    return res.status(500).json({
      message: "Failed to upload image to Cloudflare R2.",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

export const uploadMultipleImages = async (req: Request, res: Response) => {
  try {
    const files = req.files as Express.Multer.File[];
    if (!files || files.length === 0) {
      return res.status(400).json({ message: "No image files provided." });
    }

    const folder = getRequestedFolder(req);
    const results: Array<{ originalName: string; url: string; key: string; folder: string }> = [];

    for (const file of files) {
      if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) continue;
      const uploaded = await uploadObjectToR2(file.buffer, file.originalname, file.mimetype, folder);
      results.push({
        originalName: file.originalname,
        url: uploaded.url,
        key: uploaded.key,
        folder: uploaded.folder,
      });
    }

    return res.status(200).json({
      message: `Uploaded ${results.length} images successfully to ${folder}/`,
      folder,
      images: results,
    });
  } catch (error) {
    console.error("Bulk Upload Error:", error);
    return res.status(500).json({
      message: "Failed to upload multiple images to Cloudflare R2.",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
