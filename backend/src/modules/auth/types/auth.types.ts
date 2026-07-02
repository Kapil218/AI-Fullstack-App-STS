import type { z } from "zod";
import type { loginBodySchema } from "../validators/auth.validators.js";

export type LoginBody = z.infer<typeof loginBodySchema>;
