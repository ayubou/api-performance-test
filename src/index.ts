import * as dotenv from "dotenv";
import { VU } from "./vu/VU";
import { type VuType, isVuType } from "./vu/types/vu";

const mode = process.env.INDEX_MODE ?? "default";
dotenv.config();

const vu = new VU(
  isVuType(process.env.VU_MODE) ? (Number(process.env.VU_MODE) as VuType) : 1,
  process.env.M_CODE ?? ""
);
if (mode === "create") vu.createVuCsv();
