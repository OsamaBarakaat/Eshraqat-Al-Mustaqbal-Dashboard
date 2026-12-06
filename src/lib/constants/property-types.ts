export interface PropertyTypeOption {
  value: string;
  label: string;
  category: "RESIDENTIAL" | "COMMERCIAL" | "MIXED_USE" | "AGRICULTURAL";
}

export const RESIDENTIAL_PROPERTY_TYPES: PropertyTypeOption[] = [
  { value: "APARTMENT", label: "شقة", category: "RESIDENTIAL" },
  { value: "VILLA", label: "فيلا", category: "RESIDENTIAL" },
  { value: "PALACE", label: "قصر", category: "RESIDENTIAL" },
  { value: "FLOOR", label: "دور مستقل", category: "RESIDENTIAL" },
  { value: "GROUND_FLOOR", label: "دور أرضي", category: "RESIDENTIAL" },
  { value: "UPPER_FLOOR", label: "دور علوي", category: "RESIDENTIAL" },
  { value: "STUDIO", label: "غرفة / استوديو", category: "RESIDENTIAL" },
  { value: "PENTHOUSE", label: "ملحق / روف", category: "RESIDENTIAL" },
  { value: "DUPLEX", label: "دوبلكس", category: "RESIDENTIAL" },
  { value: "TOWNHOUSE", label: "تاون هاوس", category: "RESIDENTIAL" },
  { value: "BUILDING", label: "عمارة سكنية", category: "RESIDENTIAL" },
  { value: "CHALET", label: "شاليه / استراحة", category: "RESIDENTIAL" },
];

export const COMMERCIAL_PROPERTY_TYPES: PropertyTypeOption[] = [
  { value: "OFFICE", label: "مكتب / مكتب إداري", category: "COMMERCIAL" },
  { value: "SHOP", label: "محل / معرض", category: "COMMERCIAL" },
  { value: "WAREHOUSE", label: "مستودع / مخزن", category: "COMMERCIAL" },
  { value: "WORKSHOP", label: "ورشة / مصنع", category: "COMMERCIAL" },
  { value: "KIOSK", label: "كشك / بوث / مساحة", category: "COMMERCIAL" },
  { value: "COMMERCIAL_BUILDING", label: "عمارة تجارية", category: "COMMERCIAL" },
  { value: "COMMERCIAL_TOWER", label: "برج تجاري / إداري", category: "COMMERCIAL" },
  { value: "COMMERCIAL_CENTER", label: "مجمع تجاري / مركز تسوق", category: "COMMERCIAL" },
  { value: "HOTEL", label: "فندق / شقق فندقية", category: "COMMERCIAL" },
  { value: "EVENT_HALL", label: "صالة مناسبات / فعاليات", category: "COMMERCIAL" },
];

export const MIXED_USE_PROPERTY_TYPES: PropertyTypeOption[] = [
  { value: "MIXED_BUILDING", label: "عمارة مختلطة (سكني وتجاري)", category: "MIXED_USE" },
  { value: "MIXED_TOWER", label: "برج متعدد الاستخدامات", category: "MIXED_USE" },
  { value: "MIXED_COMPLEX", label: "مجمع سكني تجاري", category: "MIXED_USE" },
  { value: "MIXED_LAND", label: "أرض متعددة الاستخدامات", category: "MIXED_USE" },
];

export const AGRICULTURAL_PROPERTY_TYPES: PropertyTypeOption[] = [
  { value: "LAND", label: "أرض / قطعة أرض", category: "AGRICULTURAL" },
  { value: "FARM", label: "مزرعة", category: "AGRICULTURAL" },
  { value: "AGRICULTURAL_LAND", label: "أرض زراعية / استصلاح", category: "AGRICULTURAL" },
  { value: "RURAL_RETREAT", label: "استراحة ريفية", category: "AGRICULTURAL" },
];

export const ALL_PROPERTY_TYPES: PropertyTypeOption[] = [
  ...RESIDENTIAL_PROPERTY_TYPES,
  ...COMMERCIAL_PROPERTY_TYPES,
  ...MIXED_USE_PROPERTY_TYPES,
  ...AGRICULTURAL_PROPERTY_TYPES,
];

