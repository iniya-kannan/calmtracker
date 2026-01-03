import { Router } from "express";
import { getDb } from "./db";
import { wellnessProducts } from "../shared/schema";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const db = getDb();
    const products = await db
      .select()
      .from(wellnessProducts)
      .where(eq(wellnessProducts.isActive, true));

    res.json(products);
  } catch (error) {
    console.error("Failed to fetch wellness products:", error);
    res.status(500).json({ message: "Failed to fetch wellness products" });
  }
});

export default router;