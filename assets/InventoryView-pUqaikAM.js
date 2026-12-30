import { C as RotateCcw, E as __toESM, T as require_react, a as RARITY_ORDER, f as formatMoney, i as RARITY_CONFIG, m as vaultAudio, o as useGame, r as ItemIcon, s as require_jsx_runtime, v as ITEM_BY_ID, w as createLucideIcon } from "./index-C76aFLRB.js";
import { t as ArrowUpRight } from "./arrow-up-right-7mCx-yiK.js";
import { t as Trash2 } from "./trash-2-BQr-bX9R.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var History = createLucideIcon("history", [
	["path", {
		d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
		key: "1357e3"
	}],
	["path", {
		d: "M3 3v5h5",
		key: "1xhq8a"
	}],
	["path", {
		d: "M12 7v5l4 2",
		key: "1fdv2h"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SquareCheckBig = createLucideIcon("square-check-big", [["path", {
	d: "M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344",
	key: "2acyp4"
}], ["path", {
	d: "m9 11 3 3L22 4",
	key: "1pflzl"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Square = createLucideIcon("square", [["rect", {
	width: "18",
	height: "18",
	x: "3",
	y: "3",
	rx: "2",
	key: "afitv7"
}]]);
// src/components/InventoryView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var InventoryView = () => {
	const { inventory, history, stats, sellItems, sendToUpgrader, setActiveTab, resetProgress } = useGame();
	const [rarityFilter, setRarityFilter] = import_react.useState("all");
	const [sortMode, setSortMode] = import_react.useState("price_desc");
	const [selectedUids, setSelectedUids] = import_react.useState(/* @__PURE__ */ new Set());
	const [confirmAction, setConfirmAction] = import_react.useState(null);
	const enriched = import_react.useMemo(() => {
		return inventory.map((inv) => ({
			inv,
			item: ITEM_BY_ID[inv.itemId]
		})).filter((e) => Boolean(e.item));
	}, [inventory]);
	const filtered = import_react.useMemo(() => {
		return [...rarityFilter === "all" ? enriched : enriched.filter((e) => e.item.rarity === rarityFilter)].sort((a, b) => {
			if (sortMode === "price_desc") return b.item.price - a.item.price;
			if (sortMode === "price_asc") return a.item.price - b.item.price;
			return b.inv.acquiredAt - a.inv.acquiredAt;
		});
	}, [
		enriched,
		rarityFilter,
		sortMode
	]);
	const totalInventoryValue = import_react.useMemo(() => enriched.reduce((sum, e) => sum + e.item.price, 0), [enriched]);
	const validSelectedUids = import_react.useMemo(() => [...selectedUids].filter((uid) => inventory.some((it) => it.uid === uid)), [selectedUids, inventory]);
	const selectedValue = import_react.useMemo(() => {
		const set = new Set(validSelectedUids);
		return enriched.reduce((sum, e) => set.has(e.inv.uid) ? sum + e.item.price : sum, 0);
	}, [enriched, validSelectedUids]);
	const toggleSelect = (uid) => {
		vaultAudio.playClick();
		setSelectedUids((prev) => {
			const next = new Set(prev);
			if (next.has(uid)) next.delete(uid);
			else next.add(uid);
			return next;
		});
	};
	const handleSellSelected = () => {
		if (validSelectedUids.length === 0) return;
		sellItems(validSelectedUids);
		setSelectedUids(/* @__PURE__ */ new Set());
	};
	const handleConfirm = () => {
		if (confirmAction === "sell_all") {
			sellItems(enriched.map((e) => e.inv.uid));
			setSelectedUids(/* @__PURE__ */ new Set());
		} else if (confirmAction === "reset") {
			resetProgress();
			setSelectedUids(/* @__PURE__ */ new Set());
		}
		setConfirmAction(null);
	};
	const bestDropItem = stats.bestDropItemId ? ITEM_BY_ID[stats.bestDropItemId] : null;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "font-display text-2xl font-bold text-white sm:text-3xl",
					children: "Инвентарь"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1 text-sm text-slate-400",
					children: "Управляйте собранными предметами, отправляйте их в апгрейдер или продавайте за игровые $."
				})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => {
						vaultAudio.playClick();
						setConfirmAction("reset");
					},
					className: "inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.08] bg-[#13171D] px-3.5 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-rose-500/40 hover:text-rose-300",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-3.5 w-3.5" }), "Сбросить прогресс"]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "grid grid-cols-2 gap-4 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mc-panel p-5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-slate-400",
							children: "Предметов"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "font-mono-num mt-1 text-2xl font-bold text-white",
							children: enriched.length
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mc-panel p-5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-slate-400",
							children: "Общая стоимость"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "font-mono-num mt-1 text-2xl font-bold text-amber-400",
							children: formatMoney(totalInventoryValue)
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mc-panel p-5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-slate-400",
							children: "Успешных апгрейдов"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "font-mono-num mt-1 text-2xl font-bold text-emerald-400",
							children: stats.upgradesWon
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mc-panel p-5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-slate-400",
							children: "Лучший трофей"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-1 truncate text-base font-semibold text-white",
							children: bestDropItem ? bestDropItem.name : "Пока нет"
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "mc-panel mt-5 flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-center gap-1",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setRarityFilter("all"),
						className: `rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${rarityFilter === "all" ? "bg-emerald-500 text-[#062016]" : "bg-[#0B0D10] text-slate-400 hover:text-white"}`,
						children: [
							"Все (",
							enriched.length,
							")"
						]
					}), RARITY_ORDER.map((rid) => {
						const r = RARITY_CONFIG[rid];
						const active = rarityFilter === rid;
						return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setRarityFilter(rid),
							style: active ? {
								backgroundColor: r.color,
								color: "#0B0D10"
							} : void 0,
							className: `rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${active ? "font-semibold" : "bg-[#0B0D10] text-slate-400 hover:text-white"}`,
							children: r.label
						}, rid);
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
							value: sortMode,
							onChange: (e) => setSortMode(e.target.value),
							className: "rounded-lg border border-white/[0.08] bg-[#0B0D10] px-3 py-1.5 text-xs text-slate-200 focus:border-emerald-500/60 focus:outline-none",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "price_desc",
									children: "Сначала дорогие"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "price_asc",
									children: "Сначала дешёвые"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "newest",
									children: "Сначала новые"
								})
							]
						}),
						validSelectedUids.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: handleSellSelected,
							className: "whitespace-nowrap rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-[#1E1404] hover:bg-amber-400",
							children: [
								"Продать выбранные (",
								formatMoney(selectedValue),
								")"
							]
						}),
						enriched.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								vaultAudio.playClick();
								setConfirmAction("sell_all");
							},
							className: "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-400/40 bg-amber-500/10 px-3.5 py-1.5 text-xs font-medium text-amber-300 hover:bg-amber-500/20",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-3.5 w-3.5" }), "Продать всё"]
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("section", {
				className: "mt-5",
				children: filtered.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex min-h-[240px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.1] bg-[#13171D] p-8 text-center",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-base font-medium text-white",
							children: "Здесь пока пусто"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-1 text-sm text-slate-400",
							children: enriched.length === 0 ? "Откройте кейс или заберите ежедневный сундук, чтобы пополнить коллекцию." : "Нет предметов выбранной редкости."
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setActiveTab("cases"),
							className: "mt-4 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#062016] hover:bg-emerald-400",
							children: ["Перейти к кейсам", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowUpRight, { className: "h-4 w-4" })]
						})
					]
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
					children: filtered.map(({ inv, item }) => {
						const r = RARITY_CONFIG[item.rarity];
						const isSelected = selectedUids.has(inv.uid);
						return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: `relative flex flex-col p-3.5 ${isSelected ? "mc-slot-active-gold" : "mc-slot"}`,
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "absolute top-0 right-0 left-0 h-[2px]",
									style: { backgroundColor: r.color }
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => toggleSelect(inv.uid),
									className: "absolute top-3 right-3 text-slate-500 hover:text-amber-400",
									"aria-label": `Выбрать ${item.name}`,
									children: isSelected ? /* @__PURE__ */ import_jsx_runtime.jsx(SquareCheckBig, { className: "h-4 w-4 text-amber-400" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Square, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-col items-center text-center",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "p-1",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(ItemIcon, {
												type: item.icon,
												enchanted: item.enchanted,
												shadow: false,
												lazy: true,
												className: "h-16 w-16"
											})
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "mt-2 text-[11px] font-medium",
											style: { color: r.color },
											children: r.label
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
											className: "mt-0.5 w-full truncate text-sm font-semibold text-white",
											children: item.name
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "mt-0.5 w-full truncate text-[11px] text-slate-500",
											children: inv.source
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "font-mono-num mt-2 text-sm font-bold text-amber-400",
											children: formatMoney(item.price)
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "mt-3 flex flex-col gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => sendToUpgrader(inv.uid),
										className: "w-full rounded-md bg-emerald-500/15 py-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25",
										children: "В апгрейдер"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => sellItems([inv.uid]),
										className: "w-full rounded-md border border-white/[0.08] bg-[#0B0D10] py-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-amber-300",
										children: "Продать"
									})]
								})
							]
						}, inv.uid);
					})
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "mt-12 rounded-2xl border border-white/[0.08] bg-[#13171D] p-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mb-4 flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(History, { className: "h-4 w-4 text-slate-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "font-display text-lg font-bold text-white",
						children: "История ваших действий"
					})]
				}), history.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-slate-500",
					children: "Здесь появятся ваши открытия кейсов, апгрейды и продажи."
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "divide-y divide-white/[0.06]",
					children: history.slice(0, 15).map((ev) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col justify-between gap-2 py-3 text-sm sm:flex-row sm:items-center",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-medium text-white",
								children: ev.title
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								"aria-hidden": "true",
								className: "mx-2 text-white/20",
								children: "·"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-slate-400",
								children: ev.detail
							})
						] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-4 text-xs",
							children: [ev.balanceDelta !== 0 && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: `font-mono-num font-semibold ${ev.balanceDelta > 0 ? "text-emerald-400" : "text-slate-400"}`,
								children: ev.balanceDelta > 0 ? `+${formatMoney(ev.balanceDelta)}` : formatMoney(ev.balanceDelta)
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono-num text-slate-500",
								children: new Date(ev.timestamp).toLocaleTimeString("ru-RU", {
									hour: "2-digit",
									minute: "2-digit"
								})
							})]
						})]
					}, ev.id))
				})]
			}),
			confirmAction && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4",
				onClick: () => setConfirmAction(null),
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "animate-fade-up w-full max-w-md rounded-2xl border border-white/[0.12] bg-[#13171D] p-6",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "font-display text-lg font-bold text-white",
							children: confirmAction === "sell_all" ? "Продать весь инвентарь?" : "Сбросить весь прогресс?"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-2 text-sm text-slate-400",
							children: confirmAction === "sell_all" ? `Будет продано ${enriched.length} предметов на общую сумму ${formatMoney(totalInventoryValue)}.` : "Баланс вернётся к стартовым 2 500 $, история и статистика будут очищены."
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-6 flex items-center justify-end gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setConfirmAction(null),
								className: "rounded-lg border border-white/[0.1] bg-[#1A2029] px-4 py-2 text-sm font-medium text-slate-200 hover:bg-[#232A36]",
								children: "Отмена"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: handleConfirm,
								className: `rounded-lg px-4 py-2 text-sm font-semibold ${confirmAction === "sell_all" ? "bg-amber-500 text-[#1E1404] hover:bg-amber-400" : "bg-rose-500 text-white hover:bg-rose-400"}`,
								children: confirmAction === "sell_all" ? "Продать всё" : "Сбросить"
							})]
						})
					]
				})
			})
		]
	});
};
export { InventoryView };
