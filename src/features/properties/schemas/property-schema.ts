import { z } from "zod";

export const propertyFormSchema = z.object({
  title: z.string().min(5, "عنوان العقار يجب ألا يقل عن 5 أحرف"),
  code: z
    .string()
    .min(1, "العنوان الوطني للعقار مطلوب")
    .transform((val) => val.trim().toUpperCase())
    .refine(
      (val) => /^[A-Z]{4}\d{4}$/.test(val),
      "العنوان الوطني يجب أن يتكون إجبارياً من 4 أحرف إنجليزية و 4 أرقام (مثال: RRRD2929)"
    ),
  licenseNumber: z
    .string()
    .min(1, "رقم ترخيص الإعلان العقاري مطلوب وإجباري")
    .transform((val) => val.trim())
    .refine(
      (val) => /^\d{10}$/.test(val),
      "رقم ترخيص الإعلان العقاري يجب أن يتكون من 10 أرقام فقط لا يقل ولا يزيد (مثال: 7200123456)"
    ),
  shortDescription: z.string().min(10, "الوصف القصير يجب ألا يقل عن 10 أحرف"),
  fullDescription: z.string().optional().default(""),
  category: z.enum(["RESIDENTIAL", "COMMERCIAL", "AGRICULTURAL", "MIXED_USE"]),
  type: z.string().min(1, "نوع العقار مطلوب"),
  purpose: z.enum(["SALE", "RENT"]),
  status: z.enum(["PUBLISHED", "DRAFT", "ARCHIVED", "SOLD", "RENTED"]),

  // Pricing
  price: z.coerce.number().positive("السعر يجب أن يكون قيمة موجبة أكبر من صفر"),
  currency: z.string().default("ر.س"),
  hasDiscount: z.boolean().default(false).optional(),
  originalPrice: z.coerce.number().positive("السعر الأصلي يجب أن يكون قيمة موجبة").optional(),
  discountPercentage: z.coerce.number().min(1, "نسبة الخصم يجب أن تكون 1% على الأقل").max(99, "نسبة الخصم لا يمكن أن تتجاوز 99%").optional(),
  area: z.coerce.number().positive("المساحة يجب أن تكون قيمة موجبة أكبر من صفر"),
  areaUnit: z.enum(["م²", "فدان"]),
  maintenanceFee: z.coerce.number().optional(),

  // Location
  country: z.string().min(2, "اسم الدولة مطلوب"),
  province: z.string().optional(),
  city: z.string().min(2, "اسم المدينة مطلوب"),
  areaName: z.string().optional().default(""),
  streetAddress: z.string().optional(),
  googleMapsUrl: z.string().optional(),

  // Specs
  bedrooms: z.coerce.number().optional(),
  bathrooms: z.coerce.number().optional(),
  livingRooms: z.coerce.number().optional(),
  floor: z.coerce.number().optional(),
  totalFloors: z.coerce.number().optional(),
  furnishing: z.enum(["FURNISHED", "SEMI_FURNISHED", "UNFURNISHED"]).optional(),

  commercialCategory: z.string().optional(),
  suitableActivity: z.string().optional(),
  roomsCount: z.coerce.number().optional(),

  landClassification: z.string().optional(),
  waterAvailability: z.preprocess((val) => {
    if (typeof val === "boolean") return val;
    if (val === "true") return true;
    if (val === "false") return false;
    if (val === undefined || val === null || val === "") return undefined;
    return Boolean(val);
  }, z.boolean().optional()).optional(),
  waterSource: z.string().optional(),

  // Amenities
  amenities: z.array(z.string()).default([]),

  // Media
  primaryImageUrl: z.string().min(1, "صورة الغلاف الرئيسية مطلوبة"),

  // SEO
  seoTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  slug: z.string().min(3, "الرابط المخصص (Slug) مطلوب"),
});

export type PropertyFormValues = z.infer<typeof propertyFormSchema>;
