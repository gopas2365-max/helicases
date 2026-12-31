// server.ts
import "dotenv/config";
import express from "express";
import crypto from "crypto";
import fs from "fs";
import path from "path";

// src/data/catalog.ts
var CATALOG_ITEMS = [
  // =============================================
  // COMMON (20 - 110 $)
  // =============================================
  { id: "copper_ingot", name: "\u041C\u0435\u0434\u043D\u044B\u0439 \u0441\u043B\u0438\u0442\u043E\u043A", shortDesc: "\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B", rarity: "common", category: "material", price: 20, icon: "copper_ingot" },
  { id: "redstone_dust", name: "\u0420\u0435\u0434\u0441\u0442\u043E\u0443\u043D\u043E\u0432\u0430\u044F \u043F\u044B\u043B\u044C", shortDesc: "\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B \u0434\u043B\u044F \u043C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u043E\u0432", rarity: "common", category: "material", price: 25, icon: "redstone" },
  { id: "lapis_lazuli", name: "\u041B\u0430\u0437\u0443\u0440\u0438\u0442", shortDesc: "\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B \u0434\u043B\u044F \u0437\u0430\u0447\u0430\u0440\u043E\u0432\u0430\u043D\u0438\u0439", rarity: "common", category: "material", price: 28, icon: "lapis_lazuli" },
  { id: "stone_pickaxe", name: "\u041A\u0430\u043C\u0435\u043D\u043D\u0430\u044F \u043A\u0438\u0440\u043A\u0430", shortDesc: "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442", rarity: "common", category: "tool", price: 32, icon: "pickaxe_stone" },
  { id: "stone_sword", name: "\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u0435\u0447", shortDesc: "\u041E\u0440\u0443\u0436\u0438\u0435", rarity: "common", category: "weapon", price: 35, icon: "sword_stone" },
  { id: "nether_quartz", name: "\u041D\u0435\u0437\u0435\u0440-\u043A\u0432\u0430\u0440\u0446", shortDesc: "\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B", rarity: "common", category: "material", price: 38, icon: "quartz" },
  { id: "iron_ingot", name: "\u0416\u0435\u043B\u0435\u0437\u043D\u044B\u0439 \u0441\u043B\u0438\u0442\u043E\u043A", shortDesc: "\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B", rarity: "common", category: "material", price: 42, icon: "iron_ingot" },
  { id: "ender_pearl", name: "\u0416\u0435\u043C\u0447\u0443\u0433 \u041A\u0440\u0430\u044F", shortDesc: "\u0422\u0435\u043B\u0435\u043F\u043E\u0440\u0442\u0430\u0446\u0438\u044F", rarity: "common", category: "material", price: 45, icon: "ender_pearl" },
  { id: "gold_ingot", name: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0441\u043B\u0438\u0442\u043E\u043A", shortDesc: "\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B", rarity: "common", category: "material", price: 48, icon: "gold_ingot" },
  { id: "flint_and_steel", name: "\u041E\u0433\u043D\u0438\u0432\u043E", shortDesc: "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442", rarity: "common", category: "tool", price: 52, icon: "flint_and_steel" },
  { id: "amethyst_cluster", name: "\u041E\u0441\u043A\u043E\u043B\u043E\u043A \u0430\u043C\u0435\u0442\u0438\u0441\u0442\u0430", shortDesc: "\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B", rarity: "common", category: "material", price: 55, icon: "amethyst" },
  { id: "fishing_rod", name: "\u0423\u0434\u043E\u0447\u043A\u0430", shortDesc: "\u0412\u0435\u0437\u0443\u0447\u0438\u0439 \u0440\u044B\u0431\u0430\u043A I", rarity: "common", category: "tool", price: 60, icon: "fishing_rod" },
  { id: "emerald_gem", name: "\u0418\u0437\u0443\u043C\u0440\u0443\u0434", shortDesc: "\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B", rarity: "common", category: "material", price: 65, icon: "emerald" },
  { id: "iron_shovel", name: "\u0416\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u043B\u043E\u043F\u0430\u0442\u0430", shortDesc: "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442", rarity: "common", category: "tool", price: 68, icon: "shovel_iron" },
  { id: "obsidian_block", name: "\u041E\u0431\u0441\u0438\u0434\u0438\u0430\u043D", shortDesc: "\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0431\u043B\u043E\u043A", rarity: "common", category: "material", price: 72, icon: "obsidian" },
  { id: "iron_pickaxe", name: "\u0416\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u043A\u0438\u0440\u043A\u0430", shortDesc: "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442", rarity: "common", category: "tool", price: 75, icon: "pickaxe_iron" },
  { id: "iron_axe", name: "\u0416\u0435\u043B\u0435\u0437\u043D\u044B\u0439 \u0442\u043E\u043F\u043E\u0440", shortDesc: "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 \u0438 \u043E\u0440\u0443\u0436\u0438\u0435", rarity: "common", category: "tool", price: 80, icon: "axe_iron" },
  { id: "iron_sword", name: "\u0416\u0435\u043B\u0435\u0437\u043D\u044B\u0439 \u043C\u0435\u0447", shortDesc: "\u041E\u0441\u0442\u0440\u043E\u0442\u0430 I", rarity: "common", category: "weapon", price: 85, icon: "sword_iron" },
  { id: "iron_shield", name: "\u0429\u0438\u0442", shortDesc: "\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C III", rarity: "common", category: "armor", price: 95, icon: "shield" },
  { id: "spectral_arrow", name: "\u0421\u043F\u0435\u043A\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u0430", shortDesc: "\u042D\u0444\u0444\u0435\u043A\u0442 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F", rarity: "common", category: "weapon", price: 105, icon: "spectral_arrow" },
  // =============================================
  // UNCOMMON (120 - 340 $)
  // =============================================
  { id: "chainmail_boots", name: "\u041A\u043E\u043B\u044C\u0447\u0443\u0436\u043D\u044B\u0435 \u0431\u043E\u0442\u0438\u043D\u043A\u0438", shortDesc: "\u0411\u0440\u043E\u043D\u044F", rarity: "uncommon", category: "armor", price: 120, icon: "boots_chainmail" },
  { id: "ender_eye", name: "\u041E\u043A\u043E \u041A\u0440\u0430\u044F", shortDesc: "\u041F\u043E\u0438\u0441\u043A \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438", rarity: "uncommon", category: "material", price: 135, icon: "ender_eye" },
  { id: "chainmail_helmet", name: "\u041A\u043E\u043B\u044C\u0447\u0443\u0436\u043D\u044B\u0439 \u0448\u043B\u0435\u043C", shortDesc: "\u0411\u0440\u043E\u043D\u044F", rarity: "uncommon", category: "armor", price: 145, icon: "helmet_chainmail" },
  { id: "gold_sword", name: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u043C\u0435\u0447", shortDesc: "\u041E\u0441\u0442\u0440\u043E\u0442\u0430 II", rarity: "uncommon", category: "weapon", price: 150, icon: "sword_gold" },
  { id: "diamond_gem", name: "\u0410\u043B\u043C\u0430\u0437", shortDesc: "\u0420\u0435\u0434\u043A\u0438\u0439 \u043C\u0438\u043D\u0435\u0440\u0430\u043B", rarity: "uncommon", category: "material", price: 160, icon: "diamond" },
  { id: "experience_bottle", name: "\u041F\u0443\u0437\u044B\u0440\u0451\u043A \u043E\u043F\u044B\u0442\u0430", shortDesc: "\u0427\u0430\u0440\u043E\u0434\u0435\u0439\u0441\u043A\u0438\u0439 \u043F\u0443\u0437\u044B\u0440\u0451\u043A", rarity: "uncommon", category: "consumable", price: 170, icon: "experience_bottle", enchanted: true },
  { id: "gold_pickaxe", name: "\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u0438\u0440\u043A\u0430", shortDesc: "\u042D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C III", rarity: "uncommon", category: "tool", price: 175, icon: "pickaxe_gold" },
  { id: "golden_apple", name: "\u0417\u043E\u043B\u043E\u0442\u043E\u0435 \u044F\u0431\u043B\u043E\u043A\u043E", shortDesc: "\u041F\u043E\u0433\u043B\u043E\u0449\u0435\u043D\u0438\u0435 \u0438 \u0440\u0435\u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044F", rarity: "uncommon", category: "consumable", price: 185, icon: "apple_gold" },
  { id: "crying_obsidian", name: "\u041F\u043B\u0430\u0447\u0443\u0449\u0438\u0439 \u043E\u0431\u0441\u0438\u0434\u0438\u0430\u043D", shortDesc: "\u042F\u043A\u043E\u0440\u044C \u0432\u043E\u0437\u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F", rarity: "uncommon", category: "material", price: 195, icon: "crying_obsidian" },
  { id: "chainmail_leggings", name: "\u041A\u043E\u043B\u044C\u0447\u0443\u0436\u043D\u044B\u0435 \u043F\u043E\u043D\u043E\u0436\u0438", shortDesc: "\u0411\u0440\u043E\u043D\u044F", rarity: "uncommon", category: "armor", price: 200, icon: "leggings_chainmail" },
  { id: "potion_emerald", name: "\u0417\u0435\u043B\u044C\u0435 \u0432\u0435\u0437\u0435\u043D\u0438\u044F", shortDesc: "\u0423\u0434\u0430\u0447\u0430 (5:00)", rarity: "uncommon", category: "consumable", price: 210, icon: "potion_emerald", enchanted: true },
  { id: "gold_axe", name: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0442\u043E\u043F\u043E\u0440", shortDesc: "\u042D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C IV", rarity: "uncommon", category: "tool", price: 215, icon: "axe_gold" },
  { id: "gold_helmet", name: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0448\u043B\u0435\u043C", shortDesc: "\u0417\u0430\u0449\u0438\u0442\u0430 II", rarity: "uncommon", category: "armor", price: 225, icon: "helmet_gold" },
  { id: "chainmail_chestplate", name: "\u041A\u043E\u043B\u044C\u0447\u0443\u0436\u043D\u044B\u0439 \u043D\u0430\u0433\u0440\u0443\u0434\u043D\u0438\u043A", shortDesc: "\u0411\u0440\u043E\u043D\u044F", rarity: "uncommon", category: "armor", price: 235, icon: "chestplate_chainmail" },
  { id: "enchanted_bow", name: "\u041B\u0443\u043A", shortDesc: "\u0421\u0438\u043B\u0430 IV \xB7 \u0412\u043E\u0441\u043F\u043B\u0430\u043C\u0435\u043D\u0435\u043D\u0438\u0435", rarity: "uncommon", category: "weapon", price: 245, icon: "bow", enchanted: true },
  { id: "name_tag", name: "\u0411\u0438\u0440\u043A\u0430", shortDesc: "\u0420\u0435\u0434\u043A\u0438\u0439 \u0442\u0440\u043E\u0444\u0435\u0439", rarity: "uncommon", category: "relic", price: 260, icon: "name_tag" },
  { id: "saddle", name: "\u0421\u0435\u0434\u043B\u043E", shortDesc: "\u0412\u0435\u0440\u0445\u043E\u0432\u043E\u0435 \u0441\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435", rarity: "uncommon", category: "relic", price: 275, icon: "saddle" },
  { id: "diamond_helmet", name: "\u0410\u043B\u043C\u0430\u0437\u043D\u044B\u0439 \u0448\u043B\u0435\u043C", shortDesc: "\u0417\u0430\u0449\u0438\u0442\u0430 III \xB7 \u041F\u043E\u0434\u0432\u043E\u0434\u043D\u043E\u0435 \u0434\u044B\u0445\u0430\u043D\u0438\u0435", rarity: "uncommon", category: "armor", price: 295, icon: "helmet_diamond" },
  { id: "gold_chestplate", name: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u043D\u0430\u0433\u0440\u0443\u0434\u043D\u0438\u043A", shortDesc: "\u0417\u0430\u0449\u0438\u0442\u0430 III", rarity: "uncommon", category: "armor", price: 315, icon: "chestplate_gold" },
  { id: "disc_fragment_5", name: "\u041E\u0441\u043A\u043E\u043B\u043E\u043A \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438", shortDesc: "\u0422\u0440\u043E\u0444\u0435\u0439 \u0414\u0440\u0435\u0432\u043D\u0435\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430", rarity: "uncommon", category: "relic", price: 330, icon: "disc_fragment_5" },
  // =============================================
  // RARE (370 - 980 $)
  // =============================================
  { id: "diamond_hoe", name: "\u0410\u043B\u043C\u0430\u0437\u043D\u0430\u044F \u043C\u043E\u0442\u044B\u0433\u0430", shortDesc: "\u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E\u0435 \u043F\u043E\u0441\u0432\u044F\u0449\u0435\u043D\u0438\u0435", rarity: "rare", category: "tool", price: 370, icon: "hoe_diamond" },
  { id: "crossbow_multishot", name: "\u0410\u0440\u0431\u0430\u043B\u0435\u0442", shortDesc: "\u0422\u0440\u043E\u0439\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B \xB7 \u0411\u044B\u0441\u0442\u0440\u0430\u044F \u043F\u0435\u0440\u0435\u0437\u0430\u0440\u044F\u0434\u043A\u0430", rarity: "rare", category: "weapon", price: 390, icon: "crossbow", enchanted: true },
  { id: "diamond_shovel", name: "\u0410\u043B\u043C\u0430\u0437\u043D\u0430\u044F \u043B\u043E\u043F\u0430\u0442\u0430", shortDesc: "\u042D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C IV \xB7 \u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C III", rarity: "rare", category: "tool", price: 410, icon: "shovel_diamond", enchanted: true },
  { id: "goat_horn", name: "\u041A\u043E\u0437\u0438\u0439 \u0440\u043E\u0433", shortDesc: "\u0417\u043E\u0432 \u0440\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u043A\u043E\u0432", rarity: "rare", category: "relic", price: 430, icon: "goat_horn" },
  { id: "diamond_boots", name: "\u0410\u043B\u043C\u0430\u0437\u043D\u044B\u0435 \u0431\u043E\u0442\u0438\u043D\u043A\u0438", shortDesc: "\u041D\u0435\u0432\u0435\u0441\u043E\u043C\u043E\u0441\u0442\u044C IV \xB7 \u0417\u0430\u0449\u0438\u0442\u0430 III", rarity: "rare", category: "armor", price: 445, icon: "boots_diamond", enchanted: true },
  { id: "diamond_pickaxe", name: "\u0410\u043B\u043C\u0430\u0437\u043D\u0430\u044F \u043A\u0438\u0440\u043A\u0430", shortDesc: "\u042D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C V \xB7 \u0423\u0434\u0430\u0447\u0430 III", rarity: "rare", category: "tool", price: 460, icon: "pickaxe_diamond", enchanted: true },
  { id: "turtle_helmet", name: "\u0427\u0435\u0440\u0435\u043F\u0430\u0448\u0438\u0439 \u043F\u0430\u043D\u0446\u0438\u0440\u044C", shortDesc: "\u041F\u043E\u0434\u0432\u043E\u0434\u043D\u043E\u0435 \u0434\u044B\u0445\u0430\u043D\u0438\u0435", rarity: "rare", category: "armor", price: 490, icon: "helmet_turtle" },
  { id: "netherite_scrap", name: "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u044B\u0439 \u043B\u043E\u043C", shortDesc: "\u041F\u0435\u0440\u0435\u043F\u043B\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0439 \u043E\u0431\u043B\u043E\u043C\u043E\u043A", rarity: "rare", category: "material", price: 505, icon: "netherite_scrap" },
  { id: "netherite_ingot", name: "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u044B\u0439 \u0441\u043B\u0438\u0442\u043E\u043A", shortDesc: "\u041E\u0433\u043D\u0435\u0443\u043F\u043E\u0440\u043D\u044B\u0439 \u0441\u043F\u043B\u0430\u0432", rarity: "rare", category: "material", price: 520, icon: "netherite_ingot" },
  { id: "gold_block", name: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0431\u043B\u043E\u043A", shortDesc: "9 \u0437\u043E\u043B\u043E\u0442\u044B\u0445 \u0441\u043B\u0438\u0442\u043A\u043E\u0432", rarity: "rare", category: "material", price: 550, icon: "gold_block" },
  { id: "diamond_axe", name: "\u0410\u043B\u043C\u0430\u0437\u043D\u044B\u0439 \u0442\u043E\u043F\u043E\u0440", shortDesc: "\u041E\u0441\u0442\u0440\u043E\u0442\u0430 IV \xB7 \u042D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C V", rarity: "rare", category: "weapon", price: 580, icon: "axe_diamond", enchanted: true },
  { id: "diamond_sword", name: "\u0410\u043B\u043C\u0430\u0437\u043D\u044B\u0439 \u043C\u0435\u0447", shortDesc: "\u041E\u0441\u0442\u0440\u043E\u0442\u0430 V \xB7 \u0417\u0430\u0433\u043E\u0432\u043E\u0440 \u043E\u0433\u043D\u044F II", rarity: "rare", category: "weapon", price: 610, icon: "sword_diamond", enchanted: true },
  { id: "sponge", name: "\u0413\u0443\u0431\u043A\u0430", shortDesc: "\u0422\u0440\u043E\u0444\u0435\u0439 \u043F\u043E\u0434\u0432\u043E\u0434\u043D\u043E\u0439 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438", rarity: "rare", category: "relic", price: 640, icon: "sponge" },
  { id: "diamond_leggings", name: "\u0410\u043B\u043C\u0430\u0437\u043D\u044B\u0435 \u043F\u043E\u043D\u043E\u0436\u0438", shortDesc: "\u0417\u0430\u0449\u0438\u0442\u0430 IV \xB7 \u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C III", rarity: "rare", category: "armor", price: 680, icon: "leggings_diamond", enchanted: true },
  { id: "shulker_vault", name: "\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u0448\u0430\u043B\u043A\u0435\u0440\u043E\u0432\u044B\u0439 \u044F\u0449\u0438\u043A", shortDesc: "\u041F\u0435\u0440\u0435\u043D\u043E\u0441\u043D\u043E\u0439 \u0441\u0443\u043D\u0434\u0443\u043A \u041A\u0440\u0430\u044F", rarity: "rare", category: "relic", price: 720, icon: "shulker_box" },
  { id: "emerald_block", name: "\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u044B\u0439 \u0431\u043B\u043E\u043A", shortDesc: "9 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", rarity: "rare", category: "material", price: 760, icon: "emerald_block" },
  { id: "echo_shard", name: "\u041E\u0441\u043A\u043E\u043B\u043E\u043A \u044D\u0445\u0430", shortDesc: "\u0414\u0440\u0435\u0432\u043D\u0438\u0439 \u0433\u043E\u0440\u043E\u0434", rarity: "rare", category: "material", price: 810, icon: "echo_shard" },
  { id: "diamond_chestplate", name: "\u0410\u043B\u043C\u0430\u0437\u043D\u044B\u0439 \u043D\u0430\u0433\u0440\u0443\u0434\u043D\u0438\u043A", shortDesc: "\u0417\u0430\u0449\u0438\u0442\u0430 IV \xB7 \u041F\u043E\u0447\u0438\u043D\u043A\u0430", rarity: "rare", category: "armor", price: 880, icon: "chestplate_diamond", enchanted: true },
  { id: "diamond_horse_armor", name: "\u0410\u043B\u043C\u0430\u0437\u043D\u0430\u044F \u043A\u043E\u043D\u0441\u043A\u0430\u044F \u0431\u0440\u043E\u043D\u044F", shortDesc: "\u0421\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435 \u0441\u043A\u0430\u043A\u0443\u043D\u0430", rarity: "rare", category: "armor", price: 940, icon: "horse_armor_diamond" },
  // =============================================
  // EPIC (1 080 - 2 750 $)
  // =============================================
  { id: "ancient_debris", name: "\u0414\u0440\u0435\u0432\u043D\u0438\u0435 \u043E\u0431\u043B\u043E\u043C\u043A\u0438", shortDesc: "\u0420\u0435\u0434\u0447\u0430\u0439\u0448\u0430\u044F \u0440\u0443\u0434\u0430 \u041D\u0435\u0437\u0435\u0440\u0430", rarity: "epic", category: "material", price: 1080, icon: "ancient_debris" },
  { id: "heart_of_sea", name: "\u0421\u0435\u0440\u0434\u0446\u0435 \u043C\u043E\u0440\u044F", shortDesc: "\u042F\u0434\u0440\u043E \u043C\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u0432\u043E\u0434\u043D\u0438\u043A\u0430", rarity: "epic", category: "relic", price: 1180, icon: "heart_sea", enchanted: true },
  { id: "sculk_catalyst", name: "\u0421\u043A\u0430\u043B\u043A-\u043A\u0430\u0442\u0430\u043B\u0438\u0437\u0430\u0442\u043E\u0440", shortDesc: "\u0411\u043B\u043E\u043A \u0413\u043B\u0443\u0431\u043E\u043A\u043E\u0439 \u0442\u044C\u043C\u044B", rarity: "epic", category: "material", price: 1260, icon: "sculk_catalyst" },
  { id: "diamond_block", name: "\u0410\u043B\u043C\u0430\u0437\u043D\u044B\u0439 \u0431\u043B\u043E\u043A", shortDesc: "9 \u0447\u0438\u0441\u0442\u044B\u0445 \u0430\u043B\u043C\u0430\u0437\u043E\u0432", rarity: "epic", category: "material", price: 1350, icon: "diamond_block" },
  { id: "enchanted_book_mending", name: "\u0427\u0430\u0440\u043E\u0434\u0435\u0439\u0441\u043A\u0430\u044F \u043A\u043D\u0438\u0433\u0430", shortDesc: "\u041F\u043E\u0447\u0438\u043D\u043A\u0430 \xB7 \u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C III \xB7 \u0423\u0434\u0430\u0447\u0430 III", rarity: "epic", category: "relic", price: 1450, icon: "book_enchanted", enchanted: true },
  { id: "music_disc_otherside", name: "\u041F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0430 \xABOtherside\xBB", shortDesc: "Lena Raine", rarity: "epic", category: "relic", price: 1580, icon: "music_disc_otherside" },
  { id: "zombie_head", name: "\u0413\u043E\u043B\u043E\u0432\u0430 \u0437\u043E\u043C\u0431\u0438", shortDesc: "\u0422\u0440\u043E\u0444\u0435\u0439 \u043C\u043E\u0431\u0430", rarity: "epic", category: "relic", price: 1650, icon: "zombie_head" },
  { id: "netherite_boots", name: "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u044B\u0435 \u0431\u043E\u0442\u0438\u043D\u043A\u0438", shortDesc: "\u041D\u0435\u0432\u0435\u0441\u043E\u043C\u043E\u0441\u0442\u044C IV \xB7 \u041F\u0440\u043E\u0432\u043E\u0440\u0441\u0442\u0432\u043E III", rarity: "epic", category: "armor", price: 1750, icon: "boots_netherite", enchanted: true },
  { id: "netherite_shovel", name: "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u0430\u044F \u043B\u043E\u043F\u0430\u0442\u0430", shortDesc: "\u042D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C V \xB7 \u041F\u043E\u0447\u0438\u043D\u043A\u0430", rarity: "epic", category: "tool", price: 1880, icon: "shovel_netherite", enchanted: true },
  { id: "trim_netherite", name: "\u041A\u0443\u0437\u043D\u0435\u0447\u043D\u044B\u0439 \u0448\u0430\u0431\u043B\u043E\u043D \xAB\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u043E\u0435 \u0443\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u0435\xBB", shortDesc: "\u0423\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u0435 \u0430\u043B\u043C\u0430\u0437\u043D\u043E\u0433\u043E \u0441\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u044F", rarity: "epic", category: "relic", price: 1990, icon: "trim_netherite" },
  { id: "trident_riptide", name: "\u0422\u0440\u0435\u0437\u0443\u0431\u0435\u0446", shortDesc: "\u0422\u044F\u0433\u0443\u043D III \xB7 \u041F\u0440\u043E\u043D\u0437\u0430\u0442\u0435\u043B\u044C V", rarity: "epic", category: "weapon", price: 2100, icon: "trident", enchanted: true },
  { id: "creeper_head", name: "\u0413\u043E\u043B\u043E\u0432\u0430 \u043A\u0440\u0438\u043F\u0435\u0440\u0430", shortDesc: "\u0420\u0435\u0434\u043A\u0438\u0439 \u0442\u0440\u043E\u0444\u0435\u0439 \u043C\u043E\u0431\u0430", rarity: "epic", category: "relic", price: 2280, icon: "creeper_head" },
  { id: "netherite_axe", name: "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u044B\u0439 \u0442\u043E\u043F\u043E\u0440", shortDesc: "\u041E\u0441\u0442\u0440\u043E\u0442\u0430 V \xB7 \u042D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C V", rarity: "epic", category: "weapon", price: 2450, icon: "axe_netherite", enchanted: true },
  { id: "music_disc_pigstep", name: "\u041F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0430 \xABPigstep\xBB", shortDesc: "\u0422\u0440\u043E\u0444\u0435\u0439 \u0431\u0430\u0441\u0442\u0438\u043E\u043D\u0430", rarity: "epic", category: "relic", price: 2680, icon: "music_disc_pigstep" },
  // =============================================
  // LEGENDARY (3 000 - 8 500 $)
  // =============================================
  { id: "netherite_pickaxe", name: "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u0430\u044F \u043A\u0438\u0440\u043A\u0430", shortDesc: "\u0428\u0451\u043B\u043A\u043E\u0432\u043E\u0435 \u043A\u0430\u0441\u0430\u043D\u0438\u0435 \xB7 \u041F\u043E\u0447\u0438\u043D\u043A\u0430", rarity: "legendary", category: "tool", price: 3200, icon: "pickaxe_netherite", enchanted: true },
  { id: "recovery_compass", name: "\u041A\u043E\u043C\u043F\u0430\u0441 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F", shortDesc: "\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043C\u0435\u0441\u0442\u043E \u0433\u0438\u0431\u0435\u043B\u0438", rarity: "legendary", category: "relic", price: 3450, icon: "recovery_compass" },
  { id: "netherite_helmet", name: "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u044B\u0439 \u0448\u043B\u0435\u043C", shortDesc: "\u0417\u0430\u0449\u0438\u0442\u0430 IV \xB7 \u041F\u043E\u0434\u0432\u043E\u0434\u043D\u0438\u043A \xB7 \u041F\u043E\u0447\u0438\u043D\u043A\u0430", rarity: "legendary", category: "armor", price: 3680, icon: "helmet_netherite", enchanted: true },
  { id: "enchanted_golden_apple", name: "\u0417\u0430\u0447\u0430\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0435 \u0437\u043E\u043B\u043E\u0442\u043E\u0435 \u044F\u0431\u043B\u043E\u043A\u043E", shortDesc: "\u041C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0437\u0430\u0449\u0438\u0442\u0430 \u0438 \u0440\u0435\u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044F", rarity: "legendary", category: "consumable", price: 3900, icon: "apple_enchanted", enchanted: true },
  { id: "music_disc_creator", name: "\u041F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0430 \xABCreator\xBB", shortDesc: "\u0414\u0432\u043E\u0440\u0435\u0446 \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0439", rarity: "legendary", category: "relic", price: 4300, icon: "music_disc_creator" },
  { id: "netherite_sword", name: "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u044B\u0439 \u043C\u0435\u0447", shortDesc: "\u041E\u0441\u0442\u0440\u043E\u0442\u0430 V \xB7 \u0414\u043E\u0431\u044B\u0447\u0430 III \xB7 \u041F\u043E\u0447\u0438\u043D\u043A\u0430", rarity: "legendary", category: "weapon", price: 4800, icon: "sword_netherite", enchanted: true },
  { id: "wither_skull", name: "\u0427\u0435\u0440\u0435\u043F \u0432\u0438\u0437\u0435\u0440-\u0441\u043A\u0435\u043B\u0435\u0442\u0430", shortDesc: "\u0420\u0435\u0434\u0447\u0430\u0439\u0448\u0438\u0439 \u0442\u0440\u043E\u0444\u0435\u0439 \u041D\u0435\u0437\u0435\u0440\u0430", rarity: "legendary", category: "relic", price: 5200, icon: "wither_skull" },
  { id: "netherite_leggings", name: "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u044B\u0435 \u043F\u043E\u043D\u043E\u0436\u0438", shortDesc: "\u0417\u0430\u0449\u0438\u0442\u0430 IV \xB7 \u041F\u0440\u043E\u0432\u043E\u0440\u0441\u0442\u0432\u043E \u043A\u0440\u0430\u0434\u0443\u0449\u0435\u0433\u043E\u0441\u044F III", rarity: "legendary", category: "armor", price: 5550, icon: "leggings_netherite", enchanted: true },
  { id: "totem_undying", name: "\u0422\u043E\u0442\u0435\u043C \u0431\u0435\u0441\u0441\u043C\u0435\u0440\u0442\u0438\u044F", shortDesc: "\u0421\u043F\u0430\u0441\u0430\u0435\u0442 \u043E\u0442 \u0433\u0438\u0431\u0435\u043B\u0438", rarity: "legendary", category: "relic", price: 5900, icon: "totem", enchanted: true },
  { id: "trim_silence", name: "\u041A\u0443\u0437\u043D\u0435\u0447\u043D\u044B\u0439 \u0448\u0430\u0431\u043B\u043E\u043D \xAB\u0422\u0438\u0448\u0438\u043D\u0430\xBB", shortDesc: "\u0421\u0430\u043C\u0430\u044F \u0440\u0435\u0434\u043A\u0430\u044F \u043E\u0442\u0434\u0435\u043B\u043A\u0430 \u0431\u0440\u043E\u043D\u0438", rarity: "legendary", category: "relic", price: 6600, icon: "trim_silence" },
  { id: "netherite_chestplate", name: "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u044B\u0439 \u043D\u0430\u0433\u0440\u0443\u0434\u043D\u0438\u043A", shortDesc: "\u0417\u0430\u0449\u0438\u0442\u0430 IV \xB7 \u0428\u0438\u043F\u044B III \xB7 \u041F\u043E\u0447\u0438\u043D\u043A\u0430", rarity: "legendary", category: "armor", price: 7400, icon: "chestplate_netherite", enchanted: true },
  // =============================================
  // MYTHIC (10 500 - 36 000 $)
  // =============================================
  { id: "netherite_block", name: "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u044B\u0439 \u0431\u043B\u043E\u043A", shortDesc: "9 \u043D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u044B\u0445 \u0441\u043B\u0438\u0442\u043A\u043E\u0432", rarity: "mythic", category: "material", price: 10200, icon: "netherite_block", enchanted: true },
  { id: "elytra_emerald", name: "\u042D\u043B\u0438\u0442\u0440\u044B", shortDesc: "\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C III \xB7 \u041F\u043E\u0447\u0438\u043D\u043A\u0430", rarity: "mythic", category: "armor", price: 11200, icon: "elytra", enchanted: true },
  { id: "dragon_head", name: "\u0413\u043E\u043B\u043E\u0432\u0430 \u0434\u0440\u0430\u043A\u043E\u043D\u0430", shortDesc: "\u0422\u0440\u043E\u0444\u0435\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u044F \u042D\u043D\u0434\u0430", rarity: "mythic", category: "relic", price: 13400, icon: "dragon_head" },
  { id: "heavy_mace", name: "\u0411\u0443\u043B\u0430\u0432\u0430", shortDesc: "\u041F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C V \xB7 \u041F\u043E\u0440\u044B\u0432 \u0432\u0435\u0442\u0440\u0430 III", rarity: "mythic", category: "weapon", price: 15500, icon: "mace", enchanted: true },
  { id: "nether_star", name: "\u0417\u0432\u0435\u0437\u0434\u0430 \u041D\u0435\u0437\u0435\u0440\u0430", shortDesc: "\u0422\u0440\u043E\u0444\u0435\u0439 \u0441 \u0418\u0441\u0441\u0443\u0448\u0438\u0442\u0435\u043B\u044F", rarity: "mythic", category: "relic", price: 21e3, icon: "nether_star", enchanted: true },
  { id: "obsidian_beacon", name: "\u041C\u0430\u044F\u043A", shortDesc: "\u042D\u0444\u0444\u0435\u043A\u0442\u044B \u043D\u0430 \u0432\u0441\u044E \u0431\u0430\u0437\u0443", rarity: "mythic", category: "relic", price: 27500, icon: "beacon", enchanted: true },
  { id: "dragon_egg", name: "\u042F\u0439\u0446\u043E \u0434\u0440\u0430\u043A\u043E\u043D\u0430", shortDesc: "\u0415\u0434\u0438\u043D\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0442\u0440\u043E\u0444\u0435\u0439 \u041A\u0440\u0430\u044F", rarity: "mythic", category: "relic", price: 36e3, icon: "dragon_egg", enchanted: true }
];
var ITEM_BY_ID = Object.fromEntries(
  CATALOG_ITEMS.map((item) => [item.id, item])
);
var DEFAULT_CASES = [
  // Row 1: Цветная коллекция
  {
    id: "starter_chest",
    name: "\u041E\u0431\u0441\u0438\u0434\u0438\u0430\u043D\u043E\u0432\u044B\u0439",
    subtitle: "\u0411\u0430\u0437\u043E\u0432\u044B\u0439 \u0441\u0443\u043D\u0434\u0443\u043A \u0441 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430\u043C\u0438, \u0440\u0443\u0434\u0430\u043C\u0438 \u0438 \u0431\u043B\u043E\u043A\u0430\u043C\u0438",
    price: 85,
    accentColor: "#94A3B8",
    tierLabel: "\u0411\u0430\u0437\u043E\u0432\u044B\u0439",
    collection: "color",
    drops: [
      { itemId: "copper_ingot", weight: 16 },
      { itemId: "redstone_dust", weight: 14 },
      { itemId: "lapis_lazuli", weight: 12 },
      { itemId: "stone_pickaxe", weight: 11 },
      { itemId: "stone_sword", weight: 10 },
      { itemId: "iron_ingot", weight: 9 },
      { itemId: "ender_pearl", weight: 7 },
      { itemId: "obsidian_block", weight: 6 },
      { itemId: "iron_pickaxe", weight: 5 },
      { itemId: "iron_sword", weight: 4 },
      { itemId: "ender_eye", weight: 3 },
      { itemId: "diamond_gem", weight: 2 },
      { itemId: "golden_apple", weight: 0.7 },
      { itemId: "diamond_pickaxe", weight: 0.25 },
      { itemId: "diamond_sword", weight: 0.05 }
    ]
  },
  {
    id: "emerald_chest",
    name: "\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u044B\u0439",
    subtitle: "\u0411\u0430\u043B\u0430\u043D\u0441 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432, \u0430\u043B\u043C\u0430\u0437\u043D\u043E\u0439 \u044D\u043A\u0438\u043F\u0438\u0440\u043E\u0432\u043A\u0438 \u0438 \u0447\u0430\u0440",
    price: 240,
    image: "/src/assets/images/case_emerald_chest_1798576632309.jpg",
    accentColor: "#10B981",
    tierLabel: "\u041F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u044B\u0439",
    collection: "color",
    drops: [
      { itemId: "iron_shield", weight: 17 },
      { itemId: "chainmail_boots", weight: 14 },
      { itemId: "ender_eye", weight: 14 },
      { itemId: "diamond_gem", weight: 13 },
      { itemId: "experience_bottle", weight: 11 },
      { itemId: "golden_apple", weight: 9 },
      { itemId: "potion_emerald", weight: 7 },
      { itemId: "name_tag", weight: 5 },
      { itemId: "enchanted_bow", weight: 4 },
      { itemId: "diamond_pickaxe", weight: 2.8 },
      { itemId: "emerald_block", weight: 1.6 },
      { itemId: "shulker_vault", weight: 0.9 },
      { itemId: "heart_of_sea", weight: 0.45 },
      { itemId: "totem_undying", weight: 0.25 }
    ]
  },
  {
    id: "golden_royale",
    name: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439",
    subtitle: "\u0417\u043E\u043B\u043E\u0442\u044B\u0435 \u0441\u043B\u0438\u0442\u043A\u0438, \u044F\u0431\u043B\u043E\u043A\u0438, \u0431\u0440\u043E\u043D\u044F \u0438 \u0442\u043E\u0442\u0435\u043C\u044B",
    price: 580,
    image: "/src/assets/images/case_golden_royale_1798576634667.jpg",
    accentColor: "#F59E0B",
    tierLabel: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439",
    collection: "color",
    drops: [
      { itemId: "gold_sword", weight: 17 },
      { itemId: "gold_pickaxe", weight: 15 },
      { itemId: "golden_apple", weight: 15 },
      { itemId: "gold_helmet", weight: 12 },
      { itemId: "gold_chestplate", weight: 10 },
      { itemId: "diamond_boots", weight: 8 },
      { itemId: "gold_block", weight: 7 },
      { itemId: "diamond_sword", weight: 5.5 },
      { itemId: "diamond_chestplate", weight: 4.2 },
      { itemId: "enchanted_book_mending", weight: 3 },
      { itemId: "netherite_axe", weight: 1.8 },
      { itemId: "enchanted_golden_apple", weight: 1 },
      { itemId: "totem_undying", weight: 0.5 }
    ]
  },
  {
    id: "ender_reliquary",
    name: "\u0421\u0430\u043F\u0444\u0438\u0440\u043E\u0432\u044B\u0439",
    subtitle: "\u0410\u043B\u043C\u0430\u0437\u043D\u044B\u0435 \u0431\u043B\u043E\u043A\u0438, \u0442\u0440\u0435\u0437\u0443\u0431\u0446\u044B \u0438 \u0442\u0440\u043E\u0444\u0435\u0438 \u042D\u043D\u0434\u0430",
    price: 920,
    image: "/src/assets/images/case_ender_reliquary_1798576634807.jpg",
    imageFilter: "hue-rotate(-32deg) saturate(1.15)",
    accentColor: "#38BDF8",
    tierLabel: "\u0420\u0435\u0434\u043A\u0438\u0439",
    collection: "color",
    drops: [
      { itemId: "diamond_helmet", weight: 16 },
      { itemId: "diamond_boots", weight: 15 },
      { itemId: "diamond_pickaxe", weight: 14 },
      { itemId: "diamond_axe", weight: 12 },
      { itemId: "diamond_leggings", weight: 11 },
      { itemId: "diamond_chestplate", weight: 9.5 },
      { itemId: "diamond_horse_armor", weight: 7.5 },
      { itemId: "heart_of_sea", weight: 5.5 },
      { itemId: "diamond_block", weight: 4 },
      { itemId: "trident_riptide", weight: 2.8 },
      { itemId: "elytra_emerald", weight: 1.2 },
      { itemId: "dragon_head", weight: 0.7 },
      { itemId: "dragon_egg", weight: 0.3 }
    ]
  },
  {
    id: "nether_vault",
    name: "\u0411\u0430\u0433\u0440\u044F\u043D\u044B\u0439",
    subtitle: "\u041D\u0435\u0437\u0435\u0440\u0438\u0442, \u0434\u0440\u0435\u0432\u043D\u0438\u0435 \u043E\u0431\u043B\u043E\u043C\u043A\u0438 \u0438 \u0447\u0435\u0440\u0435\u043F\u0430 \u0432\u0438\u0437\u0435\u0440-\u0441\u043A\u0435\u043B\u0435\u0442\u0430",
    price: 1350,
    image: "/src/assets/images/case_nether_vault_1798576633675.jpg",
    imageFilter: "hue-rotate(-24deg) saturate(1.25)",
    accentColor: "#F43F5E",
    tierLabel: "\u042D\u043F\u0438\u0447\u0435\u0441\u043A\u0438\u0439",
    collection: "color",
    drops: [
      { itemId: "netherite_scrap", weight: 18 },
      { itemId: "netherite_ingot", weight: 16 },
      { itemId: "diamond_leggings", weight: 13 },
      { itemId: "diamond_chestplate", weight: 11 },
      { itemId: "ancient_debris", weight: 10 },
      { itemId: "trim_netherite", weight: 8 },
      { itemId: "netherite_boots", weight: 6.5 },
      { itemId: "netherite_axe", weight: 5.5 },
      { itemId: "music_disc_pigstep", weight: 4.5 },
      { itemId: "netherite_pickaxe", weight: 3 },
      { itemId: "wither_skull", weight: 2 },
      { itemId: "netherite_chestplate", weight: 1.1 },
      { itemId: "netherite_block", weight: 0.6 },
      { itemId: "nether_star", weight: 0.3 }
    ]
  },
  // Row 2: Редкая серия
  {
    id: "copper_craft",
    name: "\u0428\u0430\u0445\u0442\u0451\u0440\u0441\u043A\u0438\u0439",
    subtitle: "\u0420\u0443\u0434\u044B, \u0441\u043B\u0438\u0442\u043A\u0438, \u043A\u0438\u0440\u043A\u0438 \u0438 \u0440\u0435\u0434\u043A\u0438\u0435 \u0431\u043B\u043E\u043A\u0438",
    price: 160,
    image: "/src/assets/images/case_nether_vault_1798576633675.jpg",
    imageFilter: "brightness(0.95) saturate(0.8)",
    accentColor: "#D97706",
    tierLabel: "\u0420\u0435\u0434\u043A\u0430\u044F \u0441\u0435\u0440\u0438\u044F",
    collection: "limited",
    drops: [
      { itemId: "copper_ingot", weight: 15 },
      { itemId: "redstone_dust", weight: 14 },
      { itemId: "iron_ingot", weight: 13 },
      { itemId: "gold_ingot", weight: 11 },
      { itemId: "obsidian_block", weight: 10 },
      { itemId: "iron_pickaxe", weight: 9 },
      { itemId: "crying_obsidian", weight: 7.5 },
      { itemId: "diamond_gem", weight: 6.5 },
      { itemId: "diamond_shovel", weight: 4.5 },
      { itemId: "diamond_pickaxe", weight: 4 },
      { itemId: "netherite_scrap", weight: 2.8 },
      { itemId: "ancient_debris", weight: 1.6 },
      { itemId: "netherite_pickaxe", weight: 0.6 }
    ]
  },
  {
    id: "amethyst_vault",
    name: "\u0421\u043A\u0430\u043B\u043A \u0438 \u0410\u043C\u0435\u0442\u0438\u0441\u0442",
    subtitle: "\u041E\u0441\u043A\u043E\u043B\u043A\u0438 \u044D\u0445\u0430, \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438 \u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u0414\u0440\u0435\u0432\u043D\u0435\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430",
    price: 490,
    image: "/src/assets/images/case_ender_reliquary_1798576634807.jpg",
    accentColor: "#A855F7",
    tierLabel: "\u0420\u0435\u0434\u043A\u0430\u044F \u0441\u0435\u0440\u0438\u044F",
    collection: "limited",
    drops: [
      { itemId: "amethyst_cluster", weight: 15 },
      { itemId: "disc_fragment_5", weight: 16 },
      { itemId: "goat_horn", weight: 14 },
      { itemId: "echo_shard", weight: 13 },
      { itemId: "sculk_catalyst", weight: 11 },
      { itemId: "enchanted_book_mending", weight: 9 },
      { itemId: "music_disc_otherside", weight: 7.5 },
      { itemId: "recovery_compass", weight: 6 },
      { itemId: "music_disc_creator", weight: 4.5 },
      { itemId: "trim_silence", weight: 2.6 },
      { itemId: "dragon_head", weight: 1.1 },
      { itemId: "dragon_egg", weight: 0.3 }
    ]
  },
  {
    id: "ocean_prism",
    name: "\u041F\u043E\u0434\u0432\u043E\u0434\u043D\u044B\u0439",
    subtitle: "\u0427\u0435\u0440\u0435\u043F\u0430\u0448\u0438\u0439 \u043F\u0430\u043D\u0446\u0438\u0440\u044C, \u0433\u0443\u0431\u043A\u0430, \u0441\u0435\u0440\u0434\u0446\u0435 \u043C\u043E\u0440\u044F \u0438 \u0442\u0440\u0435\u0437\u0443\u0431\u0435\u0446",
    price: 780,
    image: "/src/assets/images/case_emerald_chest_1798576632309.jpg",
    imageFilter: "hue-rotate(55deg) saturate(1.05)",
    accentColor: "#06B6D4",
    tierLabel: "\u0420\u0435\u0434\u043A\u0430\u044F \u0441\u0435\u0440\u0438\u044F",
    collection: "limited",
    drops: [
      { itemId: "fishing_rod", weight: 15 },
      { itemId: "diamond_helmet", weight: 15 },
      { itemId: "turtle_helmet", weight: 16 },
      { itemId: "sponge", weight: 14 },
      { itemId: "diamond_chestplate", weight: 11 },
      { itemId: "heart_of_sea", weight: 10 },
      { itemId: "trident_riptide", weight: 8 },
      { itemId: "enchanted_book_mending", weight: 6 },
      { itemId: "totem_undying", weight: 3.4 },
      { itemId: "heavy_mace", weight: 1.6 }
    ]
  },
  {
    id: "ancient_beacon",
    name: "\u0414\u0440\u0435\u0432\u043D\u0438\u0439 \u041C\u0430\u044F\u043A",
    subtitle: "\u041F\u043E\u0432\u044B\u0448\u0435\u043D\u043D\u044B\u0439 \u0448\u0430\u043D\u0441 \u043D\u0430 \u043D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u044B\u0435 \u0431\u043B\u043E\u043A\u0438 \u0438 \u0440\u0435\u043B\u0438\u043A\u0432\u0438\u0438",
    price: 2200,
    image: "/src/assets/images/case_emerald_chest_1798576632309.jpg",
    imageFilter: "contrast(1.1) brightness(0.95)",
    accentColor: "#10B981",
    tierLabel: "\u0420\u0435\u0434\u043A\u0430\u044F \u0441\u0435\u0440\u0438\u044F",
    collection: "limited",
    drops: [
      { itemId: "diamond_block", weight: 16 },
      { itemId: "enchanted_book_mending", weight: 15 },
      { itemId: "netherite_boots", weight: 14 },
      { itemId: "trident_riptide", weight: 13 },
      { itemId: "netherite_axe", weight: 11 },
      { itemId: "netherite_helmet", weight: 9 },
      { itemId: "netherite_sword", weight: 7.5 },
      { itemId: "netherite_leggings", weight: 6 },
      { itemId: "totem_undying", weight: 4.5 },
      { itemId: "netherite_block", weight: 2.2 },
      { itemId: "obsidian_beacon", weight: 1.2 },
      { itemId: "dragon_egg", weight: 0.6 }
    ]
  },
  {
    id: "nether_king",
    name: "\u0412\u043B\u0430\u0434\u044B\u043A\u0430 \u041D\u0435\u0437\u0435\u0440\u0430",
    subtitle: "\u0422\u043E\u043F\u043E\u0432\u043E\u0435 \u043E\u0440\u0443\u0436\u0438\u0435, \u0433\u043E\u043B\u043E\u0432\u044B \u0431\u043E\u0441\u0441\u043E\u0432 \u0438 \u043D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u0430\u044F \u0431\u0440\u043E\u043D\u044F",
    price: 3600,
    image: "/src/assets/images/case_nether_vault_1798576633675.jpg",
    accentColor: "#F97316",
    tierLabel: "\u0420\u0435\u0434\u043A\u0430\u044F \u0441\u0435\u0440\u0438\u044F",
    collection: "limited",
    drops: [
      { itemId: "trim_netherite", weight: 15 },
      { itemId: "netherite_axe", weight: 14 },
      { itemId: "music_disc_pigstep", weight: 12 },
      { itemId: "netherite_pickaxe", weight: 12 },
      { itemId: "netherite_helmet", weight: 10 },
      { itemId: "enchanted_golden_apple", weight: 9 },
      { itemId: "netherite_sword", weight: 8 },
      { itemId: "wither_skull", weight: 6.5 },
      { itemId: "netherite_leggings", weight: 5 },
      { itemId: "netherite_chestplate", weight: 4 },
      { itemId: "netherite_block", weight: 2.2 },
      { itemId: "nether_star", weight: 1.5 },
      { itemId: "heavy_mace", weight: 0.8 }
    ]
  },
  // Row 3: Особые сундуки
  {
    id: "weapons_pack",
    name: "\u0410\u0440\u0441\u0435\u043D\u0430\u043B",
    subtitle: "\u041C\u0435\u0447\u0438, \u0442\u043E\u043F\u043E\u0440\u044B, \u043B\u0443\u043A\u0438, \u0430\u0440\u0431\u0430\u043B\u0435\u0442\u044B, \u0442\u0440\u0435\u0437\u0443\u0431\u0446\u044B \u0438 \u0431\u0443\u043B\u0430\u0432\u0430",
    price: 420,
    image: "/src/assets/images/case_golden_royale_1798576634667.jpg",
    imageFilter: "hue-rotate(95deg) saturate(0.85)",
    accentColor: "#84CC16",
    tierLabel: "\u041E\u0441\u043E\u0431\u044B\u0439",
    collection: "special",
    drops: [
      { itemId: "iron_sword", weight: 16 },
      { itemId: "spectral_arrow", weight: 15 },
      { itemId: "gold_sword", weight: 14 },
      { itemId: "enchanted_bow", weight: 13 },
      { itemId: "crossbow_multishot", weight: 12 },
      { itemId: "diamond_axe", weight: 9 },
      { itemId: "diamond_sword", weight: 8 },
      { itemId: "trident_riptide", weight: 5.5 },
      { itemId: "netherite_axe", weight: 4 },
      { itemId: "netherite_sword", weight: 2.3 },
      { itemId: "heavy_mace", weight: 1.2 }
    ]
  },
  {
    id: "armor_pack",
    name: "\u0411\u0440\u043E\u043D\u044F \u0441\u0442\u0440\u0430\u0436\u0430",
    subtitle: "\u041A\u043E\u043B\u044C\u0447\u0443\u0433\u0430, \u043F\u0430\u043D\u0446\u0438\u0440\u044C, \u0430\u043B\u043C\u0430\u0437\u043D\u0430\u044F \u0438 \u043D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u0430\u044F \u0431\u0440\u043E\u043D\u044F",
    price: 680,
    image: "/src/assets/images/case_nether_vault_1798576633675.jpg",
    imageFilter: "hue-rotate(15deg) brightness(0.95)",
    accentColor: "#EAB308",
    tierLabel: "\u041E\u0441\u043E\u0431\u044B\u0439",
    collection: "special",
    drops: [
      { itemId: "chainmail_helmet", weight: 15 },
      { itemId: "chainmail_chestplate", weight: 14 },
      { itemId: "diamond_helmet", weight: 13 },
      { itemId: "diamond_boots", weight: 12 },
      { itemId: "turtle_helmet", weight: 11 },
      { itemId: "diamond_leggings", weight: 10 },
      { itemId: "diamond_chestplate", weight: 8 },
      { itemId: "netherite_boots", weight: 6 },
      { itemId: "netherite_helmet", weight: 4.5 },
      { itemId: "netherite_leggings", weight: 3.2 },
      { itemId: "netherite_chestplate", weight: 2.1 },
      { itemId: "elytra_emerald", weight: 1.2 }
    ]
  },
  {
    id: "trophies_box",
    name: "\u0413\u043E\u043B\u043E\u0432\u044B \u0438 \u0442\u0440\u043E\u0444\u0435\u0438",
    subtitle: "\u0411\u0438\u0440\u043A\u0438, \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438, \u0448\u0430\u0431\u043B\u043E\u043D\u044B \u0438 \u0433\u043E\u043B\u043E\u0432\u044B \u043C\u043E\u0431\u043E\u0432",
    price: 1150,
    image: "/src/assets/images/case_ender_reliquary_1798576634807.jpg",
    imageFilter: "hue-rotate(-55deg) brightness(0.92)",
    accentColor: "#6366F1",
    tierLabel: "\u041E\u0441\u043E\u0431\u044B\u0439",
    collection: "special",
    drops: [
      { itemId: "name_tag", weight: 14 },
      { itemId: "saddle", weight: 14 },
      { itemId: "goat_horn", weight: 13 },
      { itemId: "shulker_vault", weight: 13 },
      { itemId: "music_disc_otherside", weight: 11 },
      { itemId: "zombie_head", weight: 10 },
      { itemId: "creeper_head", weight: 8.5 },
      { itemId: "music_disc_pigstep", weight: 6.5 },
      { itemId: "wither_skull", weight: 4.5 },
      { itemId: "trim_silence", weight: 3 },
      { itemId: "dragon_head", weight: 1.7 },
      { itemId: "dragon_egg", weight: 0.8 }
    ]
  },
  {
    id: "totem_box",
    name: "\u0421\u0443\u043D\u0434\u0443\u043A \u0422\u043E\u0442\u0435\u043C\u0430",
    subtitle: "\u041F\u043E\u0432\u044B\u0448\u0435\u043D\u043D\u044B\u0439 \u0448\u0430\u043D\u0441 \u043D\u0430 \u0442\u043E\u0442\u0435\u043C \u0431\u0435\u0441\u0441\u043C\u0435\u0440\u0442\u0438\u044F \u0438 \u0440\u0435\u043B\u0438\u043A\u0432\u0438\u0438",
    price: 1950,
    image: "/src/assets/images/case_golden_royale_1798576634667.jpg",
    imageFilter: "grayscale(0.35) contrast(1.1)",
    accentColor: "#F59E0B",
    tierLabel: "\u041E\u0441\u043E\u0431\u044B\u0439",
    collection: "special",
    drops: [
      { itemId: "golden_apple", weight: 16 },
      { itemId: "potion_emerald", weight: 14 },
      { itemId: "shulker_vault", weight: 13 },
      { itemId: "enchanted_book_mending", weight: 12 },
      { itemId: "netherite_shovel", weight: 11 },
      { itemId: "netherite_axe", weight: 10 },
      { itemId: "recovery_compass", weight: 8.5 },
      { itemId: "enchanted_golden_apple", weight: 7 },
      { itemId: "totem_undying", weight: 5.5 },
      { itemId: "nether_star", weight: 2 },
      { itemId: "obsidian_beacon", weight: 1 }
    ]
  },
  {
    id: "mythic_relic",
    name: "\u0420\u0435\u043B\u0438\u043A\u0432\u0438\u044F \u041C\u0430\u044F\u043A\u0430",
    subtitle: "\u041C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0448\u0430\u043D\u0441 \u043D\u0430 \u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0430\u0440\u0442\u0435\u0444\u0430\u043A\u0442\u044B",
    price: 6400,
    image: "/src/assets/images/case_mythic_relic_1798576635531.jpg",
    accentColor: "#F43F5E",
    tierLabel: "\u041C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0439",
    collection: "special",
    drops: [
      { itemId: "netherite_axe", weight: 14 },
      { itemId: "netherite_pickaxe", weight: 14 },
      { itemId: "enchanted_golden_apple", weight: 12 },
      { itemId: "music_disc_creator", weight: 11 },
      { itemId: "netherite_sword", weight: 11 },
      { itemId: "wither_skull", weight: 9.5 },
      { itemId: "totem_undying", weight: 8.5 },
      { itemId: "trim_silence", weight: 6.5 },
      { itemId: "netherite_chestplate", weight: 5.2 },
      { itemId: "netherite_block", weight: 3.1 },
      { itemId: "elytra_emerald", weight: 2.3 },
      { itemId: "dragon_head", weight: 1.1 },
      { itemId: "heavy_mace", weight: 0.9 },
      { itemId: "nether_star", weight: 0.5 },
      { itemId: "obsidian_beacon", weight: 0.3 },
      { itemId: "dragon_egg", weight: 0.1 }
    ]
  }
];

// src/lib/engine.ts
function rollCaseItem(caseDef) {
  const valid = caseDef.drops.filter((d) => d.weight > 0 && ITEM_BY_ID[d.itemId]);
  const totalWeight = valid.reduce((acc, d) => acc + d.weight, 0);
  if (valid.length === 0 || totalWeight <= 0) {
    return CATALOG_ITEMS[0];
  }
  let r = Math.random() * totalWeight;
  for (const entry of valid) {
    r -= entry.weight;
    if (r <= 0 && ITEM_BY_ID[entry.itemId]) {
      return ITEM_BY_ID[entry.itemId];
    }
  }
  return ITEM_BY_ID[valid[0].itemId] || CATALOG_ITEMS[0];
}
var MIN_UPGRADE_CHANCE = 1;
var MAX_UPGRADE_CHANCE = 80;
var UPGRADE_HOUSE_EDGE = 0.95;
function calculateUpgradeChance(inputValue, targetValue) {
  if (inputValue <= 0 || targetValue <= 0) return 0;
  const raw = inputValue / targetValue * 100 * UPGRADE_HOUSE_EDGE;
  return Math.max(MIN_UPGRADE_CHANCE, Math.min(MAX_UPGRADE_CHANCE, Number(raw.toFixed(2))));
}
function generateUid(prefix = "id") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

// server.ts
var PORT = Number(process.env.PORT) || 3e3;
var IS_PROD = process.env.NODE_ENV === "production";
var DATA_DIR = path.resolve(process.cwd(), "data");
var DB_PATH = path.resolve(DATA_DIR, "helicases-db.json");
var DEFAULT_STATS = {
  casesOpened: 0,
  upgradesAttempted: 0,
  upgradesWon: 0,
  contractsCrafted: 0,
  bestDropValue: 0,
  bestDropItemId: null
};
var DEFAULT_DAILY = {
  lastFreeCaseAt: 0,
  lastStreakClaimAt: 0,
  streakDay: 1
};
var MAX_SOURCE_ITEMS = 10;
var MAX_HISTORY_PER_PLAYER = 80;
var PLAYER_COOKIE_NAME = "helicases_player_session";
var SESSION_TTL_SECONDS = 30 * 24 * 60 * 60;
var SESSION_TTL_MS = SESSION_TTL_SECONDS * 1e3;
var PLUGIN_CLAIM_LEASE_MS = 3 * 60 * 1e3;
var PLUGIN_ONLINE_WINDOW_MS = 60 * 1e3;
var MC_NICKNAME_RE = /^[A-Za-z0-9_]{2,20}$/;
var DEFAULT_INSUFFICIENT_MC_MSG = "\u041E\u0428\u0418\u0411\u041A\u0410 \u041F\u041E\u041F\u041E\u041B\u041D\u0415\u041D\u0418\u0415 \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0434\u0435\u043D\u0435\u0433 \u043D\u0430 \u0431\u0430\u043B\u0430\u043D\u0441\u0435 \u043C\u0430\u0439\u043D\u043A\u0440\u0430\u0444\u0442 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430";
var failedAttempts = /* @__PURE__ */ new Map();
var lastPluginSavedAt = 0;
function checkRateLimit(ip) {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || now > entry.resetAt) return true;
  return entry.count < 15;
}
function recordFailedAttempt(ip) {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    failedAttempts.set(ip, { count: 1, resetAt: now + 2 * 60 * 1e3 });
  } else {
    entry.count += 1;
  }
}
function clearFailedAttempts(ip) {
  failedAttempts.delete(ip);
}
function hashSecret(secret, salt) {
  const useSalt = salt || crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(secret, useSalt, 64).toString("hex");
  return { salt: useSalt, hash: derived };
}
function verifySecret(secret, salt, expectedHash) {
  if (!salt || !expectedHash) return false;
  try {
    const derived = crypto.scryptSync(secret, salt, 64);
    const expected = Buffer.from(expectedHash, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}
function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
function createEmptyDb() {
  return {
    version: 1,
    players: [],
    cases: structuredClone(DEFAULT_CASES),
    requests: [],
    sessions: []
  };
}
function loadDb() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_PATH)) {
      const fresh = createEmptyDb();
      saveDb(fresh);
      return fresh;
    }
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return {
      version: 1,
      players: Array.isArray(parsed.players) ? parsed.players : [],
      cases: Array.isArray(parsed.cases) && parsed.cases.length > 0 ? parsed.cases : structuredClone(DEFAULT_CASES),
      requests: Array.isArray(parsed.requests) ? parsed.requests : [],
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      adminPinSalt: typeof parsed.adminPinSalt === "string" ? parsed.adminPinSalt : void 0,
      adminPinHash: typeof parsed.adminPinHash === "string" ? parsed.adminPinHash : void 0,
      pluginKeyHash: typeof parsed.pluginKeyHash === "string" ? parsed.pluginKeyHash : void 0,
      pluginLastSeenAt: typeof parsed.pluginLastSeenAt === "number" ? parsed.pluginLastSeenAt : void 0,
      pluginServerName: typeof parsed.pluginServerName === "string" ? parsed.pluginServerName : void 0
    };
  } catch (err) {
    console.error("Failed to load DB, initializing empty DB:", err);
    return createEmptyDb();
  }
}
function pruneExpiredSessions(sessions) {
  const cutoff = Date.now() - SESSION_TTL_MS;
  const active = sessions.filter((s) => s.createdAt >= cutoff);
  return active.length > 500 ? active.slice(-500) : active;
}
function saveDb(db2) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  db2.sessions = pruneExpiredSessions(db2.sessions);
  const tmpPath = path.resolve(DATA_DIR, `helicases-db.json.${process.pid}.tmp`);
  fs.writeFileSync(tmpPath, JSON.stringify(db2, null, 2), "utf-8");
  fs.renameSync(tmpPath, DB_PATH);
}
var db = loadDb();
function sanitizePlayer(player) {
  const { passwordHash: _ph, passwordSalt: _ps, ...safe } = player;
  return safe;
}
function getBearerToken(req) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) return null;
  const token = header.slice(7).trim();
  return token.length > 10 ? token : null;
}
function getCookieValue(req, name) {
  const header = req.headers.cookie;
  if (!header) return null;
  const parts = header.split(";");
  for (const part of parts) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key !== name) continue;
    try {
      const val = decodeURIComponent(part.slice(idx + 1).trim());
      return val.length > 10 ? val : null;
    } catch {
      return null;
    }
  }
  return null;
}
function setPlayerSessionCookie(res, token) {
  res.append(
    "Set-Cookie",
    `${PLAYER_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; Max-Age=${SESSION_TTL_SECONDS}; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}
function clearPlayerSessionCookie(res) {
  res.append(
    "Set-Cookie",
    `${PLAYER_COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}
function extractPlayerToken(req) {
  const bearer = getBearerToken(req);
  if (bearer) return { token: bearer, source: "bearer" };
  const cookie = getCookieValue(req, PLAYER_COOKIE_NAME);
  if (cookie) return { token: cookie, source: "cookie" };
  return null;
}
function verifyCookieCsrf(req) {
  if (req.headers["x-requested-with"] === "XMLHttpRequest") {
    return true;
  }
  const origin = req.headers.origin;
  if (!origin || typeof origin !== "string") return false;
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const expectedHost = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim().toLowerCase();
    return Boolean(expectedHost) && originHost === expectedHost;
  } catch {
    return false;
  }
}
function issueSession(role, playerId) {
  const rawToken = crypto.randomBytes(32).toString("hex");
  db.sessions.push({
    tokenHash: hashToken(rawToken),
    role,
    playerId,
    createdAt: Date.now()
  });
  saveDb(db);
  return rawToken;
}
function revokeSession(token) {
  const h = hashToken(token);
  const before = db.sessions.length;
  db.sessions = db.sessions.filter((s) => s.tokenHash !== h);
  if (db.sessions.length !== before) {
    saveDb(db);
  }
}
function getSessionByToken(token) {
  if (!token) return null;
  const h = hashToken(token);
  const cutoff = Date.now() - SESSION_TTL_MS;
  const found = db.sessions.find((s) => s.tokenHash === h);
  if (!found || found.createdAt < cutoff) return null;
  return found;
}
function getSession(req) {
  return getSessionByToken(getBearerToken(req));
}
function isAdminConfigured() {
  const envPin = (process.env.ADMIN_PIN || "").trim();
  return envPin.length > 0 || Boolean(db.adminPinHash && db.adminPinSalt);
}
function verifyAdminPin(inputPin) {
  const envPin = (process.env.ADMIN_PIN || "").trim();
  if (envPin.length > 0) {
    const a = Buffer.from(inputPin);
    const b = Buffer.from(envPin);
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  }
  return verifySecret(inputPin, db.adminPinSalt, db.adminPinHash);
}
function getClientIp(req) {
  return String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown").split(",")[0].trim();
}
var MUTATING_METHODS = /* @__PURE__ */ new Set(["POST", "PUT", "PATCH", "DELETE"]);
function requirePlayer(req, res, next) {
  const extracted = extractPlayerToken(req);
  if (!extracted) {
    res.status(401).json({ error: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0432\u0445\u043E\u0434 \u0432 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0438\u0433\u0440\u043E\u043A\u0430" });
    return;
  }
  if (extracted.source === "cookie" && MUTATING_METHODS.has(req.method) && !verifyCookieCsrf(req)) {
    res.status(403).json({ error: "\u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u043E\u0439 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438 \u0437\u0430\u043F\u0440\u043E\u0441\u0430" });
    return;
  }
  const session = getSessionByToken(extracted.token);
  if (!session || session.role !== "player" || !session.playerId) {
    res.status(401).json({ error: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0432\u0445\u043E\u0434 \u0432 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0438\u0433\u0440\u043E\u043A\u0430" });
    return;
  }
  const player = db.players.find((p) => p.id === session.playerId);
  if (!player) {
    res.status(401).json({ error: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0438\u0433\u0440\u043E\u043A\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D" });
    return;
  }
  req.session = session;
  req.player = player;
  next();
}
function isPluginKeyConfigured() {
  const envKey = (process.env.PLUGIN_API_KEY || "").trim();
  return envKey.length >= 16 || Boolean(db.pluginKeyHash);
}
function verifyPluginKey(rawKey) {
  const candidate = rawKey.trim();
  if (candidate.length < 16) return false;
  const envKey = (process.env.PLUGIN_API_KEY || "").trim();
  if (envKey.length > 0) {
    const a2 = Buffer.from(candidate);
    const b2 = Buffer.from(envKey);
    if (a2.length !== b2.length) return false;
    return crypto.timingSafeEqual(a2, b2);
  }
  if (!db.pluginKeyHash) return false;
  const a = Buffer.from(hashToken(candidate), "hex");
  const b = Buffer.from(db.pluginKeyHash, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
function requirePlugin(req, res, next) {
  const ip = getClientIp(req);
  if (!checkRateLimit(ip)) {
    res.status(429).json({ error: "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043D\u0435\u0443\u0434\u0430\u0447\u043D\u044B\u0445 \u043F\u043E\u043F\u044B\u0442\u043E\u043A \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u0438 \u043F\u043B\u0430\u0433\u0438\u043D\u0430" });
    return;
  }
  const headerKey = typeof req.headers["x-plugin-key"] === "string" ? req.headers["x-plugin-key"] : getBearerToken(req) || "";
  if (!isPluginKeyConfigured()) {
    res.status(503).json({ error: "API-\u043A\u043B\u044E\u0447 \u043F\u043B\u0430\u0433\u0438\u043D\u0430 \u0435\u0449\u0451 \u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D \u0432 \u0430\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u0438 \u0438\u043B\u0438 .env" });
    return;
  }
  if (!verifyPluginKey(headerKey)) {
    recordFailedAttempt(ip);
    res.status(401).json({ error: "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 API-\u043A\u043B\u044E\u0447 \u043F\u043B\u0430\u0433\u0438\u043D\u0430" });
    return;
  }
  clearFailedAttempts(ip);
  const now = Date.now();
  db.pluginLastSeenAt = now;
  const serverName = safeStr(req.headers["x-plugin-server"], 64);
  if (serverName) {
    db.pluginServerName = serverName;
  }
  next();
}
function requireAdmin(req, res, next) {
  const session = getSession(req);
  if (!session || session.role !== "admin") {
    res.status(403).json({ error: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0432\u0445\u043E\u0434 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430" });
    return;
  }
  req.session = session;
  next();
}
function pushHistory(player, entry) {
  player.history = [
    { ...entry, id: generateUid("hist"), timestamp: Date.now() },
    ...player.history
  ].slice(0, MAX_HISTORY_PER_PLAYER);
}
function secureRandomFloat() {
  return crypto.randomInt(0, 1e6) / 1e6;
}
function rollCaseItemSecure(caseDef) {
  const valid = caseDef.drops.filter((d) => d.weight > 0 && ITEM_BY_ID[d.itemId]);
  const totalWeight = valid.reduce((acc, d) => acc + d.weight, 0);
  if (valid.length === 0 || totalWeight <= 0) {
    return rollCaseItem(caseDef);
  }
  let r = secureRandomFloat() * totalWeight;
  for (const entry of valid) {
    r -= entry.weight;
    if (r <= 0 && ITEM_BY_ID[entry.itemId]) {
      return ITEM_BY_ID[entry.itemId];
    }
  }
  return ITEM_BY_ID[valid[0].itemId] || CATALOG_ITEMS[0];
}
function safeStr(val, maxLen) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}
async function startServer() {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "256kb" }));
  app.get("/api/auth/status", (_req, res) => {
    res.json({
      adminConfigured: isAdminConfigured(),
      hasPlayers: db.players.length > 0
    });
  });
  app.get("/api/cases", (_req, res) => {
    res.json({ cases: db.cases });
  });
  app.post("/api/auth/register", (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043F\u043E\u043F\u044B\u0442\u043E\u043A. \u041F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435 \u043F\u0430\u0440\u0443 \u043C\u0438\u043D\u0443\u0442." });
      return;
    }
    const nickname = safeStr(req.body?.nickname, 20);
    const password = typeof req.body?.password === "string" ? req.body.password : "";
    if (!MC_NICKNAME_RE.test(nickname)) {
      res.status(400).json({ error: "\u041D\u0438\u043A \u0434\u043E\u043B\u0436\u0435\u043D \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C 2\u201320 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432: \u043B\u0430\u0442\u0438\u043D\u0438\u0446\u0430, \u0446\u0438\u0444\u0440\u044B \u0438\u043B\u0438 _ (\u043A\u0430\u043A \u0432 Minecraft)" });
      return;
    }
    if (password.length < 4 || password.length > 128) {
      res.status(400).json({ error: "\u041F\u0430\u0440\u043E\u043B\u044C \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043E\u0442 4 \u0434\u043E 128 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432" });
      return;
    }
    const exists = db.players.some((p) => p.nickname.toLowerCase() === nickname.toLowerCase());
    if (exists) {
      res.status(409).json({ error: "\u0418\u0433\u0440\u043E\u043A \u0441 \u0442\u0430\u043A\u0438\u043C \u043D\u0438\u043A\u043E\u043C \u0443\u0436\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D" });
      return;
    }
    const { salt, hash } = hashSecret(password);
    const created = {
      id: generateUid("plr"),
      nickname,
      passwordSalt: salt,
      passwordHash: hash,
      balance: 0,
      inventory: [],
      history: [],
      stats: { ...DEFAULT_STATS },
      daily: { ...DEFAULT_DAILY },
      createdAt: Date.now()
    };
    db.players.push(created);
    const token = issueSession("player", created.id);
    setPlayerSessionCookie(res, token);
    clearFailedAttempts(ip);
    res.status(201).json({
      token,
      player: sanitizePlayer(created),
      requests: []
    });
  });
  app.post("/api/auth/login", (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043F\u043E\u043F\u044B\u0442\u043E\u043A. \u041F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435 \u043F\u0430\u0440\u0443 \u043C\u0438\u043D\u0443\u0442." });
      return;
    }
    const nickname = safeStr(req.body?.nickname, 24);
    const password = typeof req.body?.password === "string" ? req.body.password : "";
    if (!nickname || !password) {
      res.status(400).json({ error: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0438\u043A \u0438 \u043F\u0430\u0440\u043E\u043B\u044C" });
      return;
    }
    const player = db.players.find((p) => p.nickname.toLowerCase() === nickname.toLowerCase());
    if (!player || !verifySecret(password, player.passwordSalt, player.passwordHash)) {
      recordFailedAttempt(ip);
      res.status(401).json({ error: "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043D\u0438\u043A \u0438\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C" });
      return;
    }
    clearFailedAttempts(ip);
    const token = issueSession("player", player.id);
    setPlayerSessionCookie(res, token);
    const myRequests = db.requests.filter((r) => r.playerId === player.id);
    res.json({
      token,
      player: sanitizePlayer(player),
      requests: myRequests
    });
  });
  app.get("/api/auth/session", (req, res) => {
    const extracted = extractPlayerToken(req);
    if (!extracted) {
      res.json({ player: null, requests: [] });
      return;
    }
    const session = getSessionByToken(extracted.token);
    if (!session || session.role !== "player" || !session.playerId) {
      clearPlayerSessionCookie(res);
      res.json({ player: null, requests: [] });
      return;
    }
    const player = db.players.find((p) => p.id === session.playerId);
    if (!player) {
      revokeSession(extracted.token);
      clearPlayerSessionCookie(res);
      res.json({ player: null, requests: [] });
      return;
    }
    const myRequests = db.requests.filter((r) => r.playerId === player.id);
    res.json({
      player: sanitizePlayer(player),
      requests: myRequests
    });
  });
  app.post("/api/auth/logout", (req, res) => {
    const extracted = extractPlayerToken(req);
    if (extracted) {
      if (extracted.source === "cookie" && !verifyCookieCsrf(req)) {
        res.status(403).json({ error: "\u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u043E\u0439 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438 \u0437\u0430\u043F\u0440\u043E\u0441\u0430" });
        return;
      }
      revokeSession(extracted.token);
    }
    clearPlayerSessionCookie(res);
    res.json({ ok: true });
  });
  app.get("/api/me", requirePlayer, (req, res) => {
    const player = req.player;
    const myRequests = db.requests.filter((r) => r.playerId === player.id);
    res.json({
      player: sanitizePlayer(player),
      requests: myRequests,
      cases: db.cases
    });
  });
  app.post("/api/me/open-case", requirePlayer, (req, res) => {
    const player = req.player;
    const caseId = safeStr(req.body?.caseId, 80);
    const countRaw = Number(req.body?.count);
    const count = Number.isInteger(countRaw) && countRaw >= 1 && countRaw <= 4 ? countRaw : 1;
    const caseDef = db.cases.find((c) => c.id === caseId);
    if (!caseDef) {
      res.status(404).json({ error: "\u041A\u0435\u0439\u0441 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D" });
      return;
    }
    const totalCost = Math.round(caseDef.price * count);
    if (player.balance < totalCost) {
      res.status(400).json({ error: "\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0438\u0433\u0440\u043E\u0432\u044B\u0445 $ \u043D\u0430 \u0431\u0430\u043B\u0430\u043D\u0441\u0435" });
      return;
    }
    player.balance -= totalCost;
    const rewards = [];
    for (let i = 0; i < count; i++) {
      const item = rollCaseItemSecure(caseDef);
      const inv = {
        uid: generateUid("itm"),
        itemId: item.id,
        source: caseDef.name,
        acquiredAt: Date.now()
      };
      player.inventory.unshift(inv);
      if (item.price >= player.stats.bestDropValue) {
        player.stats.bestDropValue = item.price;
        player.stats.bestDropItemId = item.id;
      }
      rewards.push({ item, inv });
    }
    player.stats.casesOpened += count;
    const totalDropVal = rewards.reduce((s, r) => s + r.item.price, 0);
    const best = [...rewards].sort((a, b) => b.item.price - a.item.price)[0].item;
    pushHistory(player, {
      type: "case",
      title: count > 1 ? `${caseDef.name} (\xD7${count})` : caseDef.name,
      detail: `\u0412\u044B\u043F\u0430\u043B\u043E: ${best.name}${count > 1 ? ` \u0438 \u0435\u0449\u0451 ${count - 1}` : ""}`,
      itemId: best.id,
      success: totalDropVal >= totalCost,
      balanceDelta: -totalCost
    });
    saveDb(db);
    res.json({
      player: sanitizePlayer(player),
      rewards
    });
  });
  app.post("/api/me/upgrade", requirePlayer, (req, res) => {
    const player = req.player;
    const rawUids = Array.isArray(req.body?.sourceUids) ? req.body.sourceUids : [];
    const uniqueUids = Array.from(
      new Set(rawUids.filter((u) => typeof u === "string").slice(0, MAX_SOURCE_ITEMS))
    );
    const coinBoostRaw = Number(req.body?.coinBoost ?? 0);
    const coinBoost = Number.isFinite(coinBoostRaw) ? Math.max(0, Math.round(coinBoostRaw)) : 0;
    const targetItemId = safeStr(req.body?.targetItemId, 80);
    const invertSector = Boolean(req.body?.invertSector);
    const targetItem = ITEM_BY_ID[targetItemId];
    if (!targetItem) {
      res.status(400).json({ error: "\u0426\u0435\u043B\u0435\u0432\u043E\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D" });
      return;
    }
    if (uniqueUids.length === 0 && coinBoost <= 0) {
      res.status(400).json({ error: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u0438\u043B\u0438 \u0443\u043A\u0430\u0436\u0438\u0442\u0435 \u0434\u043E\u043F\u043B\u0430\u0442\u0443 $" });
      return;
    }
    if (coinBoost > player.balance) {
      res.status(400).json({ error: "\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0438\u0433\u0440\u043E\u0432\u044B\u0445 $ \u0434\u043B\u044F \u0434\u043E\u043F\u043B\u0430\u0442\u044B" });
      return;
    }
    const ownedSet = new Set(player.inventory.map((i) => i.uid));
    const missing = uniqueUids.some((uid) => !ownedSet.has(uid));
    if (missing) {
      res.status(400).json({ error: "\u0427\u0430\u0441\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u043E\u0432 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0435" });
      return;
    }
    const sourceItemsTotal = uniqueUids.reduce((sum, uid) => {
      const inv = player.inventory.find((i) => i.uid === uid);
      return sum + (inv ? ITEM_BY_ID[inv.itemId]?.price ?? 0 : 0);
    }, 0);
    const firstInv = uniqueUids.length > 0 ? player.inventory.find((i) => i.uid === uniqueUids[0]) : void 0;
    const firstName = firstInv && ITEM_BY_ID[firstInv.itemId]?.name || `${coinBoost} $`;
    const inputValue = sourceItemsTotal + coinBoost;
    if (inputValue <= 0 || targetItem.price <= inputValue) {
      res.status(400).json({ error: "\u0426\u0435\u043B\u0435\u0432\u043E\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0434\u043E\u0440\u043E\u0436\u0435 \u0432\u0430\u0448\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430" });
      return;
    }
    const chance = calculateUpgradeChance(inputValue, targetItem.price);
    const rollDeg = Number((secureRandomFloat() * 360).toFixed(2));
    const arcCenter = invertSector ? 0 : 180;
    const angularDist = Math.abs((rollDeg - arcCenter + 540) % 360 - 180);
    const halfArcDeg = chance / 100 * 360 / 2;
    const isWin = angularDist <= halfArcDeg;
    const rollPct = Number((rollDeg / 360 * 100).toFixed(1));
    player.balance = Math.max(0, player.balance - coinBoost);
    const consumeSet = new Set(uniqueUids);
    player.inventory = player.inventory.filter((it) => !consumeSet.has(it.uid));
    player.stats.upgradesAttempted += 1;
    const sourceLabel = uniqueUids.length > 1 ? `${uniqueUids.length} \u043F\u0440\u0435\u0434\u043C. (${sourceItemsTotal} $)` : firstName;
    if (isWin) {
      const wonInv = {
        uid: generateUid("itm"),
        itemId: targetItem.id,
        source: "\u0410\u043F\u0433\u0440\u0435\u0439\u0434\u0435\u0440",
        acquiredAt: Date.now()
      };
      player.inventory.unshift(wonInv);
      player.stats.upgradesWon += 1;
      if (targetItem.price >= player.stats.bestDropValue) {
        player.stats.bestDropValue = targetItem.price;
        player.stats.bestDropItemId = targetItem.id;
      }
      pushHistory(player, {
        type: "upgrade",
        title: "\u0423\u0441\u043F\u0435\u0448\u043D\u044B\u0439 \u0430\u043F\u0433\u0440\u0435\u0439\u0434",
        detail: `${sourceLabel} \u2192 ${targetItem.name} (${chance.toFixed(1)}%)`,
        targetItemId: targetItem.id,
        success: true,
        balanceDelta: -coinBoost
      });
    } else {
      pushHistory(player, {
        type: "upgrade",
        title: "\u041F\u0440\u043E\u0432\u0430\u043B \u0430\u043F\u0433\u0440\u0435\u0439\u0434\u0430",
        detail: `${sourceLabel} \u2192 ${targetItem.name} (${chance.toFixed(1)}%)`,
        targetItemId: targetItem.id,
        success: false,
        balanceDelta: -coinBoost
      });
    }
    saveDb(db);
    res.json({
      player: sanitizePlayer(player),
      isWin,
      rollDeg,
      rollPct,
      chance,
      targetItem
    });
  });
  app.post("/api/me/sell", requirePlayer, (req, res) => {
    const player = req.player;
    const rawUids = Array.isArray(req.body?.uids) ? req.body.uids : [];
    const uidSet = new Set(rawUids.filter((u) => typeof u === "string"));
    if (uidSet.size === 0) {
      res.json({ player: sanitizePlayer(player), earned: 0 });
      return;
    }
    let earned = 0;
    let soldCount = 0;
    for (const it of player.inventory) {
      if (uidSet.has(it.uid)) {
        const cat = ITEM_BY_ID[it.itemId];
        if (cat) {
          earned += cat.price;
          soldCount += 1;
        }
      }
    }
    if (soldCount === 0) {
      res.json({ player: sanitizePlayer(player), earned: 0 });
      return;
    }
    player.balance += earned;
    player.inventory = player.inventory.filter((it) => !uidSet.has(it.uid));
    pushHistory(player, {
      type: "sell",
      title: soldCount === 1 ? "\u041F\u0440\u043E\u0434\u0430\u0436\u0430 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430" : `\u041F\u0440\u043E\u0434\u0430\u0436\u0430 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u043E\u0432 (${soldCount})`,
      detail: `\u041F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${earned.toLocaleString("ru-RU")} $`,
      balanceDelta: earned
    });
    saveDb(db);
    res.json({ player: sanitizePlayer(player), earned });
  });
  app.post("/api/me/reset", requirePlayer, (req, res) => {
    const player = req.player;
    player.balance = 0;
    player.inventory = [];
    player.history = [];
    player.stats = { ...DEFAULT_STATS };
    player.daily = { ...DEFAULT_DAILY };
    saveDb(db);
    res.json({ player: sanitizePlayer(player) });
  });
  app.post("/api/me/requests", requirePlayer, (req, res) => {
    const player = req.player;
    const type = req.body?.type === "withdraw" ? "withdraw" : "deposit";
    const nickname = player.nickname;
    const amountRaw = Number(req.body?.amount);
    const amount = Number.isFinite(amountRaw) ? Math.round(amountRaw) : 0;
    const comment = safeStr(req.body?.comment, 300);
    if (!MC_NICKNAME_RE.test(nickname)) {
      res.status(400).json({
        error: "\u041D\u0438\u043A \u0432\u0430\u0448\u0435\u0433\u043E \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430 \u0434\u043E\u043B\u0436\u0435\u043D \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C 2\u201320 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432 (\u043B\u0430\u0442\u0438\u043D\u0438\u0446\u0430, \u0446\u0438\u0444\u0440\u044B \u0438\u043B\u0438 _)"
      });
      return;
    }
    if (amount <= 0 || amount > 1e9) {
      res.status(400).json({ error: "\u0421\u0443\u043C\u043C\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u0431\u044B\u0442\u044C \u043E\u0442 1 \u0434\u043E 1 000 000 000 $" });
      return;
    }
    if (type === "withdraw" && player.balance < amount) {
      res.status(400).json({ error: "\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0438\u0433\u0440\u043E\u0432\u044B\u0445 $ \u043D\u0430 \u0431\u0430\u043B\u0430\u043D\u0441\u0435 \u0434\u043B\u044F \u0432\u044B\u0432\u043E\u0434\u0430" });
      return;
    }
    const requestRecord = {
      id: generateUid("req"),
      playerId: player.id,
      nickname,
      type,
      amount,
      comment,
      status: "pending",
      createdAt: Date.now()
    };
    if (type === "withdraw") {
      player.balance = Math.max(0, player.balance - amount);
      pushHistory(player, {
        type: "withdraw",
        title: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0430 \u0432\u044B\u0432\u043E\u0434 (\u043E\u0436\u0438\u0434\u0430\u043D\u0438\u0435)",
        detail: `${nickname} \xB7 \u0437\u0430\u0440\u0435\u0437\u0435\u0440\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u043E ${amount.toLocaleString("ru-RU")} $`,
        balanceDelta: -amount
      });
    }
    db.requests.unshift(requestRecord);
    saveDb(db);
    res.status(201).json({
      player: sanitizePlayer(player),
      request: requestRecord,
      requests: db.requests.filter((r) => r.playerId === player.id)
    });
  });
  app.post("/api/plugin/poll", requirePlugin, (req, res) => {
    const now = Date.now();
    const limitRaw = Number(req.body?.limit ?? 10);
    const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(25, Math.round(limitRaw))) : 10;
    const tasks = [];
    const ordered = [...db.requests].sort((a, b) => a.createdAt - b.createdAt);
    let dirty = false;
    for (const r of ordered) {
      if (tasks.length >= limit) break;
      if (r.status !== "pending") continue;
      if (r.claimedAt && now - r.claimedAt < PLUGIN_CLAIM_LEASE_MS) continue;
      const owner = db.players.find((p) => p.id === r.playerId);
      if (!owner) continue;
      const targetNick = owner.nickname;
      if (!MC_NICKNAME_RE.test(targetNick) || !Number.isInteger(r.amount) || r.amount <= 0) {
        continue;
      }
      r.nickname = targetNick;
      r.claimedAt = now;
      dirty = true;
      tasks.push({
        id: r.id,
        type: r.type,
        nickname: targetNick,
        amount: r.amount,
        createdAt: r.createdAt
      });
    }
    if (dirty || now - lastPluginSavedAt > 2e4) {
      lastPluginSavedAt = now;
      saveDb(db);
    }
    res.json({ ok: true, tasks });
  });
  app.post("/api/plugin/complete", requirePlugin, (req, res) => {
    const requestId = safeStr(req.body?.requestId, 80);
    const success = Boolean(req.body?.success);
    const errorMessage = safeStr(req.body?.errorMessage, 240);
    const note = safeStr(req.body?.note, 240);
    if (!requestId) {
      res.status(400).json({ error: "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D requestId" });
      return;
    }
    const targetReq = db.requests.find((r) => r.id === requestId);
    if (!targetReq) {
      res.status(404).json({ error: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430" });
      return;
    }
    if (targetReq.status !== "pending") {
      res.json({ ok: true, alreadyResolved: true, status: targetReq.status });
      return;
    }
    const player = db.players.find((p) => p.id === targetReq.playerId) || db.players.find((p) => p.nickname.toLowerCase() === targetReq.nickname.toLowerCase());
    targetReq.resolvedAt = Date.now();
    targetReq.resolvedBy = "plugin";
    targetReq.claimedAt = void 0;
    if (success) {
      targetReq.status = "approved";
      targetReq.adminComment = note || (targetReq.type === "deposit" ? "\u041F\u043E\u043F\u043E\u043B\u043D\u0435\u043D\u043E \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0441 Minecraft-\u0441\u0435\u0440\u0432\u0435\u0440\u0430" : "\u0412\u044B\u0434\u0430\u043D\u043E \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u043D\u0430 Minecraft-\u0441\u0435\u0440\u0432\u0435\u0440\u0435");
      if (player) {
        if (targetReq.type === "deposit") {
          player.balance += targetReq.amount;
          pushHistory(player, {
            type: "deposit",
            title: "\u041F\u043E\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E (Minecraft)",
            detail: `${targetReq.nickname} \xB7 +${targetReq.amount.toLocaleString("ru-RU")} $`,
            balanceDelta: targetReq.amount
          });
        } else {
          pushHistory(player, {
            type: "withdraw",
            title: "\u0412\u044B\u0432\u043E\u0434 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D (Minecraft)",
            detail: `${targetReq.nickname} \xB7 \u0432\u044B\u0434\u0430\u043D\u043E ${targetReq.amount.toLocaleString("ru-RU")} $`,
            balanceDelta: 0
          });
        }
      }
    } else {
      targetReq.status = "rejected";
      targetReq.adminComment = errorMessage || (targetReq.type === "deposit" ? DEFAULT_INSUFFICIENT_MC_MSG : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u044B\u0434\u0430\u0442\u044C \u0441\u0440\u0435\u0434\u0441\u0442\u0432\u0430 \u043D\u0430 Minecraft-\u0441\u0435\u0440\u0432\u0435\u0440\u0435");
      if (player) {
        if (targetReq.type === "withdraw") {
          player.balance += targetReq.amount;
          pushHistory(player, {
            type: "withdraw",
            title: "\u0412\u044B\u0432\u043E\u0434 \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D \u2014 \u0432\u043E\u0437\u0432\u0440\u0430\u0442",
            detail: targetReq.adminComment,
            balanceDelta: targetReq.amount
          });
        } else {
          pushHistory(player, {
            type: "deposit",
            title: "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u043E\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F",
            detail: targetReq.adminComment,
            balanceDelta: 0
          });
        }
      }
    }
    saveDb(db);
    res.json({ ok: true, status: targetReq.status });
  });
  app.post("/api/admin/setup", (req, res) => {
    if (isAdminConfigured()) {
      res.status(409).json({ error: "PIN-\u043A\u043E\u0434 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430 \u0443\u0436\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D" });
      return;
    }
    const pin = safeStr(req.body?.pin, 64);
    if (pin.length < 4) {
      res.status(400).json({ error: "PIN-\u043A\u043E\u0434 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043D\u0435 \u043A\u043E\u0440\u043E\u0447\u0435 4 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432" });
      return;
    }
    const { salt, hash } = hashSecret(pin);
    db.adminPinSalt = salt;
    db.adminPinHash = hash;
    const token = issueSession("admin");
    res.status(201).json({ token, ok: true });
  });
  app.post("/api/admin/login", (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043F\u043E\u043F\u044B\u0442\u043E\u043A. \u041F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435 \u043F\u0430\u0440\u0443 \u043C\u0438\u043D\u0443\u0442." });
      return;
    }
    if (!isAdminConfigured()) {
      res.status(409).json({ error: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 PIN-\u043A\u043E\u0434 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430", needsSetup: true });
      return;
    }
    const pin = safeStr(req.body?.pin, 64);
    if (!verifyAdminPin(pin)) {
      recordFailedAttempt(ip);
      res.status(401).json({ error: "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 PIN-\u043A\u043E\u0434 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430" });
      return;
    }
    clearFailedAttempts(ip);
    const token = issueSession("admin");
    res.json({ token, ok: true });
  });
  app.post("/api/admin/logout", (req, res) => {
    const token = getBearerToken(req);
    if (token) revokeSession(token);
    res.json({ ok: true });
  });
  app.post("/api/admin/pin", requireAdmin, (req, res) => {
    if ((process.env.ADMIN_PIN || "").trim().length > 0) {
      res.status(400).json({ error: "PIN \u0437\u0430\u0434\u0430\u0451\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E \u043E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u044F ADMIN_PIN \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435" });
      return;
    }
    const newPin = safeStr(req.body?.pin, 64);
    if (newPin.length < 4) {
      res.status(400).json({ error: "PIN-\u043A\u043E\u0434 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043D\u0435 \u043A\u043E\u0440\u043E\u0447\u0435 4 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432" });
      return;
    }
    const { salt, hash } = hashSecret(newPin);
    db.adminPinSalt = salt;
    db.adminPinHash = hash;
    saveDb(db);
    res.json({ ok: true });
  });
  const getPluginStatus = () => {
    const envKey = (process.env.PLUGIN_API_KEY || "").trim();
    const lastSeenAt = db.pluginLastSeenAt ?? null;
    const online = lastSeenAt !== null && Date.now() - lastSeenAt <= PLUGIN_ONLINE_WINDOW_MS;
    return {
      configured: isPluginKeyConfigured(),
      usesEnv: envKey.length > 0,
      online,
      lastSeenAt,
      serverName: db.pluginServerName ?? null
    };
  };
  app.get("/api/admin/overview", requireAdmin, (_req, res) => {
    res.json({
      players: db.players.map(sanitizePlayer),
      requests: db.requests,
      cases: db.cases,
      plugin: getPluginStatus()
    });
  });
  app.post("/api/admin/plugin/generate-key", requireAdmin, (_req, res) => {
    if ((process.env.PLUGIN_API_KEY || "").trim().length > 0) {
      res.status(400).json({
        error: "\u041A\u043B\u044E\u0447 \u043F\u043B\u0430\u0433\u0438\u043D\u0430 \u0437\u0430\u0434\u0430\u0451\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E \u043E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u044F PLUGIN_API_KEY \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435"
      });
      return;
    }
    const rawKey = `hc_${crypto.randomBytes(24).toString("hex")}`;
    db.pluginKeyHash = hashToken(rawKey);
    saveDb(db);
    res.json({ ok: true, apiKey: rawKey, plugin: getPluginStatus() });
  });
  app.post("/api/admin/plugin/revoke-key", requireAdmin, (_req, res) => {
    if ((process.env.PLUGIN_API_KEY || "").trim().length > 0) {
      res.status(400).json({
        error: "\u041A\u043B\u044E\u0447 \u043F\u043B\u0430\u0433\u0438\u043D\u0430 \u0437\u0430\u0434\u0430\u0451\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E \u043E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u044F PLUGIN_API_KEY \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435"
      });
      return;
    }
    db.pluginKeyHash = void 0;
    saveDb(db);
    res.json({ ok: true, plugin: getPluginStatus() });
  });
  app.post("/api/admin/requests/:id/resolve", requireAdmin, (req, res) => {
    const reqId = safeStr(req.params.id, 80);
    const action = req.body?.action === "reject" ? "reject" : "approve";
    const adminComment = safeStr(req.body?.adminComment, 300);
    const targetReq = db.requests.find((r) => r.id === reqId && r.status === "pending");
    if (!targetReq) {
      res.status(404).json({ error: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u0438\u043B\u0438 \u0443\u0436\u0435 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u0430" });
      return;
    }
    const player = db.players.find((p) => p.id === targetReq.playerId) || db.players.find((p) => p.nickname.toLowerCase() === targetReq.nickname.toLowerCase());
    if (action === "approve") {
      targetReq.status = "approved";
      targetReq.adminComment = adminComment || void 0;
      targetReq.resolvedBy = "admin";
      targetReq.claimedAt = void 0;
      targetReq.resolvedAt = Date.now();
      if (player) {
        if (targetReq.type === "deposit") {
          player.balance += targetReq.amount;
          pushHistory(player, {
            type: "deposit",
            title: "\u041F\u043E\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u043E",
            detail: `${targetReq.nickname} \xB7 ${adminComment || "\u0417\u0430\u044F\u0432\u043A\u0430 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430 \u0430\u0434\u043C\u0438\u043D\u043E\u043C"}`,
            balanceDelta: targetReq.amount
          });
        } else {
          pushHistory(player, {
            type: "withdraw",
            title: "\u0412\u044B\u0432\u043E\u0434 \u043E\u0434\u043E\u0431\u0440\u0435\u043D",
            detail: `${targetReq.nickname} \xB7 ${adminComment || "\u0418\u0433\u0440\u043E\u0432\u044B\u0435 $ \u0441\u043F\u0438\u0441\u0430\u043D\u044B \u0430\u0434\u043C\u0438\u043D\u043E\u043C"}`,
            balanceDelta: 0
          });
        }
      }
    } else {
      targetReq.status = "rejected";
      targetReq.adminComment = adminComment || void 0;
      targetReq.resolvedBy = "admin";
      targetReq.claimedAt = void 0;
      targetReq.resolvedAt = Date.now();
      if (player) {
        if (targetReq.type === "withdraw") {
          player.balance += targetReq.amount;
          pushHistory(player, {
            type: "withdraw",
            title: "\u0412\u044B\u0432\u043E\u0434 \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D \u2014 \u0432\u043E\u0437\u0432\u0440\u0430\u0442",
            detail: adminComment || `\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u043E ${targetReq.amount.toLocaleString("ru-RU")} $`,
            balanceDelta: targetReq.amount
          });
        } else {
          pushHistory(player, {
            type: "deposit",
            title: "\u041F\u043E\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u043E",
            detail: adminComment || `\u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0430 \u0437\u0430\u044F\u0432\u043A\u0430 \u043D\u0430 ${targetReq.amount.toLocaleString("ru-RU")} $`,
            balanceDelta: 0
          });
        }
      }
    }
    saveDb(db);
    res.json({
      players: db.players.map(sanitizePlayer),
      requests: db.requests
    });
  });
  app.post("/api/admin/players", requireAdmin, (req, res) => {
    const nickname = safeStr(req.body?.nickname, 24);
    const startingBalanceRaw = Number(req.body?.startingBalance ?? 0);
    const startingBalance = Number.isFinite(startingBalanceRaw) ? Math.max(0, Math.round(startingBalanceRaw)) : 0;
    const password = typeof req.body?.password === "string" && req.body.password.length >= 4 ? req.body.password : void 0;
    if (nickname.length < 2) {
      res.status(400).json({ error: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0438\u043A \u0438\u0433\u0440\u043E\u043A\u0430 (\u043C\u0438\u043D\u0438\u043C\u0443\u043C 2 \u0441\u0438\u043C\u0432\u043E\u043B\u0430)" });
      return;
    }
    if (db.players.some((p) => p.nickname.toLowerCase() === nickname.toLowerCase())) {
      res.status(409).json({ error: "\u0418\u0433\u0440\u043E\u043A \u0441 \u0442\u0430\u043A\u0438\u043C \u043D\u0438\u043A\u043E\u043C \u0443\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442" });
      return;
    }
    const creds = password ? hashSecret(password) : void 0;
    const created = {
      id: generateUid("plr"),
      nickname,
      passwordSalt: creds?.salt,
      passwordHash: creds?.hash,
      balance: startingBalance,
      inventory: [],
      history: [],
      stats: { ...DEFAULT_STATS },
      daily: { ...DEFAULT_DAILY },
      createdAt: Date.now()
    };
    db.players.push(created);
    saveDb(db);
    res.status(201).json({
      created: sanitizePlayer(created),
      players: db.players.map(sanitizePlayer)
    });
  });
  app.post("/api/admin/players/balance", requireAdmin, (req, res) => {
    const nickname = safeStr(req.body?.nickname, 24);
    const mode = req.body?.mode === "credit" ? "credit" : "debit";
    const amountRaw = Number(req.body?.amount);
    const amount = Number.isFinite(amountRaw) ? Math.round(amountRaw) : 0;
    const reason = safeStr(req.body?.reason, 200);
    if (!nickname) {
      res.status(400).json({ error: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043D\u0438\u043A \u0438\u0433\u0440\u043E\u043A\u0430" });
      return;
    }
    if (amount <= 0) {
      res.status(400).json({ error: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u0443\u044E \u0441\u0443\u043C\u043C\u0443 \u0431\u043E\u043B\u044C\u0448\u0435 0 $" });
      return;
    }
    const target = db.players.find((p) => p.nickname.toLowerCase() === nickname.toLowerCase());
    if (!target) {
      res.status(404).json({ error: `\u0418\u0433\u0440\u043E\u043A \xAB${nickname}\xBB \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D` });
      return;
    }
    if (mode === "debit" && target.balance < amount) {
      res.status(400).json({
        error: `\u0423 \u0438\u0433\u0440\u043E\u043A\u0430 ${target.nickname} \u043D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0441\u0440\u0435\u0434\u0441\u0442\u0432 (\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E ${target.balance.toLocaleString("ru-RU")} $)`
      });
      return;
    }
    const delta = mode === "credit" ? amount : -amount;
    target.balance = Math.max(0, target.balance + delta);
    pushHistory(target, {
      type: mode === "credit" ? "admin_credit" : "admin_debit",
      title: mode === "credit" ? "\u041D\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u0435 \u0430\u0434\u043C\u0438\u043D\u043E\u043C" : "\u0421\u043D\u044F\u0442\u0438\u0435 \u0441\u043E \u0441\u0447\u0451\u0442\u0430 \u0430\u0434\u043C\u0438\u043D\u043E\u043C",
      detail: reason || `${target.nickname} \xB7 ${mode === "credit" ? "+" : "-"}${amount.toLocaleString("ru-RU")} $`,
      balanceDelta: delta
    });
    saveDb(db);
    res.json({
      players: db.players.map(sanitizePlayer),
      target: sanitizePlayer(target)
    });
  });
  app.post("/api/admin/players/:id/impersonate", requireAdmin, (req, res) => {
    const id = safeStr(req.params.id, 80);
    const target = db.players.find((p) => p.id === id);
    if (!target) {
      res.status(404).json({ error: "\u0418\u0433\u0440\u043E\u043A \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D" });
      return;
    }
    const playerToken = issueSession("player", target.id);
    setPlayerSessionCookie(res, playerToken);
    res.json({
      token: playerToken,
      player: sanitizePlayer(target),
      requests: db.requests.filter((r) => r.playerId === target.id)
    });
  });
  app.post("/api/admin/cases", requireAdmin, (req, res) => {
    const name = safeStr(req.body?.name, 60);
    const subtitle = safeStr(req.body?.subtitle, 100) || "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u0441\u0443\u043D\u0434\u0443\u043A";
    const priceRaw = Number(req.body?.price);
    const price = Number.isFinite(priceRaw) ? Math.max(1, Math.round(priceRaw)) : 100;
    const rawDrops = Array.isArray(req.body?.drops) ? req.body.drops : [];
    const drops = rawDrops.filter(
      (d) => d && typeof d.itemId === "string" && Boolean(ITEM_BY_ID[d.itemId]) && Number(d.weight) > 0
    ).map((d) => ({
      itemId: d.itemId,
      weight: Number(d.weight)
    }));
    if (!name || drops.length === 0) {
      res.status(400).json({ error: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u0435\u0439\u0441\u0430 \u0438 \u043C\u0438\u043D\u0438\u043C\u0443\u043C 1 \u043F\u0440\u0435\u0434\u043C\u0435\u0442" });
      return;
    }
    const validCollections = /* @__PURE__ */ new Set(["color", "limited", "special"]);
    const collection = validCollections.has(req.body?.collection) ? req.body.collection : "special";
    const image = safeStr(req.body?.image, 200);
    const safeImage = image.startsWith("/src/assets/") ? image : void 0;
    const created = {
      id: generateUid("case"),
      name,
      subtitle,
      price,
      image: safeImage,
      imageFilter: safeStr(req.body?.imageFilter, 120) || void 0,
      accentColor: safeStr(req.body?.accentColor, 20) || "#10B981",
      tierLabel: "\u0410\u0434\u043C\u0438\u043D-\u043A\u0435\u0439\u0441",
      collection,
      isCustom: true,
      drops
    };
    db.cases.unshift(created);
    saveDb(db);
    res.status(201).json({ created, cases: db.cases });
  });
  app.delete("/api/admin/cases/:id", requireAdmin, (req, res) => {
    const id = safeStr(req.params.id, 80);
    const idx = db.cases.findIndex((c) => c.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "\u041A\u0435\u0439\u0441 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D" });
      return;
    }
    db.cases.splice(idx, 1);
    saveDb(db);
    res.json({ cases: db.cases });
  });
  app.post("/api/admin/cases/restore", requireAdmin, (_req, res) => {
    const existingIds = new Set(db.cases.map((c) => c.id));
    const missing = structuredClone(DEFAULT_CASES).filter((c) => !existingIds.has(c.id));
    db.cases.push(...missing);
    saveDb(db);
    res.json({ cases: db.cases });
  });
  app.all("/api/*", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found" });
  });
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), "dist");
    app.use(express.static(distDir, { maxAge: "7d", index: false }));
    app.get("*", (_req, res) => {
      res.sendFile(path.resolve(distDir, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`HeliCases server listening on http://0.0.0.0:${PORT} (${IS_PROD ? "prod" : "dev"})`);
  });
}
startServer().catch((err) => {
  console.error("Fatal server startup error:", err);
  process.exit(1);
});
