import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type FieldValues } from "react-hook-form";
import { z } from "zod";

export const useZodForm = <T extends z.ZodType<FieldValues, FieldValues>>(schema: T) => {
  return useForm<z.input<T>, unknown, z.output<T>>({
    resolver: zodResolver(schema),
  });
};
