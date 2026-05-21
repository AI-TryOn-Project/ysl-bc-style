import type { CategoryItem, LookItem, ProductItem, PromptState } from "@/types";

export const HERO_VIDEO =
  "https://media.brunellocucinelli.com/brunellocucinelli-dynamic/video/upload/h_1436/if_ar_lt_1:1/c_fill,w_2554,h_1436,e_blur:2000/l_video:Solomei-night,c_pad,h_1149/fl_layer_apply/if_else,c_fill,h_1436/if_end/e_boomerang/f_mp4/Solomei-night?_a=DATAiZAAZAA0#t=0.001";

export const IMMERSIVE_IMAGE =
  "https://media.brunellocucinelli.com/brunellocucinelli-dynamic/image/upload/f_auto/q_80/c_fill,g_auto,h_2160,w_3840/250630_14_448_yy3e53?_a=DATAiZAAZAA0";

export const CAMPAIGN_IMAGE =
  "https://media.brunellocucinelli.com/brunellocucinelli-dynamic/image/upload/f_auto/q_80/c_fill,g_auto,h_2160,w_3840/251209_BRUNELLO_BUCHAREST_COQUILLAGE_05_14575?_a=DATAiZAAZAA0";

export const CATEGORIES: CategoryItem[] = [
  {
    title: "Women",
    img: "https://media.brunellocucinelli.com/brunellocucinelli-dynamic/image/upload/f_auto/q_80/c_fill,g_auto,h_700,w_560/251209_BRUNELLO_BUCHAREST_ACQUA_07_10566?_a=DATAiZAAZAA0",
    skus: ["261WOUTFITCS20_E", "261MH5307547C600_F"],
  },
  {
    title: "Men",
    img: "https://media.brunellocucinelli.com/brunellocucinelli-dynamic/image/upload/f_auto/q_80/c_fill,g_auto,h_700,w_560/251209_BRUNELLO_BUCHAREST_ACQUA_04_9355?_a=DATAiZAAZAA0",
    skus: ["261M0CBR7593C3999_F", "261MD4557BTCC001_F"],
  },
  {
    title: "Eyewear",
    img: "https://media.brunellocucinelli.com/brunellocucinelli-dynamic/image/upload/f_auto/q_80/c_fill,g_auto,h_700,w_560/BC_EYEWEART_PE26_CAMPAIGN_SHOT_26_6136?_a=DATAiZAAZAA0",
    skus: ["BC-EYE-26", "BC-LENS-6136"],
  },
  {
    title: "Kids",
    img: "https://media.brunellocucinelli.com/brunellocucinelli-dynamic/image/upload/f_auto/q_80/c_fill,g_auto,h_700,w_560/GRUPPONE_PRIMAESECONDAUSCITA_H4?_a=DATAiZAAZAA0",
    skus: ["KIDS-H4", "SS26-KNIT"],
  },
  {
    title: "Lifestyle",
    img: "https://media.brunellocucinelli.com/brunellocucinelli-dynamic/image/upload/f_auto/q_80/c_fill,g_auto,h_700,w_560/BcSS260125?_a=DATAiZAAZAA0",
    skus: ["HOME-SS26", "LIFE-0125"],
  },
  {
    title: "Fragrances",
    img: "https://media.brunellocucinelli.com/brunellocucinelli-dynamic/image/upload/f_auto/q_80/c_fill,g_auto,h_700,w_560/2025-09-17-BC-GIFT-SHOT-42-054?_a=DATAiZAAZAA0",
    skus: ["FRAG-42", "GIFT-054"],
  },
];

export const LOOKS: LookItem[] = [
  "261WOUTFITCS20_E",
  "261WOUTFITCS3_E",
  "261WOUTFITSPORTCLUB03_E",
  "261WOUTFITCS18_E",
  "261WOUTFITCS4_E",
  "261WOUTFITCS76_E",
  "261WOUTFITSPRING18S_E",
  "261WOUTFITCS367_E",
  "261WOUTFITEXTRA8C_E",
  "261WOUTFITCS397_E",
  "261WOUTFITCS418_E",
  "261WOUTFITCS79_E",
].map((id) => ({
  title: "Discover the look",
  sku: id,
  img: `https://media.brunellocucinelli.com/brunellocucinelli-dynamic/image/upload/f_auto/q_80/c_fill,g_auto,h_1376,w_1100/${id}?_a=DATAiZAAZAA0`,
}));

export const PRODUCTS: ProductItem[] = [
  ["Satin blazer with monili", "261MH5307547C600_F"],
  ["Dazzling Embroidery blazer", "261MF9407500C8909_F"],
  ["Blazer with dazzling net embroidery", "261M0CBR7593C3999_F"],
  ["Cashmere blazer", "261MD4557BTCC001_F"],
  ["Striped knit blazer", "261M019T7793CIX07_F"],
  ["Couture twill blazer", "261MB1177167C1177_F"],
].map(([title, id]) => ({
  title,
  sku: id,
  img: `https://media.brunellocucinelli.com/brunellocucinelli-dynamic/image/upload/f_auto/q_80/c_fill,g_auto,h_1376,w_1100/${id}?_a=DATAiZAAZAA0`,
}));

export const PROMPT_STATES: PromptState[] = [
  {
    eyebrow: "Welcome journey",
    value: "What should I see first?",
    chips: ["Solomei", "New season", "Quiet luxury"],
  },
  {
    eyebrow: "Boutique guide",
    value: "Show me refined women and men collections",
    chips: ["Women", "Men", "SS26"],
  },
  {
    eyebrow: "Look discovery",
    value: "Find complete looks with soft tailoring",
    chips: ["261WOUTFITCS20_E", "261WOUTFITCS3_E"],
  },
  {
    eyebrow: "Mood filter",
    value: "Give me gentle evening pieces with warm textures",
    chips: ["Cashmere", "Evening", "Harmony"],
  },
  {
    eyebrow: "Moodboard",
    value: "Build a moodboard around this silhouette",
    chips: ["261WOUTFITCS367_E", "261MH5307547C600_F"],
  },
  {
    eyebrow: "SKU curation",
    value: "Compare blazer SKUs and save the best two",
    chips: ["261MH5307547C600_F", "261MF9407500C8909_F", "261MD4557BTCC001_F"],
  },
  {
    eyebrow: "Prompt suggestions",
    value: "Generate a personal shopping path for me",
    chips: ["Spring evening", "Muted hue", "Natural fiber"],
  },
];

export const SUGGESTIONS = [
  "Discover serene spring evenings with relaxed tailoring and muted hues",
  "Explore lightweight knits crafted from premium natural fibers",
  "Find accessories to complement SKU 261MH5307547C600_F",
];
