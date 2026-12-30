import { C as Search, D as require_react, E as createLucideIcon, O as __toESM, _ as CATALOG_ITEMS, a as RARITY_ORDER, d as findClosestTargetForMultiplier, f as formatMoney, i as RARITY_CONFIG, l as calculateUpgradeChance, m as vaultAudio, o as useGame, r as ItemIcon, s as require_jsx_runtime, t as ParticleBurst, u as calculateUpgradeMultiplier, v as ITEM_BY_ID, y as X } from "./index-C37Pe77M.js";
import { t as Trash2 } from "./trash-2-Dma17qGs.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowDownUp = createLucideIcon("arrow-down-up", [
	["path", {
		d: "m3 16 4 4 4-4",
		key: "1co6wj"
	}],
	["path", {
		d: "M7 20V4",
		key: "1yoxec"
	}],
	["path", {
		d: "m21 8-4-4-4 4",
		key: "1c9v7m"
	}],
	["path", {
		d: "M17 4v16",
		key: "7dpous"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowUpDown = createLucideIcon("arrow-up-down", [
	["path", {
		d: "m21 16-4 4-4-4",
		key: "f6ql7i"
	}],
	["path", {
		d: "M17 20V4",
		key: "1ejh1v"
	}],
	["path", {
		d: "m3 8 4-4 4 4",
		key: "11wl7u"
	}],
	["path", {
		d: "M7 4v16",
		key: "1glfcx"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sparkles = createLucideIcon("sparkles", [
	["path", {
		d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
		key: "1s2grr"
	}],
	["path", {
		d: "M20 2v4",
		key: "1rf3ol"
	}],
	["path", {
		d: "M22 4h-4",
		key: "gwowj6"
	}],
	["circle", {
		cx: "4",
		cy: "20",
		r: "2",
		key: "6kqj1y"
	}]
]);
// src/components/UpgraderView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var WHEEL_SIZE = 264;
var WHEEL_CENTER = WHEEL_SIZE / 2;
var WHEEL_RADIUS = 104;
var CIRCUMFERENCE = 2 * Math.PI * WHEEL_RADIUS;
var INVENTORY_MIN_SLOTS = 15;
var TARGET_MIN_SLOTS = 20;
var MAX_SOURCE_ITEMS = 10;
var UpgraderView = () => {
	const { balance, inventory, fastSpin, preselectedUpgradeUid, clearPreselectedUpgrade, adjustBalance, addItemToInventory, removeItemsFromInventory, recordHistory, updateStats, setActiveTab, pushToast } = useGame();
	const [selectedUids, setSelectedUids] = import_react.useState([]);
	const [coinBoost, setCoinBoost] = import_react.useState(0);
	const [targetItem, setTargetItem] = import_react.useState(() => ITEM_BY_ID["netherite_sword"] ?? CATALOG_ITEMS[CATALOG_ITEMS.length - 10]);
	const [invertSector, setInvertSector] = import_react.useState(false);
	const [rarityFilter, setRarityFilter] = import_react.useState("all");
	const [searchQuery, setSearchQuery] = import_react.useState("");
	const [invSortDesc, setInvSortDesc] = import_react.useState(true);
	const [status, setStatus] = import_react.useState("idle");
	const [needleAngle, setNeedleAngle] = import_react.useState(180);
	const [lastOutcome, setLastOutcome] = import_react.useState(null);
	const [burstActive, setBurstActive] = import_react.useState(false);
	const [shakeKey, setShakeKey] = import_react.useState(0);
	const timersRef = import_react.useRef([]);
	const baseTurnsRef = import_react.useRef(0);
	const clearTimers = () => {
		timersRef.current.forEach((id) => window.clearTimeout(id));
		timersRef.current = [];
	};
	import_react.useEffect(() => () => clearTimers(), []);
	import_react.useEffect(() => {
		if (preselectedUpgradeUid) {
			const exists = inventory.find((it) => it.uid === preselectedUpgradeUid);
			if (exists) {
				setSelectedUids([exists.uid]);
				const cat = ITEM_BY_ID[exists.itemId];
				if (cat) setTargetItem(findClosestTargetForMultiplier(cat.price, 2));
				setCoinBoost(0);
				setStatus("idle");
				setLastOutcome(null);
			}
			clearPreselectedUpgrade();
		}
	}, [
		preselectedUpgradeUid,
		inventory,
		clearPreselectedUpgrade
	]);
	import_react.useEffect(() => {
		if (status === "spinning") return;
		setSelectedUids((prev) => {
			const filtered = prev.filter((uid) => inventory.some((it) => it.uid === uid));
			return filtered.length === prev.length ? prev : filtered;
		});
	}, [inventory, status]);
	const selectedUidSet = import_react.useMemo(() => new Set(selectedUids), [selectedUids]);
	const selectedEntries = import_react.useMemo(() => selectedUids.map((uid) => {
		const inv = inventory.find((it) => it.uid === uid);
		const item = inv ? ITEM_BY_ID[inv.itemId] : null;
		return inv && item ? {
			inv,
			item
		} : null;
	}).filter((e) => Boolean(e)), [selectedUids, inventory]);
	const sourceItemsTotal = import_react.useMemo(() => selectedEntries.reduce((sum, e) => sum + e.item.price, 0), [selectedEntries]);
	const maxTargetPrice = import_react.useMemo(() => Math.max(...CATALOG_ITEMS.map((it) => it.price)), []);
	const maxBoost = Math.max(0, Math.min(balance, Math.max(0, maxTargetPrice - sourceItemsTotal - 1)));
	import_react.useEffect(() => {
		if (coinBoost > maxBoost) setCoinBoost(maxBoost);
	}, [maxBoost, coinBoost]);
	const inputValue = sourceItemsTotal + coinBoost;
	import_react.useEffect(() => {
		if (status === "spinning" || inputValue <= 0) return;
		if (targetItem.price <= inputValue) {
			const next = CATALOG_ITEMS.filter((it) => it.price > inputValue).sort((a, b) => a.price - b.price)[0];
			if (next && next.id !== targetItem.id) setTargetItem(next);
		}
	}, [
		inputValue,
		targetItem,
		status
	]);
	const isTargetValid = targetItem.price > inputValue;
	const chance = inputValue > 0 && isTargetValid ? calculateUpgradeChance(inputValue, targetItem.price) : 0;
	const multiplier = inputValue > 0 && isTargetValid ? calculateUpgradeMultiplier(inputValue, targetItem.price) : 0;
	const canUpgrade = status !== "spinning" && inputValue > 0 && isTargetValid && coinBoost <= balance && (selectedEntries.length > 0 || coinBoost > 0);
	const sortedInventory = import_react.useMemo(() => {
		return [...inventory].map((inv) => ({
			inv,
			item: ITEM_BY_ID[inv.itemId]
		})).filter((entry) => Boolean(entry.item)).sort((a, b) => invSortDesc ? b.item.price - a.item.price : a.item.price - b.item.price);
	}, [inventory, invSortDesc]);
	const filteredTargets = import_react.useMemo(() => {
		const q = searchQuery.trim().toLowerCase();
		return CATALOG_ITEMS.filter((item) => {
			if (rarityFilter !== "all" && item.rarity !== rarityFilter) return false;
			if (q && !item.name.toLowerCase().includes(q)) return false;
			return true;
		}).sort((a, b) => a.price - b.price);
	}, [rarityFilter, searchQuery]);
	const handleToggleSource = (uid) => {
		if (status === "spinning") return;
		setStatus("idle");
		setLastOutcome(null);
		setSelectedUids((prev) => {
			if (prev.includes(uid)) return prev.filter((id) => id !== uid);
			if (prev.length >= MAX_SOURCE_ITEMS) {
				pushToast(`В апгрейдер можно загрузить максимум ${MAX_SOURCE_ITEMS} предметов`, "neutral");
				return prev;
			}
			const next = [...prev, uid];
			const sum = next.reduce((acc, id) => {
				const inv = inventory.find((it) => it.uid === id);
				return acc + (inv ? ITEM_BY_ID[inv.itemId]?.price ?? 0 : 0);
			}, 0) + coinBoost;
			if (targetItem.price <= sum) {
				const upgraded = findClosestTargetForMultiplier(sum, 2);
				if (upgraded.price > sum) setTargetItem(upgraded);
			}
			return next;
		});
	};
	const handleClearSources = () => {
		if (status === "spinning") return;
		setSelectedUids([]);
		setCoinBoost(0);
		setStatus("idle");
		setLastOutcome(null);
	};
	const handleSelectTarget = (item) => {
		if (status === "spinning") return;
		if (inputValue > 0 && item.price <= inputValue) {
			pushToast("Целевой предмет должен быть дороже вашего вклада", "neutral");
			return;
		}
		setTargetItem(item);
		setStatus("idle");
		setLastOutcome(null);
	};
	const applyMultiplier = (mult) => {
		if (status === "spinning") return;
		const picked = findClosestTargetForMultiplier(inputValue > 0 ? inputValue : 250, mult);
		if (picked.price > inputValue) {
			setTargetItem(picked);
			setStatus("idle");
			setLastOutcome(null);
		}
	};
	const applyChancePercent = (pct) => {
		if (status === "spinning") return;
		const clamped = Math.max(1, Math.min(80, pct));
		const desiredPrice = (inputValue > 0 ? inputValue : 250) * .95 * 100 / clamped;
		const candidates = CATALOG_ITEMS.filter((it) => it.price > inputValue);
		if (candidates.length === 0) return;
		let best = candidates[0];
		let bestDiff = Math.abs(best.price - desiredPrice);
		for (const item of candidates) {
			const diff = Math.abs(item.price - desiredPrice);
			if (diff < bestDiff) {
				best = item;
				bestDiff = diff;
			}
		}
		setTargetItem(best);
		setStatus("idle");
		setLastOutcome(null);
	};
	const runUpgrade = () => {
		if (!canUpgrade) return;
		clearTimers();
		setBurstActive(false);
		setStatus("spinning");
		setLastOutcome(null);
		const lockedUids = [...selectedUids];
		const lockedCount = selectedEntries.length;
		const lockedFirstName = selectedEntries[0]?.item.name ?? formatMoney(coinBoost);
		const lockedBoost = coinBoost;
		const lockedTarget = targetItem;
		const lockedChance = chance;
		const lockedInverted = invertSector;
		if (lockedBoost > 0) adjustBalance(-lockedBoost);
		const rollDeg = Number((Math.random() * 360).toFixed(2));
		const isWin = Math.abs((rollDeg - (lockedInverted ? 0 : 180) + 540) % 360 - 180) <= lockedChance / 100 * 360 / 2;
		const rollPct = Number((rollDeg / 360 * 100).toFixed(1));
		baseTurnsRef.current += fastSpin ? 3 : 5;
		const finalAngle = baseTurnsRef.current * 360 + rollDeg;
		const durationMs = fastSpin ? 1300 : 4e3;
		const tickCount = fastSpin ? 11 : 28;
		for (let i = 1; i <= tickCount; i++) {
			const progress = i / tickCount;
			const t = 80 + (durationMs - 140) * Math.pow(progress, 2.35);
			const tid = window.setTimeout(() => {
				vaultAudio.playWheelTick(progress);
			}, t);
			timersRef.current.push(tid);
		}
		window.requestAnimationFrame(() => {
			setNeedleAngle(finalAngle);
		});
		const endTid = window.setTimeout(() => {
			if (lockedUids.length > 0) removeItemsFromInventory(lockedUids);
			setSelectedUids([]);
			setCoinBoost(0);
			setLastOutcome({
				won: isWin,
				targetName: lockedTarget.name,
				rollPct
			});
			updateStats((prev) => ({
				...prev,
				upgradesAttempted: prev.upgradesAttempted + 1,
				upgradesWon: prev.upgradesWon + (isWin ? 1 : 0)
			}));
			const sourceLabel = lockedCount > 1 ? `${lockedCount} предм. (${formatMoney(sourceItemsTotal)})` : lockedFirstName;
			if (isWin) {
				addItemToInventory(lockedTarget, "Апгрейдер");
				setStatus("won");
				setBurstActive(true);
				vaultAudio.playDropReveal(Math.max(3, RARITY_CONFIG[lockedTarget.rarity].rank));
				pushToast(`Успех! «${lockedTarget.name}» добавлен в инвентарь`, "success");
				recordHistory({
					type: "upgrade",
					title: "Успешный апгрейд",
					detail: `${sourceLabel} → ${lockedTarget.name} (${lockedChance.toFixed(1)}%)`,
					targetItemId: lockedTarget.id,
					success: true,
					balanceDelta: -lockedBoost
				});
				const burstOff = window.setTimeout(() => setBurstActive(false), 1200);
				timersRef.current.push(burstOff);
			} else {
				setStatus("lost");
				setShakeKey((k) => k + 1);
				vaultAudio.playLose();
				pushToast("Провал! Предметы сгорели. Попробуйте ещё раз.", "error");
				recordHistory({
					type: "upgrade",
					title: "Провал апгрейда",
					detail: `${sourceLabel} → ${lockedTarget.name} (${lockedChance.toFixed(1)}%)`,
					targetItemId: lockedTarget.id,
					success: false,
					balanceDelta: -lockedBoost
				});
			}
		}, durationMs + 140);
		timersRef.current.push(endTid);
	};
	const arcDeg = chance / 100 * 360;
	const winArcLength = chance / 100 * CIRCUMFERENCE;
	const winArcRotation = invertSector ? -90 - arcDeg / 2 : 90 - arcDeg / 2;
	const targetRarity = RARITY_CONFIG[targetItem.rarity];
	const invEmptySlots = Math.max(0, INVENTORY_MIN_SLOTS - sortedInventory.length);
	const targetEmptySlots = Math.max(0, TARGET_MIN_SLOTS - filteredTargets.length);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "mx-auto max-w-[1320px] px-4 py-5 sm:px-6 lg:px-8",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(ParticleBurst, {
				active: burstActive,
				color: targetRarity.color,
				secondaryColor: "#EAB308",
				count: 18
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: status === "lost" ? "animate-lose-shake" : "",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid items-stretch gap-4 lg:grid-cols-12",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mc-well relative flex min-h-[264px] flex-col items-center justify-center overflow-hidden p-4 text-center lg:col-span-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "absolute top-3 right-3 left-3 flex items-center justify-between text-[11px] text-slate-400",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "font-mono-num",
									children: [
										"Выбрано: ",
										/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
											className: "text-white",
											children: selectedEntries.length
										}),
										" / ",
										MAX_SOURCE_ITEMS
									]
								}), selectedEntries.length > 0 && status !== "spinning" && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: handleClearSources,
									className: "inline-flex items-center gap-1 text-slate-400 hover:text-rose-300",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-3 w-3" }), "Очистить"]
								})]
							}), selectedEntries.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: "./src/assets/minecraft/netherite_pickaxe.png",
								alt: "",
								"aria-hidden": "true",
								className: "mc-pixel pointer-events-none absolute h-36 w-36 opacity-[0.06]"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative z-10 flex flex-col items-center",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
										viewBox: "0 0 64 58",
										className: "h-14 w-14",
										fill: "none",
										"aria-hidden": "true",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("path", {
												d: "M14 10 L32 24 L50 10 L50 20 L32 34 L14 20 Z",
												fill: "#715808",
												style: { animation: "chevron-pulse 1.8s ease-in-out infinite 0s" }
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", {
												d: "M14 22 L32 36 L50 22 L50 32 L32 46 L14 32 Z",
												fill: "#CA8A04",
												style: { animation: "chevron-pulse 1.8s ease-in-out infinite 0.2s" }
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", {
												d: "M14 34 L32 48 L50 34 L50 44 L32 58 L14 44 Z",
												fill: "#FACC15",
												style: { animation: "chevron-pulse 1.8s ease-in-out infinite 0.4s" }
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "mt-3 text-xs font-medium text-slate-300",
										children: [
											"Выберите до ",
											MAX_SOURCE_ITEMS,
											" предметов"
										]
									}),
									status === "won" && lastOutcome && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "mt-2 rounded-[3px] border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300",
										children: [
											"«",
											lastOutcome.targetName,
											"» отправлен в инвентарь"
										]
									})
								]
							})] }) : selectedEntries.length === 1 ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "pointer-events-none absolute inset-0",
									style: { background: `radial-gradient(circle at 50% 55%, ${RARITY_CONFIG[selectedEntries[0].item.rarity].glow} 0%, transparent 65%)` }
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(ItemIcon, {
									type: selectedEntries[0].item.icon,
									enchanted: selectedEntries[0].item.enchanted,
									className: "relative z-10 h-28 w-28 animate-float-slow"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "relative z-10 mt-2 text-sm font-semibold text-white",
									children: selectedEntries[0].item.name
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-mono-num relative z-10 mt-1 text-base font-bold text-amber-400",
									children: formatMoney(selectedEntries[0].item.price)
								})
							] }) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative z-10 mt-6 flex w-full flex-col items-center",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "grid w-full grid-cols-5 gap-1.5",
									children: selectedEntries.map(({ inv, item }) => {
										const r = RARITY_CONFIG[item.rarity];
										return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											disabled: status === "spinning",
											onClick: () => handleToggleSource(inv.uid),
											title: `Убрать ${item.name} (${formatMoney(item.price)})`,
											className: "group relative flex aspect-square flex-col items-center justify-center rounded-[3px] border border-white/[0.12] bg-[#161B23] p-1 hover:border-rose-400/60",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "absolute top-0 right-0 left-0 h-[2px]",
													style: { backgroundColor: r.color }
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx(ItemIcon, {
													type: item.icon,
													enchanted: false,
													shadow: false,
													className: "h-8 w-8"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "absolute -top-1 -right-1 hidden h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-white group-hover:flex",
													children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-2.5 w-2.5" })
												})
											]
										}, inv.uid);
									})
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "font-mono-num mt-3 text-base font-bold text-amber-400",
									children: ["Сумма: ", formatMoney(sourceItemsTotal)]
								})]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative flex min-h-[264px] flex-col items-center justify-center lg:col-span-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative flex h-[264px] w-[264px] items-center justify-center",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
										width: WHEEL_SIZE,
										height: WHEEL_SIZE,
										viewBox: `0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`,
										className: "overflow-visible",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("defs", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
												id: "goldArcGrad",
												x1: "0%",
												y1: "0%",
												x2: "100%",
												y2: "0%",
												children: [
													/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
														offset: "0%",
														stopColor: "#FDE047"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
														offset: "50%",
														stopColor: "#F59E0B"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
														offset: "100%",
														stopColor: "#EA580C"
													})
												]
											}) }),
											/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: WHEEL_CENTER,
												cy: WHEEL_CENTER,
												r: 124,
												fill: "none",
												stroke: "#1E232D",
												strokeWidth: "2"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: WHEEL_CENTER,
												cy: WHEEL_CENTER,
												r: WHEEL_RADIUS,
												fill: "#101318",
												stroke: "#1D222B",
												strokeWidth: "22"
											}),
											chance > 0 && status !== "won" && status !== "lost" && /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: WHEEL_CENTER,
												cy: WHEEL_CENTER,
												r: WHEEL_RADIUS,
												fill: "none",
												stroke: "url(#goldArcGrad)",
												strokeWidth: "22",
												strokeDasharray: `${winArcLength} ${CIRCUMFERENCE}`,
												transform: `rotate(${winArcRotation} ${WHEEL_CENTER} ${WHEEL_CENTER})`,
												style: { transition: status === "spinning" ? "none" : "stroke-dasharray 0.25s ease, stroke 0.2s ease" }
											}),
											(status === "won" || status === "lost") && /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: WHEEL_CENTER,
												cy: WHEEL_CENTER,
												r: WHEEL_RADIUS,
												fill: "none",
												stroke: status === "won" ? "#10B981" : "#F43F5E",
												strokeWidth: "22"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: WHEEL_CENTER,
												cy: WHEEL_CENTER,
												r: 86,
												fill: "#0D0F13",
												stroke: "#262C37",
												strokeWidth: "1.5"
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "pointer-events-none absolute inset-0",
										style: {
											transform: `rotate(${needleAngle}deg)`,
											transition: `transform ${status === "spinning" ? fastSpin ? 1.25 : 3.95 : .35}s cubic-bezier(0.12, 0.86, 0.16, 1)`,
											willChange: "transform"
										},
										children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "absolute top-[11px] left-1/2 -translate-x-1/2",
											children: /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "h-0 w-0 border-x-[9px] border-t-[20px] border-x-transparent border-t-yellow-300 drop-shadow-[0_0_8px_rgba(250,204,21,0.9)]" })
										})
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "pointer-events-none absolute flex flex-col items-center justify-center px-4 text-center",
										children: status === "won" && lastOutcome ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "mb-1 h-5 w-5 text-emerald-400" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-2xl font-extrabold tracking-wider text-emerald-400",
												children: "УСПЕХ!"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "font-mono-num mt-0.5 text-[11px] text-slate-300",
												children: [
													"Ролл ",
													lastOutcome.rollPct.toFixed(1),
													"%"
												]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "mt-1 text-[10px] font-semibold text-emerald-300",
												children: "В инвентаре"
											})
										] }) : status === "lost" && lastOutcome ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-2xl font-extrabold tracking-wider text-rose-400",
											children: "ПРОВАЛ"
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "font-mono-num mt-0.5 text-[11px] text-slate-400",
											children: [
												"Ролл ",
												lastOutcome.rollPct.toFixed(1),
												"%"
											]
										})] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-mono-num text-4xl font-bold tracking-tight text-amber-400",
											children: chance > 0 ? `${chance.toFixed(2)}%` : "0.00%"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "mt-1 text-[11px] font-medium text-slate-400",
											children: chance > 0 ? `Шанс · ×${multiplier.toFixed(2)}` : "Шанс прокачки"
										})] })
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								disabled: status === "spinning",
								onClick: () => setInvertSector((v) => !v),
								className: "mt-1 inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-400 transition-colors hover:text-amber-300 disabled:opacity-40",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowUpDown, { className: "h-3 w-3" }), invertSector ? "Сектор сверху" : "Сектор снизу"]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mc-well relative flex min-h-[264px] flex-col items-center justify-center overflow-hidden p-5 text-center lg:col-span-4",
							style: { background: `radial-gradient(circle at 50% 55%, ${targetRarity.glow} 0%, #0E1015 72%)` },
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "absolute top-3 right-3 left-3 flex items-center justify-between text-[11px]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-medium",
										style: { color: targetRarity.color },
										children: targetRarity.label
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono-num text-slate-400",
										children: targetItem.shortDesc
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(ItemIcon, {
									type: targetItem.icon,
									enchanted: targetItem.enchanted,
									className: "relative z-10 h-28 w-28 animate-float-slow"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "relative z-10 mt-3 text-base font-bold text-white",
									children: targetItem.name
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-mono-num relative z-10 mt-1 text-lg font-bold text-amber-400",
									children: formatMoney(targetItem.price)
								})
							]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-4 grid items-center gap-4 lg:grid-cols-12",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mc-panel flex flex-col justify-center px-4 py-3 lg:col-span-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between text-[11px]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-slate-400",
									children: "Доплата игровыми $"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "font-mono-num flex items-center gap-1 text-white",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
										className: "text-amber-400",
										children: formatMoney(coinBoost)
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-slate-500",
										children: ["/ ", formatMoney(balance)]
									})]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "range",
								min: 0,
								max: maxBoost,
								step: Math.max(10, Math.round(maxBoost / 100) || 10),
								value: Math.min(coinBoost, maxBoost),
								disabled: status === "spinning" || maxBoost === 0,
								onChange: (e) => {
									setCoinBoost(Number(e.target.value));
									setStatus("idle");
									setLastOutcome(null);
								},
								className: "range-gold mt-2.5 w-full"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "lg:col-span-4",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: runUpgrade,
								disabled: !canUpgrade,
								className: "mc-btn-gold flex w-full items-center justify-center gap-2 px-6 py-3.5 text-lg font-extrabold tracking-wide uppercase",
								children: status === "spinning" ? "Прокачка..." : "Прокачать"
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mc-panel flex flex-wrap items-center justify-between gap-1 p-1.5 lg:col-span-4",
							children: [
								{
									label: "×1.5",
									action: () => applyMultiplier(1.5),
									active: inputValue > 0 && Math.abs(multiplier - 1.5) < .2
								},
								{
									label: "×2",
									action: () => applyMultiplier(2),
									active: inputValue > 0 && Math.abs(multiplier - 2) < .2
								},
								{
									label: "×5",
									action: () => applyMultiplier(5),
									active: inputValue > 0 && Math.abs(multiplier - 5) < .4
								},
								{
									label: "25%",
									action: () => applyChancePercent(25),
									active: inputValue > 0 && Math.abs(chance - 25) < 4
								},
								{
									label: "50%",
									action: () => applyChancePercent(50),
									active: inputValue > 0 && Math.abs(chance - 50) < 4
								},
								{
									label: "75%",
									action: () => applyChancePercent(75),
									active: inputValue > 0 && Math.abs(chance - 75) < 4
								},
								{
									label: "×10",
									action: () => applyMultiplier(10),
									active: inputValue > 0 && Math.abs(multiplier - 10) < .8
								}
							].map((btn) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								disabled: status === "spinning",
								onClick: btn.action,
								className: `font-mono-num flex-1 rounded-[3px] px-2 py-2 text-xs font-bold transition-colors ${btn.active ? "bg-amber-500/25 text-amber-300 ring-1 ring-amber-400/60" : "bg-[#0E1015] text-slate-300 hover:bg-[#1E232D] hover:text-white"}`,
								children: btn.label
							}, btn.label))
						})
					]
				})]
			}, status === "lost" ? `lose_${shakeKey}` : "arena"),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "mt-5 grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mc-panel flex flex-col p-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-3 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "flex h-7 w-7 items-center justify-center rounded-[3px] bg-amber-500 text-xs font-bold text-[#140E02]",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
										src: "./src/assets/minecraft/inv_chest.png",
										alt: "",
										className: "mc-pixel h-5 w-5"
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "font-display text-base font-bold text-white",
									children: "Мои предметы"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "font-mono-num text-xs text-slate-500",
									children: [
										"(",
										sortedInventory.length,
										")"
									]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setInvSortDesc((v) => !v),
								className: "mc-btn-dark inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium",
								title: "Сортировка по цене",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowDownUp, { className: "h-3 w-3 text-amber-400" }), invSortDesc ? "Дороже" : "Дешевле"]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setActiveTab("wallet"),
								className: "font-mono-num mc-well inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-emerald-400 hover:text-emerald-300",
								children: formatMoney(balance)
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid max-h-[380px] grid-cols-3 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-5",
						children: [sortedInventory.map(({ inv, item }) => {
							const r = RARITY_CONFIG[item.rarity];
							const isSelected = selectedUidSet.has(inv.uid);
							return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => handleToggleSource(inv.uid),
								className: `relative flex aspect-square flex-col items-center justify-between overflow-hidden p-2 text-center ${isSelected ? "mc-slot-active-emerald" : "mc-slot"}`,
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "absolute top-0 right-0 left-0 h-[2px]",
										style: { backgroundColor: r.color }
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono-num w-full text-left text-[10px] font-bold text-amber-400",
										children: formatMoney(item.price)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(ItemIcon, {
										type: item.icon,
										enchanted: false,
										shadow: false,
										lazy: true,
										className: "h-10 w-10 sm:h-11 sm:w-11"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "w-full truncate text-[10px] font-medium text-slate-200",
										children: item.name
									})
								]
							}, inv.uid);
						}), Array.from({ length: invEmptySlots }).map((_, i) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mc-slot-empty aspect-square",
							"aria-hidden": "true"
						}, `inv_empty_${i}`))]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mc-panel flex flex-col p-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-3 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex items-center gap-2",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-base font-bold text-white",
								children: "Выберите предмет"
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-1 items-center justify-end gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
								value: rarityFilter,
								onChange: (e) => setRarityFilter(e.target.value),
								className: "mc-input px-2 py-1.5 text-[11px] font-medium text-slate-200",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "all",
									children: "Все редкости"
								}), RARITY_ORDER.map((rid) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: rid,
									children: RARITY_CONFIG[rid].label
								}, rid))]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative w-36 sm:w-44",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: searchQuery,
									onChange: (e) => setSearchQuery(e.target.value),
									placeholder: "Поиск...",
									className: "mc-input w-full py-1.5 pr-2 pl-8 text-[11px] text-white placeholder:text-slate-500"
								})]
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid max-h-[380px] grid-cols-3 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-5",
						children: [filteredTargets.map((item) => {
							const r = RARITY_CONFIG[item.rarity];
							const isSelected = targetItem.id === item.id;
							const disabledTooCheap = inputValue > 0 && item.price <= inputValue;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => handleSelectTarget(item),
								className: `relative flex aspect-square flex-col items-center justify-between overflow-hidden p-2 text-center transition-opacity ${isSelected ? "mc-slot-active-gold" : "mc-slot"} ${disabledTooCheap ? "opacity-35" : ""}`,
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "absolute top-0 right-0 left-0 h-[2px]",
										style: { backgroundColor: r.color }
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono-num w-full text-left text-[10px] font-bold text-amber-400",
										children: formatMoney(item.price)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(ItemIcon, {
										type: item.icon,
										enchanted: false,
										shadow: false,
										lazy: true,
										className: "h-10 w-10 sm:h-11 sm:w-11"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "w-full truncate text-[10px] font-medium text-slate-200",
										children: item.name
									})
								]
							}, item.id);
						}), Array.from({ length: targetEmptySlots }).map((_, i) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mc-slot-empty aspect-square",
							"aria-hidden": "true"
						}, `tgt_empty_${i}`))]
					})]
				})]
			})
		]
	});
};
export { UpgraderView };
