import { z } from 'zod';

export const assetCategories = ['cash', 'savings', 'stock', 'real_estate', 'other'] as const;

export type AssetCategory = (typeof assetCategories)[number];

export const assetInputSchema = z.object({
  name: z.string().min(1, '이름을 입력해주세요'),
  category: z.enum(assetCategories),
  currentValue: z.coerce.number().min(0, '0 이상의 값을 입력해주세요'),
  currency: z.string().min(1).default('KRW'),
  notes: z.string().optional(),
  ownerId: z.string().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, 'Invalid UUID format'),
});

export type AssetInput = z.infer<typeof assetInputSchema>;
