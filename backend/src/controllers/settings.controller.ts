import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

const DEFAULT_STORE_SETTINGS = {
  brandName: "Dhanalaxmi Jewellers",
  announcement: "Free insured delivery · BIS Hallmarked 925 · Lifetime polish",
  supportPhone: "+91 98765 43210",
  supportEmail: "care@dhanalaxmijewelers.com",
  codFee: 100,
  freeShippingAbove: 0,
  popularCategories: ["earrings", "bracelets", "chains", "kada", "payal", "rings"],
  homeCategoryOrder: ["earrings", "bracelets", "chains", "kada", "payal", "rings", "pendants"],
};

const STORE_SETTING_KEYS = [
  "store_brandName",
  "store_announcement",
  "store_supportPhone",
  "store_supportEmail",
  "store_codFee",
  "store_freeShippingAbove",
  "store_popularCategories",
  "store_homeCategoryOrder",
] as const;

export const getSilverRate = async (req: Request, res: Response) => {
  try {
    const setting = await prisma.systemSetting.findUnique({
      where: { key: "silverRate" },
    });
    
    // Default to 100 Rs/g if not set
    const rate = setting ? Number(setting.value) : 100;
    
    return res.json({ silverRate: rate });
  } catch (error) {
    console.error("getSilverRate Error:", error);
    return res.status(500).json({ message: "Failed to fetch silver rate." });
  }
};

export const updateSilverRate = async (req: Request, res: Response) => {
  try {
    const { rate } = req.body;
    
    if (!rate || isNaN(Number(rate))) {
      return res.status(400).json({ message: "Valid silver rate is required." });
    }

    await prisma.systemSetting.upsert({
      where: { key: "silverRate" },
      update: { value: String(rate) },
      create: { key: "silverRate", value: String(rate) },
    });

    return res.json({ message: "Silver rate updated successfully.", silverRate: Number(rate) });
  } catch (error) {
    console.error("updateSilverRate Error:", error);
    return res.status(500).json({ message: "Failed to update silver rate." });
  }
};

function parseStringArray(raw: string | undefined, fallback: string[]): string[] {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : fallback;
  } catch {
    return fallback;
  }
}

export const getStoreSettings = async (_req: Request, res: Response) => {
  try {
    const rows = await prisma.systemSetting.findMany({
      where: { key: { in: [...STORE_SETTING_KEYS] } },
    });
    const map = new Map(rows.map((r) => [r.key, r.value]));

    const settings = {
      brandName: map.get("store_brandName") ?? DEFAULT_STORE_SETTINGS.brandName,
      announcement: map.get("store_announcement") ?? DEFAULT_STORE_SETTINGS.announcement,
      supportPhone: map.get("store_supportPhone") ?? DEFAULT_STORE_SETTINGS.supportPhone,
      supportEmail: map.get("store_supportEmail") ?? DEFAULT_STORE_SETTINGS.supportEmail,
      codFee: map.has("store_codFee") ? Number(map.get("store_codFee")) : DEFAULT_STORE_SETTINGS.codFee,
      freeShippingAbove: map.has("store_freeShippingAbove")
        ? Number(map.get("store_freeShippingAbove"))
        : DEFAULT_STORE_SETTINGS.freeShippingAbove,
      popularCategories: parseStringArray(
        map.get("store_popularCategories"),
        DEFAULT_STORE_SETTINGS.popularCategories
      ),
      homeCategoryOrder: parseStringArray(
        map.get("store_homeCategoryOrder"),
        DEFAULT_STORE_SETTINGS.homeCategoryOrder
      ),
    };

    return res.json({ settings });
  } catch (error) {
    console.error("getStoreSettings Error:", error);
    return res.status(500).json({ message: "Failed to fetch store settings." });
  }
};

export const updateStoreSettings = async (req: Request, res: Response) => {
  try {
    const body = req.body ?? {};
    const entries: Array<[string, string]> = [];

    if (typeof body.brandName === "string") entries.push(["store_brandName", body.brandName.trim()]);
    if (typeof body.announcement === "string") entries.push(["store_announcement", body.announcement.trim()]);
    if (typeof body.supportPhone === "string") entries.push(["store_supportPhone", body.supportPhone.trim()]);
    if (typeof body.supportEmail === "string") entries.push(["store_supportEmail", body.supportEmail.trim()]);
    if (body.codFee !== undefined && !isNaN(Number(body.codFee))) {
      entries.push(["store_codFee", String(Math.max(0, Number(body.codFee)))]);
    }
    if (body.freeShippingAbove !== undefined && !isNaN(Number(body.freeShippingAbove))) {
      entries.push(["store_freeShippingAbove", String(Math.max(0, Number(body.freeShippingAbove)))]);
    }
    if (Array.isArray(body.popularCategories)) {
      entries.push(["store_popularCategories", JSON.stringify(body.popularCategories.map(String))]);
    }
    if (Array.isArray(body.homeCategoryOrder)) {
      entries.push(["store_homeCategoryOrder", JSON.stringify(body.homeCategoryOrder.map(String))]);
    }

    await prisma.$transaction(
      entries.map(([key, value]) =>
        prisma.systemSetting.upsert({
          where: { key },
          update: { value },
          create: { key, value },
        })
      )
    );

    return await getStoreSettings(req, res);
  } catch (error) {
    console.error("updateStoreSettings Error:", error);
    return res.status(500).json({ message: "Failed to update store settings." });
  }
};