export function getPropertyTypesByCategory(category: string): PropertyTypeOption[] {
  switch (category) {
    case "RESIDENTIAL":
      return RESIDENTIAL_PROPERTY_TYPES;
    case "COMMERCIAL":
      return COMMERCIAL_PROPERTY_TYPES;
    case "MIXED_USE":
      return MIXED_USE_PROPERTY_TYPES;
    case "AGRICULTURAL":
      return AGRICULTURAL_PROPERTY_TYPES;
    default:
      return ALL_PROPERTY_TYPES;
  }
}

export function getPropertyTypeLabel(typeCodeOrLabel?: string | null): string {
  if (!typeCodeOrLabel) return "غير محدد";
  const found = ALL_PROPERTY_TYPES.find(
    (t) => t.value === typeCodeOrLabel || t.label === typeCodeOrLabel
  );
  return found ? found.label : typeCodeOrLabel;
}

export const PROPERTY_CATEGORY_OPTIONS = [
  { value: "RESIDENTIAL", label: "سكني" },
  { value: "COMMERCIAL", label: "تجاري وإداري" },
  { value: "MIXED_USE", label: "عقار مختلط" },
  { value: "AGRICULTURAL", label: "أراضي وزراعي" },
];

export interface AdaptiveSpecConfig {
  mode: "RESIDENTIAL" | "COMMERCIAL" | "AGRICULTURAL";
  showBedrooms?: boolean;
  showBathrooms?: boolean;
  showLivingRooms?: boolean;
  showFloor?: boolean;
  showTotalFloors?: boolean;
  showFurnishing?: boolean;
  showCommercialCategory?: boolean;
  showSuitableActivity?: boolean;
  showRoomsCount?: boolean;
  roomsCountLabel?: string;
  showLandClassification?: boolean;
  showWaterFields?: boolean;
}

const STANDALONE_RESIDENTIAL_TYPES = new Set(["VILLA", "PALACE", "TOWNHOUSE", "CHALET"]);
const MULTI_UNIT_COMMERCIAL_TYPES = new Set([
  "COMMERCIAL_BUILDING",
  "COMMERCIAL_TOWER",
  "COMMERCIAL_CENTER",
  "HOTEL",
  "MIXED_BUILDING",
  "MIXED_TOWER",
  "MIXED_COMPLEX",
]);
const NO_ROOMS_COMMERCIAL_TYPES = new Set(["WAREHOUSE", "WORKSHOP", "KIOSK"]);

export function getAdaptiveSpecConfig(category: string, type?: string): AdaptiveSpecConfig {
  const t = (type || "").toUpperCase();

  if (category === "RESIDENTIAL") {
    if (t === "BUILDING") {
      return {
        mode: "RESIDENTIAL",
        showTotalFloors: true,
      };
    }
    return {
      mode: "RESIDENTIAL",
      showBedrooms: true,
      showBathrooms: true,
      showLivingRooms: true,
      showFloor: !STANDALONE_RESIDENTIAL_TYPES.has(t),
      showTotalFloors: true,
      showFurnishing: true,
    };
  }

  if (category === "COMMERCIAL") {
    return {
      mode: "COMMERCIAL",
      showCommercialCategory: true,
      showSuitableActivity: true,
      showRoomsCount: !NO_ROOMS_COMMERCIAL_TYPES.has(t),
      roomsCountLabel: MULTI_UNIT_COMMERCIAL_TYPES.has(t)
        ? "عدد الوحدات / المكاتب"
        : "عدد المكاتب أو القاعات",
    };
  }

  if (category === "MIXED_USE") {
    if (t === "MIXED_LAND") {
      return {
        mode: "AGRICULTURAL",
        showLandClassification: true,
        showWaterFields: false,
      };
    }
    return {
      mode: "COMMERCIAL",
      showCommercialCategory: true,
      showSuitableActivity: true,
      showRoomsCount: true,
      roomsCountLabel: "عدد الوحدات (سكنية / تجارية)",
    };
  }

  // AGRICULTURAL / LAND
  return {
    mode: "AGRICULTURAL",
    showLandClassification: true,
    showWaterFields: t !== "LAND",
  };
}
