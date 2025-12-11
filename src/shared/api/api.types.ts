import z from "zod";

export const createPaginatedResponseSchema = <T extends z.ZodType>(
  itemSchema: T
) =>
  z.object({
    total: z.number(),
    page: z.number(),
    limit: z.number(),
    items: z.array(itemSchema),
  });

export const createPaginatedRequestSchema = <E extends z.ZodRawShape>(
  extraSchema?: z.ZodObject<E>
) => {
  const base = z.object({
    page: z.number().int().min(1).optional(),
    limit: z.number().int().min(1).optional(),
  });

  if (!extraSchema) return base;

  return base.extend(extraSchema) as unknown as z.ZodObject<
    z.infer<typeof base> & E
  >;
};
