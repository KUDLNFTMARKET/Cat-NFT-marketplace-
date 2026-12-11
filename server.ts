import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { z } from "zod";
import { pool } from "./db";

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.WEB_ORIGIN?.split(",") ?? ["http://localhost:3000"] }));
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => res.json({ ok: true, service: "cat-api", mode: "testnet-first" }));
app.get("/api/config", (_req, res) => res.json({
  paymentToken: "USDT", marketplaceFeeBps: 500,
  networks: ["bnb-testnet", "tron-nile"]
}));
app.get("/api/nfts", async (_req, res, next) => {
  try {
    if (!pool) return res.json({ items: [], note: "Database not configured; showing empty collection." });
    const result = await pool.query("SELECT id, name, description, image_uri, chain, token_id, created_at FROM nfts WHERE status = $1 ORDER BY created_at DESC LIMIT 50", ["published"]);
    res.json({ items: result.rows });
  } catch (e) { next(e); }
});
const nftSchema = z.object({
  name: z.string().min(1).max(100), description: z.string().max(2000).optional(),
  imageUri: z.string().url(), metadataUri: z.string().url(),
  chain: z.enum(["bnb-testnet", "tron-nile"]), creatorAddress: z.string().min(10).max(100)
});
app.post("/api/nfts/draft", async (req, res, next) => {
  try {
    const data = nftSchema.parse(req.body);
    if (!pool) return res.status(503).json({ error: "Database is not configured" });
    const result = await pool.query(
      "INSERT INTO nfts(name,description,image_uri,metadata_uri,chain,creator_address,status) VALUES($1,$2,$3,$4,$5,$6,'draft') RETURNING id",
      [data.name,data.description ?? null,data.imageUri,data.metadataUri,data.chain,data.creatorAddress]
    );
    res.status(201).json({ id: result.rows[0].id, status: "draft" });
  } catch (e) { next(e); }
});
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (err instanceof z.ZodError) return res.status(400).json({ error: "Invalid request", details: err.issues });
  console.error(err); return res.status(500).json({ error: "Internal server error" });
});
const port = Number(process.env.API_PORT || 4000);
app.listen(port, () => console.log(`CAT API listening on ${port}`));
