import { D as require_react, E as createLucideIcon, O as __toESM, b as Wallet, f as formatMoney, m as vaultAudio, o as useGame, s as require_jsx_runtime } from "./index-C37Pe77M.js";
import { t as ArrowUpRight } from "./arrow-up-right-BTkX2GjL.js";
import { n as CircleX, r as CircleCheck, t as Clock } from "./clock-BHqbDEui.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowDownLeft = createLucideIcon("arrow-down-left", [["path", {
	d: "M17 7 7 17",
	key: "15tmo1"
}], ["path", {
	d: "M17 17H7V7",
	key: "1org7z"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Info = createLucideIcon("info", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 16v-4",
		key: "1dtifu"
	}],
	["path", {
		d: "M12 8h.01",
		key: "e9boi3"
	}]
]);
// src/components/WalletView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var WalletView = () => {
	const { activePlayer, requests, submitMoneyRequest } = useGame();
	const [reqType, setReqType] = import_react.useState("deposit");
	const [nickname, setNickname] = import_react.useState(activePlayer?.nickname ?? "");
	const [amountStr, setAmountStr] = import_react.useState("500");
	const [comment, setComment] = import_react.useState("");
	import_react.useEffect(() => {
		if (activePlayer) setNickname(activePlayer.nickname);
	}, [activePlayer?.id, activePlayer?.nickname]);
	const myRequests = import_react.useMemo(() => activePlayer ? requests.filter((r) => r.playerId === activePlayer.id) : [], [requests, activePlayer?.id]);
	if (!activePlayer) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "mx-auto max-w-[1000px] px-4 py-12 text-center text-sm text-slate-400",
		children: "Войдите в аккаунт игрока, чтобы отправлять заявки."
	});
	const handleSubmit = (e) => {
		e.preventDefault();
		const numeric = Number(amountStr.replace(/\s+/g, "").replace(",", "."));
		if (submitMoneyRequest(reqType, nickname, numeric, comment)) {
			vaultAudio.playNotify();
			setComment("");
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "mx-auto max-w-[1000px] px-4 py-8 sm:px-6 lg:px-8",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "font-display text-2xl font-bold text-white sm:text-3xl",
					children: "Кошелёк и заявки"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1 text-sm text-slate-400",
					children: "Пополнение и вывод осуществляются только по заявке администратору."
				})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mc-panel flex items-center gap-3 px-4 py-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Wallet, { className: "h-5 w-5 text-emerald-400" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-[11px] text-slate-400",
						children: ["Баланс · ", activePlayer.nickname]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "font-mono-num text-lg font-bold text-emerald-400",
						children: formatMoney(activePlayer.balance)
					})] })]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mb-6 flex items-start gap-3 rounded-[4px] border border-amber-400/35 bg-amber-500/10 p-4 text-sm text-amber-200",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Info, { className: "mt-0.5 h-4 w-4 shrink-0 text-amber-400" }), /* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Важно:" }),
					" все деньги (",
					/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "$" }),
					") на сайте ",
					/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "HeliCases" }),
					" ",
					"— исключительно ",
					/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "виртуальные игровые деньги" }),
					". Реальные платежи и вывод настоящих средств не производятся."
				] })]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "mc-panel p-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mb-5 flex gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setReqType("deposit"),
						className: `flex flex-1 items-center justify-center gap-2 rounded-[4px] border px-4 py-2.5 text-sm font-bold transition-colors ${reqType === "deposit" ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-300" : "border-white/[0.08] bg-[#0F131A] text-slate-400 hover:text-white"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowDownLeft, { className: "h-4 w-4" }), "Пополнение ($)"]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setReqType("withdraw"),
						className: `flex flex-1 items-center justify-center gap-2 rounded-[4px] border px-4 py-2.5 text-sm font-bold transition-colors ${reqType === "withdraw" ? "border-amber-400/60 bg-amber-500/20 text-amber-300" : "border-white/[0.08] bg-[#0F131A] text-slate-400 hover:text-white"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowUpRight, { className: "h-4 w-4" }), "Вывод игровых $"]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSubmit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								htmlFor: "req-nick",
								className: "mb-1.5 block text-xs font-medium text-slate-300",
								children: ["Ник в Minecraft ", /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-rose-400",
									children: "*"
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								id: "req-nick",
								type: "text",
								required: true,
								value: nickname,
								onChange: (e) => setNickname(e.target.value),
								placeholder: "Например, Steve",
								className: "mc-input w-full px-3 py-2.5 text-sm text-white placeholder:text-slate-500"
							})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mb-1.5 flex items-center justify-between",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									htmlFor: "req-amount",
									className: "text-xs font-medium text-slate-300",
									children: ["Сумма игровых $ ", /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-rose-400",
										children: "*"
									})]
								}), reqType === "withdraw" && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setAmountStr(String(activePlayer.balance)),
									className: "font-mono-num text-[11px] font-semibold text-amber-400 hover:text-amber-300",
									children: ["Максимум: ", formatMoney(activePlayer.balance)]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								id: "req-amount",
								type: "number",
								required: true,
								min: 1,
								step: 1,
								value: amountStr,
								onChange: (e) => setAmountStr(e.target.value),
								placeholder: "500",
								className: "mc-input font-mono-num w-full px-3 py-2.5 text-sm text-white placeholder:text-slate-500"
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex flex-wrap gap-1.5",
							children: [
								250,
								500,
								1e3,
								2500,
								5e3
							].map((preset) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setAmountStr(String(preset)),
								className: "font-mono-num rounded-[3px] border border-white/[0.08] bg-[#0F131A] px-2.5 py-1 text-[11px] text-slate-300 hover:border-amber-400/50 hover:text-amber-300",
								children: formatMoney(preset)
							}, preset))
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							htmlFor: "req-comment",
							className: "mb-1.5 block text-xs font-medium text-slate-300",
							children: "Комментарий для администратора"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
							id: "req-comment",
							rows: 3,
							value: comment,
							onChange: (e) => setComment(e.target.value),
							placeholder: reqType === "deposit" ? "Например: прошу пополнить игровой счёт на кейсы" : "Например: вывод игровых $ со счёта сервера",
							className: "mc-input w-full resize-none px-3 py-2.5 text-sm text-white placeholder:text-slate-500"
						})] }),
						reqType === "withdraw" && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-slate-400",
							children: "Сумма резервируется с баланса до решения администратора. Если заявку отклонят — игровые $ автоматически вернутся на счёт."
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "submit",
							className: `w-full py-3 text-sm font-bold ${reqType === "deposit" ? "mc-btn-emerald text-[#042116]" : "mc-btn-gold"}`,
							children: reqType === "deposit" ? "Отправить заявку на пополнение" : "Отправить заявку на вывод"
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "mc-panel mt-6 p-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "font-display mb-4 text-lg font-bold text-white",
					children: "Мои заявки"
				}), myRequests.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-slate-500",
					children: "У вас пока нет заявок на пополнение или вывод игровых $."
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "divide-y divide-white/[0.07]",
					children: myRequests.map((req) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: `text-xs font-bold ${req.type === "deposit" ? "text-emerald-400" : "text-amber-400"}`,
											children: req.type === "deposit" ? "Пополнение" : "Вывод"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-mono-num text-sm font-bold text-white",
											children: formatMoney(req.amount)
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-xs text-slate-400",
											children: ["· Ник: ", req.nickname]
										})
									]
								}),
								req.comment && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-1 text-xs text-slate-400",
									children: req.comment
								}),
								req.adminComment && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "mt-1 text-xs text-sky-300",
									children: ["Ответ админа: ", req.adminComment]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex shrink-0 items-center gap-3",
							children: [
								req.status === "pending" && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1 rounded-[3px] bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-300",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "h-3.5 w-3.5" }), "Ожидает"]
								}),
								req.status === "approved" && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1 rounded-[3px] bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "h-3.5 w-3.5" }), "Одобрено"]
								}),
								req.status === "rejected" && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1 rounded-[3px] bg-rose-500/15 px-2.5 py-1 text-xs font-semibold text-rose-300",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleX, { className: "h-3.5 w-3.5" }), "Отклонено"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono-num text-[11px] text-slate-500",
									children: new Date(req.createdAt).toLocaleString("ru-RU", {
										day: "2-digit",
										month: "2-digit",
										hour: "2-digit",
										minute: "2-digit"
									})
								})
							]
						})]
					}, req.id))
				})]
			})
		]
	});
};
export { WalletView };
