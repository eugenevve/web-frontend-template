import { z } from "zod";

export const validators = {
  required: (message = "Required field") => z.string().min(1, message),
  email: (message = "Invalid email") => z.string().email(message),
  password: (min = 8, message = `Minimum ${min} characters`) => z.string().min(min, message),
  phone: (message = "Invalid phone number") => z.string().regex(/^\+?[0-9\s()-]+$/, message),
};
