"use strict";
const STORE_KEY = "samabaya.v2";
const seed = () => ({
  settings: { society: "", address: "", phone: "", authorized: "" },
  members: [],
  loans: [],
  transactions: [],
  activities: [],
  usedIds: [],
  idCounter: 10000000,
  currencyVersion: "JPY",
});
const state = {
  data: null,
  lang: localStorage.getItem("samabaya.lang") || "bn",
  page: "dashboard",
  search: "",
  filter: "all",
  memberId: null,
  receiptId: null,
};
const ui = {
  bn: {
    dashboard: "ড্যাশবোর্ড",
    members: "সদস্য",
    deposit: "নগদ জমা",
    withdrawal: "নগদ উত্তোলন",
    loans: "ঋণ ব্যবস্থাপনা",
    repayment: "ঋণ পরিশোধ",
    transactions: "লেনদেন",
    verification: "রসিদ যাচাই",
    reports: "রিপোর্ট",
    settings: "সেটিংস",
    activityLog: "কার্যক্রম লগ",
    workspace: "কর্মক্ষেত্র",
    localMode: "ব্রাউজারে সংরক্ষিত",
    overview: "আর্থিক সারসংক্ষেপ",
    totalMembers: "মোট সদস্য",
    savings: "সদস্য সঞ্চয়",
    todayDeposits: "আজকের জমা",
    todayWithdrawals: "আজকের উত্তোলন",
    loansDisbursed: "মোট বিতরণকৃত ঋণ",
    loanRepayments: "ঋণ পরিশোধ",
    outstanding: "বকেয়া ঋণ",
    cash: "সমিতির নগদ",
    cashDeposit: "নগদ জমা",
    cashWithdrawal: "নগদ উত্তোলন",
    recentTransactions: "সাম্প্রতিক লেনদেন",
    monthlyFlow: "মাসিক জমা ও উত্তোলন",
    financialOverview: "আর্থিক অবস্থা",
    quickActions: "দ্রুত কাজ",
    activeMembers: "সক্রিয় সদস্য",
    loanPortfolio: "ঋণ পোর্টফোলিও",
    memberList: "সদস্য তালিকা",
    addMember: "সদস্য যোগ করুন",
    search: "নাম বা হিসাব নম্বর খুঁজুন",
    account: "হিসাব নম্বর",
    name: "সদস্যের নাম",
    phone: "ফোন",
    address: "ঠিকানা",
    balance: "সঞ্চয়",
    joined: "যোগদানের তারিখ",
    status: "অবস্থা",
    actions: "কাজ",
    eligible: "ঋণ যোগ্য",
    notEligible: "অযোগ্য",
    active: "সক্রিয়",
    inactive: "নিষ্ক্রিয়",
    all: "সব",
    amount: "পরিমাণ",
    date: "তারিখ",
    type: "ধরন",
    member: "সদস্য",
    receipt: "রসিদ",
    noData: "কোনো তথ্য নেই",
    depositTitle: "নগদ জমা",
    withdrawTitle: "নগদ উত্তোলন",
    selectMember: "সদস্য নির্বাচন",
    paymentMethod: "পেমেন্ট পদ্ধতি",
    notes: "বিবরণ",
    save: "সংরক্ষণ করুন",
    cancel: "বাতিল",
    loanTitle: "ঋণ বিতরণ",
    purpose: "ঋণের উদ্দেশ্য",
    expectedDate: "প্রত্যাশিত পরিশোধ তারিখ",
    repaymentTitle: "ঋণ পরিশোধ",
    loan: "ঋণ",
    remaining: "অবশিষ্ট মূলধন",
    original: "মূল ঋণ",
    previouslyRepaid: "পূর্বে পরিশোধ",
    verifyTitle: "রসিদ যাচাই",
    verifyDesc: "রসিদের তথ্য পেস্ট করে স্থানীয় রেকর্ডের সাথে মিলিয়ে দেখুন।",
    verify: "যাচাই করুন",
    reportTitle: "আর্থিক রিপোর্ট",
    settingsTitle: "সমিতির সেটিংস",
    societyName: "সমিতির নাম",
    authorized: "অনুমোদিত ব্যক্তি",
    saveSettings: "সেটিংস সংরক্ষণ",
    receiptNumber: "রসিদ নম্বর",
    transactionId: "লেনদেন আইডি",
    previousBalance: "পূর্বের ব্যালেন্স",
    newBalance: "নতুন ব্যালেন্স",
    transactionType: "লেনদেনের ধরন",
    dateTime: "তারিখ ও সময়",
    print: "প্রিন্ট রসিদ",
    view: "দেখুন",
    loanEligibility: "ঋণ যোগ্যতা",
    makeEligible: "যোগ্য করুন",
    makeIneligible: "অযোগ্য করুন",
    memberProfile: "সদস্য প্রোফাইল",
    transactionsTitle: "লেনদেনের ইতিহাস",
    filterType: "লেনদেন ফিল্টার",
    allTypes: "সব ধরন",
    monthlyLoan: "মাসিক ঋণ বিতরণ ও পরিশোধ",
    repaymentAmount: "পরিশোধের পরিমাণ",
    withdrawAmount: "উত্তোলনের পরিমাণ",
    depositAmount: "জমার পরিমাণ",
    loanAmount: "ঋণের পরিমাণ",
    initialDeposit: "প্রাথমিক জমা (ঐচ্ছিক)",
    joinDate: "যোগদানের তারিখ",
    register: "সদস্য নিবন্ধন",
    activeLoans: "চলমান ঋণ",
    completedLoans: "পরিশোধিত ঋণ",
    loanTable: "ঋণ তালিকা",
    loading: "",
    reportSubtitle: "বাস্তব লেনদেন থেকে সংক্ষিপ্ত হিসাব",
    generated: "তৈরির সময়",
    signatureWarning:
      "স্থানীয় রেকর্ডের সাথে তথ্য মিলে গেছে। এটি এই ব্রাউজারে সংরক্ষিত ডেটার যাচাই; সার্ভার-স্তরের সত্যতা নয়।",
    notFound: "মূল রেকর্ড পাওয়া যায়নি। এই ব্রাউজারে যাচাই করা সম্ভব নয়।",
    invalid: "রসিদের তথ্য মূল রেকর্ডের সাথে মেলে না।",
    saved: "সংরক্ষিত হয়েছে",
    insufficient: "পর্যাপ্ত সমিতির নগদ নেই",
    balanceError: "সঞ্চয় ব্যালেন্সের চেয়ে উত্তোলন বেশি হতে পারবে না",
    repaymentError: "পরিশোধ বকেয়া মূলধনের বেশি হতে পারবে না",
    positive: "পরিমাণ শূন্যের বেশি হতে হবে",
    accountExists: "এই হিসাব নম্বরটি ইতোমধ্যে আছে",
    memberCreated: "নতুন সদস্য নিবন্ধিত হয়েছে",
    receiptTitle: "লেনদেনের রসিদ",
    namePlaceholder: "[সমিতির নাম — সেটিংসে দিন]",
    contactPlaceholder: "[ঠিকানা ও ফোন — সেটিংসে দিন]",
    deactivate: "নিষ্ক্রিয় করুন",
    activate: "সক্রিয় করুন",
    placeholderName: "সমিতির নাম লিখুন",
  },
  en: {
    dashboard: "Dashboard",
    members: "Members",
    deposit: "Cash deposit",
    withdrawal: "Cash withdrawal",
    loans: "Loan management",
    repayment: "Loan repayment",
    transactions: "Transactions",
    verification: "Receipt verification",
    reports: "Reports",
    settings: "Settings",
    activityLog: "Activity Log",
    workspace: "WORKSPACE",
    localMode: "Saved in this browser",
    overview: "Financial overview",
    totalMembers: "Total members",
    savings: "Member savings",
    todayDeposits: "Today's deposits",
    todayWithdrawals: "Today's withdrawals",
    loansDisbursed: "Loans disbursed",
    loanRepayments: "Loan repayments",
    outstanding: "Outstanding loans",
    cash: "Society cash",
    cashDeposit: "Cash deposit",
    cashWithdrawal: "Cash withdrawal",
    recentTransactions: "Recent transactions",
    monthlyFlow: "Monthly deposits & withdrawals",
    financialOverview: "Financial position",
    quickActions: "Quick actions",
    activeMembers: "Active members",
    loanPortfolio: "Loan portfolio",
    memberList: "Member directory",
    addMember: "Add member",
    search: "Search name or account",
    account: "Account number",
    name: "Member name",
    phone: "Phone",
    address: "Address",
    balance: "Savings",
    joined: "Joined",
    status: "Status",
    actions: "Actions",
    eligible: "Loan eligible",
    notEligible: "Not eligible",
    active: "Active",
    inactive: "Inactive",
    all: "All",
    amount: "Amount",
    date: "Date",
    type: "Type",
    member: "Member",
    receipt: "Receipt",
    noData: "No records found",
    depositTitle: "Cash deposit",
    withdrawTitle: "Cash withdrawal",
    selectMember: "Select member",
    paymentMethod: "Payment method",
    notes: "Notes",
    save: "Save transaction",
    cancel: "Cancel",
    loanTitle: "Disburse interest-free loan",
    purpose: "Loan purpose",
    expectedDate: "Expected repayment date",
    repaymentTitle: "Loan repayment",
    loan: "Loan",
    remaining: "Remaining principal",
    original: "Original amount",
    previouslyRepaid: "Previously repaid",
    verifyTitle: "Receipt verification",
    verifyDesc:
      "Paste receipt data to compare it with the original local record.",
    verify: "Verify receipt",
    reportTitle: "Financial reports",
    settingsTitle: "Society settings",
    societyName: "Society name",
    authorized: "Authorized person",
    saveSettings: "Save settings",
    receiptNumber: "Receipt number",
    transactionId: "Transaction ID",
    previousBalance: "Previous balance",
    newBalance: "New balance",
    transactionType: "Transaction type",
    dateTime: "Date & time",
    print: "Print receipt",
    view: "View",
    loanEligibility: "Loan eligibility",
    makeEligible: "Mark eligible",
    makeIneligible: "Mark ineligible",
    memberProfile: "Member profile",
    transactionsTitle: "Transaction history",
    filterType: "Filter transactions",
    allTypes: "All types",
    monthlyLoan: "Monthly loan disbursement & repayment",
    repaymentAmount: "Repayment amount",
    withdrawAmount: "Withdrawal amount",
    depositAmount: "Deposit amount",
    loanAmount: "Loan amount",
    initialDeposit: "Initial deposit (optional)",
    joinDate: "Joining date",
    register: "Register member",
    activeLoans: "Active loans",
    completedLoans: "Completed",
    loanTable: "Loan portfolio",
    loading: "",
    reportSubtitle: "Summary based on recorded transactions",
    generated: "Generated",
    signatureWarning:
      "Record matches the copy in this browser. This verifies data saved in this browser only, not server-grade authenticity.",
    notFound:
      "Original record was not found. Verification is unavailable in this browser.",
    invalid: "Receipt content does not match the original record.",
    saved: "Saved successfully",
    insufficient: "Insufficient society cash",
    balanceError: "Withdrawal cannot exceed savings balance",
    repaymentError: "Repayment cannot exceed remaining principal",
    positive: "Amount must be greater than zero",
    accountExists: "Account number already exists",
    memberCreated: "Member registered",
    receiptTitle: "Transaction receipt",
    namePlaceholder: "[Society name — set in Settings]",
    contactPlaceholder: "[Address & phone — set in Settings]",
    deactivate: "Deactivate",
    activate: "Activate",
    placeholderName: "Enter society name",
  },
};
const nav = [
  ["dashboard", "◫"],
  ["members", "♧"],
  ["deposit", "＋"],
  ["withdrawal", "−"],
  ["loans", "▣"],
  ["repayment", "↙"],
  ["transactions", "⇄"],
  ["verification", "⌕"],
  ["reports", "▤"],
  ["activityLog", "◷"],
];
const t = (k) => ui[state.lang][k] || k;
const money = (yen) => `¥${new Intl.NumberFormat(state.lang === "bn" ? "bn-BD" : "en-US", { maximumFractionDigits: 0, minimumFractionDigits: 0 }).format(Number.isFinite(yen) ? Math.round(yen) : 0)}`;
const dateFmt = (d) =>
  new Intl.DateTimeFormat(state.lang === "bn" ? "bn-BD" : "en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T00:00:00` : d));
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const uid = (prefix) =>
  `${prefix}-${crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 10)}`;
function nextFinancialId() {
  const used = new Set(state.data.usedIds || []);
  let next = Math.max(10000000, Number(state.data.idCounter) || 10000000);
  while (next <= 99999999 && used.has(String(next))) next += 1;
  if (next > 99999999) throw Error("The 8-digit ID sequence is exhausted");
  const value = String(next);
  state.data.idCounter = next + 1;
  state.data.usedIds = [...used, value];
  return value;
}
const now = () => new Date().toISOString();
const today = () => {
  const n = new Date();
  return new Date(n.getTime() - n.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
};
const typeLabel = (k) =>
  ({
    deposit: t("deposit"),
    withdrawal: t("withdrawal"),
    disbursement: state.lang === "bn" ? "ঋণ বিতরণ" : "Loan disbursement",
    repayment: t("repayment"),
  })[k] || k;
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (!saved || !Array.isArray(saved.members) || !Array.isArray(saved.transactions)) return seed();
    saved.loans = Array.isArray(saved.loans) ? saved.loans : [];
    saved.activities = Array.isArray(saved.activities) ? saved.activities : [];
    saved.settings = { ...seed().settings, ...(saved.settings || {}) };
    saved.usedIds = Array.isArray(saved.usedIds) ? saved.usedIds : [];
    saved.idCounter = Number(saved.idCounter) || 10000000;
    if (saved.currencyVersion !== "JPY") {
      for (const tx of saved.transactions) {
        tx.legacyAmountPaisa = tx.amount;
        tx.amount = Math.round((Number(tx.amount) || 0) / 100);
        if (tx.previousBalance != null) { tx.legacyPreviousBalancePaisa = tx.previousBalance; tx.previousBalance = Math.round(tx.previousBalance / 100); }
        if (tx.newBalance != null) { tx.legacyNewBalancePaisa = tx.newBalance; tx.newBalance = Math.round(tx.newBalance / 100); }
      }
      for (const loan of saved.loans) {
        loan.legacyOriginalPaisa = loan.original;
        loan.original = Math.round((Number(loan.original) || 0) / 100);
        loan.legacyRepaidPaisa = loan.repaid;
        loan.legacyRemainingPaisa = loan.remaining;
        loan.repaid = Math.round((Number(loan.repaid) || 0) / 100);
        loan.remaining = Math.max(0, loan.original - loan.repaid);
      }
      saved.currencyVersion = "JPY";
    }
    const used = new Set(saved.usedIds.map(String));
    const allocate = () => {
      let value = Math.max(10000000, saved.idCounter);
      while (value <= 99999999 && used.has(String(value))) value += 1;
      if (value > 99999999) throw Error("The 8-digit ID sequence is exhausted");
      saved.idCounter = value + 1;
      used.add(String(value));
      return String(value);
    };
    for (const tx of saved.transactions) {
      if (!/^\d{8}$/.test(String(tx.id || ""))) { tx.legacyId = tx.id; tx.id = allocate(); }
      else used.add(String(tx.id));
      if (!/^\d{8}$/.test(String(tx.receipt || ""))) { tx.legacyReceipt = tx.receipt; tx.receipt = allocate(); }
      else used.add(String(tx.receipt));
      tx.voided = Boolean(tx.voided);
    }
    saved.usedIds = [...used];
    saved.activities = saved.activities.map((a) => typeof a === "string" ? { id: uid("ACT"), actionType: "legacy", description: a, label: a, at: now(), actor: "Admin" } : a);
    return saved;
  } catch {
    return seed();
  }
}
function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state.data));
  } catch {
    toast(state.lang === "bn" ? "সংরক্ষণ করা যায়নি। ব্রাউজারের স্টোরেজ পূর্ণ বা বন্ধ থাকতে পারে।" : "Could not save. Browser storage may be full or disabled.", true);
  }
}
function member(id) {
  return state.data.members.find((m) => m.id === id);
}
function accountBalance(id) {
  return state.data.transactions
    .filter((x) => !x.voided && x.memberId === id && ["deposit", "withdrawal", "disbursement"].includes(x.type))
    .reduce((b, x) => b + (["deposit", "disbursement"].includes(x.type) ? x.amount : -x.amount), 0);
}
function cashBalance() {
  return state.data.transactions.reduce((b, x) => b + (!x.voided ? ({ deposit: x.amount, withdrawal: -x.amount, disbursement: -x.amount, repayment: x.amount }[x.type] || 0) : 0), 0);
}
function outstanding() {
  return state.data.loans.reduce((s, l) => s + (l.voided ? 0 : l.remaining), 0);
}
function totalType(type) {
  return state.data.transactions
    .filter((x) => !x.voided && x.type === type)
    .reduce((s, x) => s + x.amount, 0);
}
function addActivity(description, details = {}) {
  const activity = {
    id: uid("ACT"), actionType: details.actionType || "admin_action",
    description, label: description, memberId: details.memberId || null,
    memberName: details.memberName || (details.memberId ? member(details.memberId)?.name : "") || "",
    account: details.account || "", transactionId: details.transactionId || "",
    previous: details.previous ?? null, next: details.next ?? null,
    actor: "Admin", at: now(),
  };
  state.data.activities.unshift(activity);
  return activity;
}
function postTransaction({
  memberId,
  type,
  amount,
  notes = "",
  date = today(),
  loanId = null,
}) {
  if (!Number.isSafeInteger(amount) || amount <= 0) throw Error(t("positive"));
  const m = member(memberId);
  if (!m) throw Error("Member not found");
  if (type === "withdrawal" && amount > accountBalance(memberId))
    throw Error(t("balanceError"));
  if (["disbursement", "withdrawal"].includes(type) && amount > cashBalance())
    throw Error(t("insufficient"));
  if (type === "disbursement" && !m.eligible) throw Error(t("notEligible"));
  if (type === "repayment") {
    const loan = state.data.loans.find((l) => l.id === loanId);
    if (!loan || loan.memberId !== memberId) throw Error("Loan not found");
    if (amount > loan.remaining) throw Error(t("repaymentError"));
    loan.remaining -= amount;
    loan.repaid += amount;
    loan.status = loan.remaining === 0 ? "completed" : "active";
  }
  const tx = {
    id: nextFinancialId(),
    receipt: nextFinancialId(),
    verificationId: uid("VRF"),
    memberId,
    type,
    amount,
    notes,
    date,
    createdAt: now(),
    loanId,
    previousBalance: ["deposit", "withdrawal", "disbursement"].includes(type)
      ? accountBalance(memberId)
      : null,
    newBalance: ["deposit", "withdrawal", "disbursement"].includes(type)
      ? accountBalance(memberId) + (type === "withdrawal" ? -amount : amount)
      : null,
  };
  state.data.transactions.unshift(tx);
  addActivity(`${type === "disbursement" ? "Loan Disbursement Credit" : typeLabel(type)} · ${m.name} · ${money(amount)}`, { actionType: type, memberId, account: m.account, transactionId: tx.id });
  save();
  return tx;
}
function memberName(id) {
  return member(id)?.name || "Unknown";
}
function renderNav() {
  document.querySelector("#nav-list").replaceChildren(
    ...nav.map(([key, icon]) => {
      const b = document.createElement("button");
      b.className = `nav-item ${state.page === key ? "active" : ""}`;
      b.dataset.page = key;
      if (state.page === key) b.setAttribute("aria-current", "page");
      b.innerHTML = `<span class="nav-icon">${icon}</span><span>${esc(t(key))}</span>`;
      return b;
    }),
  );
  document
    .querySelectorAll("[data-i18n]")
    .forEach((e) => (e.textContent = t(e.dataset.i18n)));
  document.querySelector("#language-toggle").innerHTML =
    state.lang === "bn" ? "EN <span>⌄</span>" : "বাংলা <span>⌄</span>";
  document.documentElement.lang = state.lang === "bn" ? "bn" : "en";
  document.querySelector("#today-label").textContent = new Intl.DateTimeFormat(
    state.lang === "bn" ? "bn-BD" : "en-BD",
    { weekday: "short", day: "numeric", month: "short" },
  ).format(new Date());
}
function heading(title, desc, actions = "") {
  return `<div class="page-heading"><div><h1>${esc(title)}</h1><p>${esc(desc || "")}</p></div><div class="heading-actions">${actions}</div></div>`;
}
function personCell(m) {
  return `<div class="person"><span class="person-avatar">${esc(m.name.slice(0, 1))}</span><span><strong>${esc(m.name)}</strong><small>${esc(m.phone || "")}</small></span></div>`;
}
function badge(type) {
  return `<span class="badge ${type}">${esc(typeLabel(type))}</span>`;
}
function metrics(items) {
  return `<div class="metrics">${items.map(([label, value, icon, foot]) => `<div class="metric"><div class="metric-top">${esc(label)}<span class="metric-icon">${icon}</span></div><div class="metric-value">${esc(value)}</div><div class="metric-foot">${esc(foot || "")}</div></div>`).join("")}</div>`;
}
function txRows(rows) {
  if (!rows.length)
    return `<tr><td colspan="7"><div class="empty-state">${t("noData")}</div></td></tr>`;
  return rows
    .map(
      (x) =>
        `<tr class="${x.voided ? "transaction-voided" : ""}"><td>${dateFmt(x.date)}</td><td><span class="clickable" data-receipt="${esc(x.id)}">${esc(x.id)}</span></td><td>${personCell(member(x.memberId) || { name: "Unknown", phone: "" })}</td><td>${badge(x.type)} ${x.voided ? `<span class="badge voided-label">${state.lang === "bn" ? "বাতিল" : "VOIDED"}</span>` : ""}</td><td class="${["deposit", "repayment", "disbursement"].includes(x.type) ? "amount-positive" : "amount-negative"}">${["deposit", "repayment", "disbursement"].includes(x.type) ? "+" : "−"} ${money(x.amount)}</td><td>${esc(x.notes || "—")}</td><td><button class="btn" data-receipt="${esc(x.id)}">${t("view")}</button> ${!x.voided ? `<button class="btn btn-danger" data-void="${esc(x.id)}">${state.lang === "bn" ? "বাতিল" : "Void"}</button>` : ""}</td></tr>`,
    )
    .join("");
}
function txTable(rows, title, toolbar = "") {
  return `<section class="panel table-panel"><div class="table-toolbar"><h2>${esc(title)}</h2><div class="toolbar-group">${toolbar}</div></div><div class="table-wrap"><table><thead><tr><th>${t("date")}</th><th>${t("transactionId")}</th><th>${t("member")}</th><th>${t("type")}</th><th>${t("amount")}</th><th>${t("notes")}</th><th>${t("receipt")}</th></tr></thead><tbody>${txRows(rows)}</tbody></table></div></section>`;
}
function chart(types) {
  const months = Array.from({ length: 6 }, (_, i) => {
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth() - 5 + i, 1);
  });
  const sums = months.map((d) =>
    types.map((type) =>
      state.data.transactions
        .filter(
          (x) =>
          !x.voided && x.type === type &&
          new Date(x.date + "T00:00:00").getMonth() === d.getMonth() &&
            new Date(x.date + "T00:00:00").getFullYear() === d.getFullYear(),
        )
        .reduce((s, x) => s + x.amount, 0),
    ),
  );
  const max = Math.max(1, ...sums.flat());
  return `<div class="chart">${sums.map((pair) => `<div class="chart-group">${pair.map((v, i) => `<span class="bar ${types[i] === "disbursement" ? "loan" : i ? "alt" : ""}" title="${money(v)}" style="height:${Math.max(v ? 4 : 1, Math.round((v / max) * 100))}%"></span>`).join("")}</div>`).join("")}</div><div class="chart-months">${months
    .map((d) =>
      new Intl.DateTimeFormat(state.lang === "bn" ? "bn-BD" : "en-BD", {
        month: "short",
      }).format(d),
    )
    .map((x) => `<span>${x}</span>`)
    .join("")}</div>`;
}
function dashboard() {
  const tx = state.data.transactions;
  const deposits = totalType("deposit"),
    withdrawals = totalType("withdrawal"),
    loans = totalType("disbursement"),
    repaid = totalType("repayment");
  const todayTx = tx.filter((x) => x.date === today());
  const savings = state.data.members.reduce(
    (s, m) => s + accountBalance(m.id),
    0,
  );
  const vals = [
    [
      t("totalMembers"),
      state.data.members.length,
      "♧",
      `${state.data.members.filter((m) => m.active).length} ${t("activeMembers")}`,
    ],
    [t("savings"), money(savings), "◉", t("overview")],
    [
      t("todayDeposits"),
      money(
        todayTx
          .filter((x) => x.type === "deposit")
          .reduce((s, x) => s + x.amount, 0),
      ),
      "＋",
      t("cashDeposit"),
    ],
    [
      t("todayWithdrawals"),
      money(
        todayTx
          .filter((x) => x.type === "withdrawal")
          .reduce((s, x) => s + x.amount, 0),
      ),
      "−",
      t("cashWithdrawal"),
    ],
    [t("loansDisbursed"), money(loans), "↗", t("loanPortfolio")],
    [t("loanRepayments"), money(repaid), "↙", t("repayment")],
    [
      t("outstanding"),
      money(outstanding()),
      "◷",
      `${state.data.loans.filter((l) => l.remaining > 0).length} ${t("activeLoans")}`,
    ],
    [t("cash"), money(cashBalance()), "¥", t("financialOverview")],
  ];
  const ratio = state.data.members.length
    ? Math.round(
        (state.data.members.filter((m) => m.eligible).length /
          state.data.members.length) *
          100,
      )
    : 0;
  return `${heading(t("dashboard"), new Intl.DateTimeFormat(state.lang === "bn" ? "bn-BD" : "en-BD", { dateStyle: "full" }).format(new Date()))}<div class="quick-actions"><button class="action-card deposit" data-action="deposit"><span><strong>${t("cashDeposit")}</strong><small>${state.lang === "bn" ? "সদস্যের সঞ্চয় হিসাবে অর্থ যোগ করুন" : "Add funds to a member savings account"}</small></span><span class="action-symbol">＋</span></button><button class="action-card withdraw" data-action="withdrawal"><span><strong>${t("cashWithdrawal")}</strong><small>${state.lang === "bn" ? "সদস্যের সঞ্চয় থেকে উত্তোলন" : "Withdraw funds from member savings"}</small></span><span class="action-symbol">↗</span></button></div>${setupNotice()}<div class="section-label">${t("overview")}</div>${metrics(vals)}<div class="dashboard-grid"><section class="panel"><div class="panel-head"><div><h2>${t("monthlyFlow")}</h2><div class="chart-legend"><span><i class="legend-dot" style="background:#247d68"></i>${t("deposit")}</span><span><i class="legend-dot" style="background:#c8dbe3"></i>${t("withdrawal")}</span></div></div><small>6 ${state.lang === "bn" ? "মাস" : "months"}</small></div>${chart(["deposit", "withdrawal"])}</section><section class="panel"><div class="panel-head"><h2>${t("financialOverview")}</h2><small>JPY</small></div><div class="overview-list">${[
    [t("savings"), savings, "#238366"],
    [t("loanPortfolio"), loans, "#244c68"],
    [t("loanRepayments"), repaid, "#78a7bb"],
    [t("cash"), cashBalance(), "#bc8030"],
  ]
    .map(
      ([n, v, c]) =>
        `<div><div class="overview-row"><span>${esc(n)}</span><strong>${money(v)}</strong></div><div class="progress"><span style="width:${Math.max(3, Math.min(100, Math.round((v / Math.max(1, savings + loans + repaid)) * 100)))}%;background:${c}"></span></div></div>`,
    )
    .join(
      "",
    )}<div class="overview-row"><span>${t("loanEligibility")}</span><strong>${ratio}%</strong></div></div></section></div>${txTable(tx.slice(0, 6), t("recentTransactions"))}<div class="dashboard-grid" style="margin-top:15px"><section class="panel"><div class="panel-head"><h2>${t("monthlyLoan")}</h2></div>${chart(["disbursement", "repayment"])}</section><section class="panel"><div class="panel-head"><h2>${state.lang === "bn" ? "সাম্প্রতিক কার্যক্রম" : "Recent activity"}</h2></div><div class="activity-list">${
    state.data.activities
      .slice(0, 5)
      .map(
        (a) =>
          `<div class="activity-row"><span class="activity-mark"></span><span>${esc(a.label)}<small>${new Intl.DateTimeFormat(state.lang === "bn" ? "bn-BD" : "en-BD", { dateStyle: "medium", timeStyle: "short" }).format(new Date(a.at))}</small></span></div>`,
      )
      .join("") || `<div class="empty-state">${t("noData")}</div>`
  }</div></section></div>`;
}
function membersPage() {
  const q = state.search.toLowerCase();
  const rows = state.data.members.filter(
    (m) =>
      !m.deletedAt && (m.name.toLowerCase().includes(q) ||
        m.account.toLowerCase().includes(q)) &&
      (state.filter === "all" ||
        (state.filter === "active" ? m.active : !m.active)),
  );
  return `${heading(t("memberList"), `${state.data.members.length} ${t("totalMembers")}`, `<button class="btn btn-primary" data-action="member">${t("addMember")}</button>`)}${metrics(
    [
      [t("totalMembers"), state.data.members.length, "♧", t("memberList")],
      [
        t("savings"),
        money(state.data.members.reduce((s, m) => s + accountBalance(m.id), 0)),
        "◉",
        t("balance"),
      ],
      [
        t("loanEligibility"),
        state.data.members.filter((m) => m.eligible).length,
        "✓",
        t("eligible"),
      ],
      [
        t("activeMembers"),
        state.data.members.filter((m) => m.active).length,
        "•",
        t("active"),
      ],
    ],
  )}<section class="panel table-panel"><div class="table-toolbar"><h2>${t("memberList")}</h2><div class="toolbar-group"><input class="search" id="member-search" placeholder="${t("search")}" value="${esc(state.search)}"><select id="member-filter"><option value="all">${t("all")}</option><option value="active" ${state.filter === "active" ? "selected" : ""}>${t("active")}</option><option value="inactive" ${state.filter === "inactive" ? "selected" : ""}>${t("inactive")}</option></select></div></div><div class="table-wrap"><table><thead><tr><th>${t("account")}</th><th>${t("name")}</th><th>${t("phone")}</th><th>${t("address")}</th><th>${t("balance")}</th><th>${t("joined")}</th><th>${t("status")}</th><th>${t("actions")}</th></tr></thead><tbody>${rows.map((m) => `<tr><td><strong>${esc(m.account)}</strong></td><td><span class="clickable" data-member="${esc(m.id)}">${personCell(m)}</span></td><td>${esc(m.phone || "—")}</td><td>${esc(m.address || "—")}</td><td>${money(accountBalance(m.id))}</td><td>${dateFmt(m.joined)}</td><td><span class="badge">${m.eligible ? t("eligible") : t("notEligible")}</span></td><td><button class="btn" data-member="${esc(m.id)}">${t("view")}</button><button class="btn btn-danger" data-delete-member="${esc(m.id)}">${state.lang === "bn" ? "মুছুন" : "Delete"}</button></td></tr>`).join("") || `<tr><td colspan="8"><div class="empty-state">${t("noData")}</div></td></tr>`}</tbody></table></div></section>`;
}
function loansPage() {
  const active = state.data.loans.filter((l) => !l.voided && l.remaining > 0);
  return `${heading(t("loans"), t("loanPortfolio"), `<button class="btn btn-primary" data-action="disbursement">＋ ${t("loanTitle")}</button>`)}${metrics(
    [
      [
        t("loansDisbursed"),
        money(totalType("disbursement")),
        "↗",
        t("loanPortfolio"),
      ],
      [t("loanRepayments"), money(totalType("repayment")), "↙", t("repayment")],
      [t("outstanding"), money(outstanding()), "◷", t("activeLoans")],
      [
        t("activeLoans"),
        active.length,
        "▣",
        `${state.data.loans.length} ${t("loanTable")}`,
      ],
    ],
  )}<section class="panel table-panel"><div class="table-toolbar"><h2>${t("loanTable")}</h2><span class="helper">${state.lang === "bn" ? "সুদ ও অতিরিক্ত ফি নেই" : "Interest-free principal only"}</span></div><div class="table-wrap"><table><thead><tr><th>${t("loan")}</th><th>${t("member")}</th><th>${t("original")}</th><th>${t("previouslyRepaid")}</th><th>${t("remaining")}</th><th>${t("date")}</th><th>${t("status")}</th><th>${t("actions")}</th></tr></thead><tbody>${state.data.loans.map((l) => `<tr><td>${esc(l.id.slice(-10).toUpperCase())}</td><td>${personCell(member(l.memberId) || { name: "Unknown", phone: "" })}</td><td>${money(l.original)}</td><td>${money(l.repaid)}</td><td>${money(l.remaining)}</td><td>${dateFmt(l.date)}</td><td><span class="badge ${l.voided ? "voided-label" : l.remaining ? "" : "repayment"}">${l.voided ? (state.lang === "bn" ? "বাতিল" : "VOIDED") : l.remaining ? t("active") : t("completedLoans")}</span></td><td>${!l.voided && l.remaining ? `<button class="btn" data-repay="${esc(l.id)}">${t("repayment")}</button>` : "—"}</td></tr>`).join("") || `<tr><td colspan="8"><div class="empty-state">${t("noData")}</div></td></tr>`}</tbody></table></div></section>`;
}
function activityLogPage() {
  const q = (state.activitySearch || "").toLowerCase();
  const type = state.activityType || "all";
  const from = state.activityFrom || "";
  const to = state.activityTo || "";
  const rows = state.data.activities.filter((a) => {
    const memberInfo = a.memberId ? member(a.memberId) : null;
    const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(a.at));
    return (type === "all" || a.actionType === type) && (!from || day >= from) && (!to || day <= to) && (!q || `${a.description} ${a.account} ${a.transactionId} ${memberInfo?.name || ""} ${a.actor}`.toLowerCase().includes(q));
  });
  const jst = (value) => new Intl.DateTimeFormat(state.lang === "bn" ? "bn-BD" : "en-GB", { timeZone: "Asia/Tokyo", year: "numeric", month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date(value));
  return `${heading(t("activityLog"), state.lang === "bn" ? "প্রশাসনিক কার্যক্রমের অপরিবর্তনীয় স্থানীয় ইতিহাস" : "Read-only administrative history · Japan Standard Time (UTC+09:00)")}<section class="panel table-panel"><div class="table-toolbar"><h2>${state.lang === "bn" ? "কার্যক্রমের ইতিহাস" : "Activity history"}</h2><div class="toolbar-group"><input class="search" id="activity-search" aria-label="Search activity" placeholder="${state.lang === "bn" ? "কার্যক্রম খুঁজুন" : "Search activity"}" value="${esc(state.activitySearch || "")}"><select id="activity-type" aria-label="Filter activity type"><option value="all">${t("allTypes")}</option>${[...new Set(state.data.activities.map((a) => a.actionType || "admin_action"))].map((v) => `<option value="${esc(v)}" ${v === type ? "selected" : ""}>${esc(v.replaceAll("_", " "))}</option>`).join("")}</select><input id="activity-from" aria-label="From date" type="date" value="${esc(from)}"><input id="activity-to" aria-label="To date" type="date" value="${esc(to)}"></div></div><div class="table-wrap"><table><thead><tr><th>${state.lang === "bn" ? "কার্যক্রম আইডি" : "Activity ID"}</th><th>${t("type")}</th><th>${state.lang === "bn" ? "বিবরণ" : "Description"}</th><th>${t("member")}</th><th>${t("account")}</th><th>${t("transactionId")}</th><th>${state.lang === "bn" ? "আগে / পরে" : "Previous / new"}</th><th>${state.lang === "bn" ? "প্রশাসক" : "Admin"}</th><th>${state.lang === "bn" ? "তারিখ ও সময় (JST)" : "Timestamp (JST)"}</th></tr></thead><tbody>${rows.map((a) => `<tr class="${a.actionType === "transaction_reversal" || a.actionType === "record_deletion" ? "activity-important" : ""}"><td>${esc(a.id || "—")}</td><td>${esc((a.actionType || "admin_action").replaceAll("_", " "))}</td><td>${esc(a.description || a.label || "—")}</td><td>${esc(member(a.memberId)?.name || a.memberName || "—")}</td><td>${esc(a.account || "—")}</td><td>${esc(a.transactionId || "—")}</td><td>${esc([a.previous, a.next].filter((v) => v != null).map((v) => typeof v === "string" ? v : JSON.stringify(v)).join(" → ") || "—")}</td><td>${esc(a.actor || "Admin")}</td><td>${esc(jst(a.at))}</td></tr>`).join("") || `<tr><td colspan="9"><div class="empty-state">${t("noData")}</div></td></tr>`}</tbody></table></div><p class="helper">${state.lang === "bn" ? "এই পর্দায় কার্যক্রম লগ সম্পাদনা বা মুছে ফেলার কোনো সুবিধা নেই।" : "Activity entries are read-only in this interface; there are no edit, delete, clear, or reset controls."}</p></section>`;
}
function transactionsPage() {
  const q = state.search.toLowerCase();
  const rows = state.data.transactions.filter(
    (x) =>
      (state.filter === "all" || x.type === state.filter) &&
      (!q ||
        x.id.toLowerCase().includes(q) ||
        memberName(x.memberId).toLowerCase().includes(q) ||
        x.receipt.toLowerCase().includes(q)),
  );
  return `${heading(t("transactionsTitle"), `${state.data.transactions.length} ${t("transactions")}`)}${txTable(rows, t("recentTransactions"), `<input class="search" id="tx-search" placeholder="${t("search")}" value="${esc(state.search)}"><select id="tx-filter"><option value="all">${t("allTypes")}</option>${["deposit", "withdrawal", "disbursement", "repayment"].map((x) => `<option value="${x}" ${state.filter === x ? "selected" : ""}>${typeLabel(x)}</option>`).join("")}</select>`)}<div class="notice">${state.lang === "bn" ? "নিশ্চিত লেনদেন পরিবর্তন করা যায় না।" : "Confirmed transactions cannot be edited."}</div>`;
}
function reportsPage() {
  return `${heading(t("reportTitle"), t("reportSubtitle"))}<div class="report-cards">${[
    [t("transactionsTitle"), "transactions"],
    [t("cashDeposit"), "deposit"],
    [t("cashWithdrawal"), "withdrawal"],
    [t("loans"), "disbursement"],
    [t("repayment"), "repayment"],
    [t("outstanding"), "outstanding"],
  ]
    .map(
      ([name, key]) =>
        `<article class="report-card"><h3>${esc(name)}</h3><p>${esc(t("reportSubtitle"))}</p><strong>${key === "outstanding" ? money(outstanding()) : money(key === "transactions" ? state.data.transactions.filter((x) => !x.voided).reduce((s, x) => s + x.amount, 0) : totalType(key))}</strong></article>`,
    )
    .join(
      "",
    )}</div><section class="panel" style="margin-top:15px"><div class="panel-head"><h2>${t("recentTransactions")}</h2><button class="btn" id="export-csv">${state.lang === "bn" ? "CSV ডাউনলোড" : "Download CSV"}</button></div><p class="helper">${state.lang === "bn" ? "রিপোর্টের অঙ্ক স্থানীয় লেজার থেকে গণনা করা হয়েছে।" : "Report totals are calculated from the local ledger."}</p></section>${txTable(state.data.transactions, t("transactionsTitle"))}`;
}
function verificationPage() {
  return `${heading(t("verifyTitle"), t("verifyDesc"))}<section class="panel"><h2>${t("verifyTitle")}</h2><p class="helper">${state.lang === "bn" ? "এই সংস্করণে QR ক্যামেরা স্ক্যানার বা QR ইমেজ আপলোড নেই। রসিদের তথ্য এখানে যাচাই করুন।" : "Camera QR scanning and QR-image upload are not included in this version. Verify an existing local receipt record below."}</p><form id="verify-form" class="setting-form"><div class="field"><label>${t("receiptNumber")} / ${t("transactionId")}</label><input class="field-input" name="receipt" required placeholder="8-digit receipt or transaction ID"></div><button class="btn btn-primary" type="submit">${t("verify")}</button></form><div id="verify-result"></div></section><section class="panel" style="margin-top:14px"><h2>${state.lang === "bn" ? "সাম্প্রতিক রসিদ" : "Recent receipts"}</h2><div class="table-wrap"><table><thead><tr><th>${t("receiptNumber")}</th><th>${t("member")}</th><th>${t("type")}</th><th>${t("amount")}</th><th>${t("actions")}</th></tr></thead><tbody>${
    state.data.transactions
      .slice(0, 8)
      .map(
        (x) =>
          `<tr><td>${esc(x.receipt)}</td><td>${esc(memberName(x.memberId))}</td><td>${badge(x.type)}</td><td>${money(x.amount)}</td><td><button class="btn" data-verify="${esc(x.id)}">${t("verify")}</button></td></tr>`,
      )
      .join("") ||
    `<tr><td colspan="5"><div class="empty-state">${t("noData")}</div></td></tr>`
  }</tbody></table></div></section>`;
}
function settingsPage() {
  const s = state.data.settings;
  return `${heading(t("settingsTitle"), t("localMode"))}<div class="settings-grid"><section class="panel"><h2>${t("settingsTitle")}</h2><form id="settings-form" class="setting-form"><div class="field"><label for="society-name">${t("societyName")}</label><input class="field-input" id="society-name" name="society" value="${esc(s.society)}" placeholder="${t("placeholderName")}" required></div><div class="field"><label>${t("address")}</label><input class="field-input" name="address" value="${esc(s.address)}" placeholder="—"></div><div class="field"><label>${t("phone")}</label><input class="field-input" name="phone" value="${esc(s.phone)}" placeholder="—"></div><div class="field"><label>${t("authorized")}</label><input class="field-input" name="authorized" value="${esc(s.authorized)}" placeholder="—"></div><button class="btn btn-primary" type="submit">${t("saveSettings")}</button></form></section></div>`;
}
function profilePage() {
  const m = member(state.memberId);
  if (!m) return membersPage();
  const rows = state.data.transactions.filter((x) => x.memberId === m.id);
  return `${heading(t("memberProfile"), m.account, `<button class="btn btn-primary" data-statement="${esc(m.id)}">${state.lang === "bn" ? "স্টেটমেন্ট ডাউনলোড" : "Download Statement"}</button><button class="btn" data-action="deposit" data-member-id="${esc(m.id)}">＋ ${t("cashDeposit")}</button><button class="btn" data-action="withdrawal" data-member-id="${esc(m.id)}">− ${t("cashWithdrawal")}</button>`)}${metrics(
    [
      [t("balance"), money(accountBalance(m.id)), "◉", m.account],
      [t("eligible"), m.eligible ? t("eligible") : t("notEligible"), "✓", t("loanEligibility")],
      [t("cashDeposit"), money(rows.filter((x) => !x.voided && x.type === "deposit").reduce((s, x) => s + x.amount, 0)), "＋", t("transactions")],
      [t("cashWithdrawal"), money(rows.filter((x) => !x.voided && x.type === "withdrawal").reduce((s, x) => s + x.amount, 0)), "−", t("transactions")],
      [state.lang === "bn" ? "ঋণ জমা" : "Loan disbursement credits", money(rows.filter((x) => !x.voided && x.type === "disbursement").reduce((s, x) => s + x.amount, 0)), "¥", t("loans")],
    ],
  )}<section class="panel"><div class="panel-head"><h2>${esc(m.name)}</h2><span class="heading-actions"><button class="btn" data-eligibility="${esc(m.id)}">${m.eligible ? t("makeIneligible") : t("makeEligible")}</button><button class="btn" data-active="${esc(m.id)}">${m.active ? t("deactivate") : t("activate")}</button><button class="btn btn-danger" data-delete-member="${esc(m.id)}">${state.lang === "bn" ? "সদস্য মুছুন" : "Delete member"}</button></span></div><div class="receipt-details"><div><span>${t("account")}</span><strong>${esc(m.account)}</strong></div><div><span>${t("phone")}</span><strong>${esc(m.phone || "—")}</strong></div><div><span>${t("address")}</span><strong>${esc(m.address || "—")}</strong></div><div><span>${t("joined")}</span><strong>${dateFmt(m.joined)}</strong></div></div></section><div style="margin-top:15px">${txTable(rows, t("transactionsTitle"))}</div>`;
}
function typePage(type) {
  const rows = state.data.transactions.filter((x) => x.type === type);
  return `${heading(t(type), `${rows.length} ${t("transactions")}`, `<button class="btn btn-primary" data-action="${type}">＋ ${t(type)}</button>`)}${txTable(rows, t(type))}`;
}
function setupNotice() {
  const bn = state.lang === "bn";
  const steps = [];
  if (!state.data.settings.society)
    steps.push(bn ? "সেটিংসে সমিতির নাম, ঠিকানা ও ফোন নম্বর দিন" : "Enter the society name, address and phone in Settings");
  if (!state.data.members.length)
    steps.push(bn ? "প্রথম সদস্য নিবন্ধন করুন" : "Register the first member");
  if (!steps.length) return "";
  return `<section class="panel setup-panel"><h2>${bn ? "শুরু করার ধাপ" : "Getting started"}</h2><ol>${steps.map((x) => `<li>${x}</li>`).join("")}</ol><button class="btn btn-primary" data-page="settings">${t("settings")}</button> <button class="btn" data-action="member">${t("addMember")}</button></section>`;
}
function render() {
  renderNav();
  document.querySelector("#page-title").textContent = t(
    state.page === "profile" ? "members" : state.page,
  );
  document.title = `${t(state.page === "profile" ? "members" : state.page)} | ${state.data.settings.society || "সমবায়"}`;
  const pages = {
    dashboard,
    members: membersPage,
    loans: loansPage,
    transactions: transactionsPage,
    reports: reportsPage,
    activityLog: activityLogPage,
    verification: verificationPage,
    settings: settingsPage,
    deposit: () => typePage("deposit"),
    withdrawal: () => typePage("withdrawal"),
    repayment: () => typePage("repayment"),
    profile: profilePage,
  };
  document.querySelector("#page-content").innerHTML =
    pages[state.page]?.() || dashboard();
  bindPage();
}
function openDialog(action, memberId = null) {
  const memberOpts = state.data.members
    .filter((m) => m.active)
    .map(
      (m) =>
        `<option value="${esc(m.id)}" ${m.id === memberId ? "selected" : ""}>${esc(m.account)} — ${esc(m.name)} (${money(accountBalance(m.id))})${!m.eligible && action === "disbursement" ? " · " + t("notEligible") : ""}</option>`,
    )
    .join("");
  const config = {
    member: {
      title: t("register"),
      fields: [
        ["name", t("name"), "text", true],
        ["account", t("account"), "text", true],
        ["phone", t("phone"), "tel", false],
        ["address", t("address"), "text", false],
        ["joined", t("joinDate"), "date", true],
        ["initial", t("initialDeposit"), "number", false],
      ],
    },
    deposit: {
      title: t("depositTitle"),
      fields: [
        ["memberId", t("selectMember"), "member", true],
        ["amount", t("depositAmount"), "number", true],
        ["date", t("date"), "date", true],
        ["payment", t("paymentMethod"), "select", true],
        ["notes", t("notes"), "textarea", false],
      ],
    },
    withdrawal: {
      title: t("withdrawTitle"),
      fields: [
        ["memberId", t("selectMember"), "member", true],
        ["amount", t("withdrawAmount"), "number", true],
        ["date", t("date"), "date", true],
        ["notes", t("notes"), "textarea", false],
      ],
    },
    disbursement: {
      title: t("loanTitle"),
      fields: [
        ["memberId", t("selectMember"), "member", true],
        ["amount", t("loanAmount"), "number", true],
        ["purpose", t("purpose"), "text", true],
        ["date", t("date"), "date", true],
        ["expected", t("expectedDate"), "date", false],
        ["notes", t("notes"), "textarea", false],
      ],
    },
    repayment: {
      title: t("repaymentTitle"),
      fields: [
        ["loanId", t("loan"), "loan", true],
        ["amount", t("repaymentAmount"), "number", true],
        ["date", t("date"), "date", true],
        ["notes", t("notes"), "textarea", false],
      ],
    },
  }[action];
  if (!config) return;
  document.querySelector("#dialog-title").textContent = config.title;
  document.querySelector("#dialog-kicker").textContent =
    state.lang === "bn" ? "নতুন রেকর্ড" : "NEW RECORD";
  document.querySelector("#dialog-body").innerHTML =
    `<form id="entry-form" data-action="${action}"><div class="form-grid">${config.fields
      .map(
        ([name, label, type, required]) =>
          `<div class="field ${type === "textarea" ? "full" : ""}"><label for="f-${name}">${esc(label)}${required ? " *" : ""}</label>${
            type === "member"
              ? `<select id="f-${name}" name="${name}" required><option value="">${t("selectMember")}</option>${memberOpts}</select>`
              : type === "loan"
                ? `<select id="f-${name}" name="${name}" required><option value="">${t("all")}</option>${state.data.loans
                    .filter((l) => l.remaining > 0)
                    .map(
                      (l) =>
                        `<option value="${esc(l.id)}">${esc(memberName(l.memberId))} · ${esc(l.id.slice(-8))} — ${money(l.remaining)}</option>`,
                    )
                    .join("")}</select>`
                : type === "select"
                  ? `<select id="f-${name}" name="${name}" required>${state.lang === "bn" ? "<option>নগদ</option><option>ব্যাংক ট্রান্সফার</option><option>মোবাইল ফিনান্সিয়াল সার্ভিস</option>" : "<option>Cash</option><option>Bank transfer</option><option>Mobile financial service</option>"}</select>`
                  : type === "textarea"
                    ? `<textarea id="f-${name}" name="${name}" maxlength="300"></textarea>`
                    : `<input class="field-input" id="f-${name}" name="${name}" type="${type}" ${type === "number" ? 'min="1" step="1" inputmode="numeric"' : ""} ${required ? "required" : ""} ${type === "date" ? 'value="' + today() + '"' : ""}>`
          }</div>`,
      )
      .join(
        "",
      )}</div>${action === "disbursement" ? `<div class="notice warning">${state.lang === "bn" ? "ঋণ সম্পূর্ণ সুদমুক্ত। বিতরণের আগে নিশ্চিতকরণ দেখানো হবে।" : "Interest-free principal only. Confirmation is required before disbursement."}</div>` : ""}<div class="form-actions"><button type="button" class="btn" id="form-cancel">${t("cancel")}</button><button class="btn btn-primary" type="submit">${t("save")}</button></div></form>`;
  openOverlay();
  document.querySelector("#form-cancel").onclick = closeDialog;
  document.querySelector("#entry-form").addEventListener("submit", submitEntry);
}
function amountYen(v) {
  const n = Number(v);
  if (!Number.isSafeInteger(n) || n <= 0) throw Error(t("positive"));
  return n;
}
let lastFocus = null;
function openOverlay() {
  lastFocus = document.activeElement;
  const o = document.querySelector("#overlay");
  o.hidden = false;
  document.querySelector(".app-shell").inert = true;
  (o.querySelector("input, select, textarea, #receipt-print") || o.querySelector("#dialog-close")).focus();
}
function closeDialog() {
  document.querySelector("#overlay").hidden = true;
  document.querySelector(".app-shell").inert = false;
  lastFocus?.focus?.();
}
function requireTypedConfirmation(title, description, onConfirm, details = {}) {
  document.querySelector("#dialog-kicker").textContent = state.lang === "bn" ? "নিরাপত্তা নিশ্চিতকরণ" : "SECURITY CONFIRMATION";
  document.querySelector("#dialog-title").textContent = title;
  document.querySelector("#dialog-body").innerHTML = `<p class="helper">${esc(description)}</p><form id="confirm-action-form" class="setting-form"><div class="field"><label for="confirm-word">${state.lang === "bn" ? "চালিয়ে যেতে CONFIRM লিখুন" : "Type CONFIRM exactly to continue"}</label><input class="field-input" id="confirm-word" name="confirmWord" autocomplete="off" required></div><div class="form-actions"><button type="button" class="btn" id="confirm-cancel">${t("cancel")}</button><button type="submit" class="btn btn-danger">${state.lang === "bn" ? "নিশ্চিত করুন" : "Confirm"}</button></div></form>`;
  openOverlay();
  document.querySelector("#confirm-cancel").onclick = closeDialog;
  document.querySelector("#confirm-action-form").onsubmit = (event) => {
    event.preventDefault();
    if (new FormData(event.currentTarget).get("confirmWord") !== "CONFIRM") {
      addActivity("Failed confirmation attempt", { actionType: "failed_confirmation", memberId: details.memberId, account: details.account, transactionId: details.transactionId });
      save();
      toast(state.lang === "bn" ? "সঠিক শব্দ CONFIRM লিখুন" : "Confirmation failed. Type CONFIRM exactly.", true);
      event.currentTarget.reset();
      document.querySelector("#confirm-word").focus();
      return;
    }
    closeDialog();
    onConfirm();
  };
}
function toast(msg, error = false) {
  const el = document.createElement("div");
  el.className = `toast ${error ? "error" : ""}`;
  el.textContent = msg;
  document.querySelector("#toast-region").append(el);
  setTimeout(() => el.remove(), 3200);
}
function submitEntry(e) {
  e.preventDefault();
  const form = e.currentTarget;
  if (form.dataset.busy) return;
  form.dataset.busy = "true";
  const d = Object.fromEntries(new FormData(form));
  try {
    let tx = null;
    if (form.dataset.action === "member") {
      if (state.data.members.some((m) => m.account.trim() === d.account.trim()))
        throw Error(t("accountExists"));
      const m = {
        id: uid("M"),
        account: d.account.trim(),
        name: d.name.trim(),
        phone: d.phone.trim(),
        address: d.address.trim(),
        joined: d.joined,
        eligible: false,
        active: true,
      };
      if (!m.name || !m.account) throw Error("Required fields missing");
      state.data.members.unshift(m);
      addActivity(`${t("memberCreated")} · ${m.name}`, { actionType: "member_registration", memberId: m.id, account: m.account, next: { name: m.name, account: m.account, phone: m.phone } });
      if (d.initial && Number(d.initial) > 0)
        tx = postTransaction({
          memberId: m.id,
          type: "deposit",
          amount: amountYen(d.initial),
          date: d.joined,
          notes: state.lang === "bn" ? "প্রাথমিক জমা" : "Initial deposit",
        });
      else save();
      state.memberId = m.id;
      state.page = "profile";
    } else if (form.dataset.action === "repayment") {
      const loan = state.data.loans.find((x) => x.id === d.loanId);
      if (!loan) throw Error("Loan not found");
      tx = postTransaction({
        memberId: loan.memberId,
        loanId: loan.id,
        type: "repayment",
        amount: amountYen(d.amount),
        date: d.date,
        notes: d.notes,
      });
    } else {
      const type = form.dataset.action;
      const m = member(d.memberId);
      if (type === "disbursement") {
        if (!m.eligible) throw Error(t("notEligible"));
        if (amountYen(d.amount) > cashBalance())
          throw Error(t("insufficient"));
        if (
          !confirm(
            state.lang === "bn"
              ? `${m.name} কে ${money(amountYen(d.amount))} সুদমুক্ত ঋণ বিতরণ করবেন?`
              : `Disburse an interest-free loan of ${money(amountYen(d.amount))} to ${m.name}?`,
          )
        ) {
          form.dataset.busy = "";
          return;
        }
        const loan = {
          id: uid("LN"),
          memberId: m.id,
          original: amountYen(d.amount),
          repaid: 0,
          remaining: amountYen(d.amount),
          purpose: d.purpose,
          date: d.date,
          expected: d.expected,
          status: "active",
        };
        tx = postTransaction({
          memberId: m.id,
          type: "disbursement",
          amount: loan.original,
          notes: `${d.purpose}${d.notes ? " · " + d.notes : ""}`,
          date: d.date,
          loanId: loan.id,
        });
        state.data.loans.unshift(loan);
        save();
      } else
        tx = postTransaction({
          memberId: m.id,
          type,
          amount: amountYen(d.amount),
          date: d.date,
          notes: [d.payment, d.notes].filter(Boolean).join(" · "),
        });
    }
    closeDialog();
    state.receiptId = tx?.id || null;
    render();
    toast(t("saved"));
    if (tx) showReceipt(tx.id);
  } catch (err) {
    form.dataset.busy = "";
    toast(err.message || "Unable to save", true);
  }
}
function showReceipt(id) {
  const x = state.data.transactions.find((tx) => tx.id === id);
  if (!x) return;
  const m = member(x.memberId);
  addActivity(`Receipt generated · ${x.receipt}`, { actionType: "receipt_generation", memberId: x.memberId, account: m?.account, transactionId: x.id });
  save();
  document.querySelector("#dialog-kicker").textContent = t("receiptTitle").toUpperCase();
  document.querySelector("#dialog-title").textContent = t("receiptTitle");
  document.querySelector("#dialog-body").innerHTML =
    `<article class="receipt" id="receipt-printable"><header class="receipt-brand"><div class="receipt-logo" aria-hidden="true">N</div><div><h3>${esc(state.data.settings.society || "Nippon Unity Cooperative Society")}</h3><small>${esc([state.data.settings.address, state.data.settings.phone].filter(Boolean).join(" · "))}</small></div><div class="receipt-identifiers"><span>${state.lang === "bn" ? "রসিদ নম্বর" : "RECEIPT NO."}</span><strong>${esc(x.receipt)}</strong></div></header><div class="receipt-amount"><small>${typeLabel(x.type)}${x.voided ? ` · ${state.lang === "bn" ? "বাতিল" : "VOIDED"}` : ""}</small><strong>${money(x.amount)}</strong><small>JPY · ${dateFmt(x.date)}</small></div><div class="receipt-details"><div><span>${t("transactionId")}</span><strong>${esc(x.id)}</strong></div><div><span>${t("member")}</span><strong>${esc(m?.name || "")}</strong></div><div><span>${t("account")}</span><strong>${esc(m?.account || "")}</strong></div><div><span>${t("dateTime")}</span><strong>${new Intl.DateTimeFormat(state.lang === "bn" ? "bn-BD" : "en-GB", { timeZone: "Asia/Tokyo", dateStyle: "medium", timeStyle: "medium" }).format(new Date(x.createdAt))} JST</strong></div>${x.previousBalance !== null ? `<div><span>${t("previousBalance")}</span><strong>${money(x.previousBalance)}</strong></div><div><span>${t("newBalance")}</span><strong>${money(x.newBalance)}</strong></div>` : ""}<div><span>${t("notes")}</span><strong>${esc(x.notes || "—")}</strong></div><div><span>${t("authorized")}</span><strong>${esc(state.data.settings.authorized || "—")}</strong></div></div><footer class="receipt-footer"><div><small>${state.lang === "bn" ? "যাচাই কোড" : "VERIFICATION CODE"}</small><strong>${esc(x.verificationId)}</strong></div><div id="receipt-qr" role="img" aria-label="Receipt verification QR code"></div></footer></article><div class="form-actions receipt-actions"><button class="btn" id="receipt-verify">${t("verify")}</button><button class="btn" id="receipt-close">${t("cancel")}</button><button class="btn" data-download-jpg>${state.lang === "bn" ? "JPG ডাউনলোড" : "Download JPG"}</button><button class="btn" data-download-pdf>${state.lang === "bn" ? "PDF ডাউনলোড" : "Download PDF"}</button><button class="btn" data-print-receipt>${state.lang === "bn" ? "প্রিন্ট" : "Print"}</button></div>`;
  openOverlay();
  if (window.QRCode) new QRCode(document.querySelector("#receipt-qr"), JSON.stringify({ receipt: x.receipt, transactionId: x.id, verificationId: x.verificationId, amountJPY: x.amount }), { width: 124, height: 124, colorDark: "#17364b", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M });
  document.querySelector("#receipt-close").onclick = closeDialog;
  document.querySelector("[data-download-jpg]").onclick = downloadReceiptJpg;
  document.querySelector("[data-download-pdf]").onclick = () => downloadReceiptPdf(x);
  document.querySelector("[data-print-receipt]").onclick = () => { addActivity("Receipt print requested", { actionType: "receipt_print", memberId: x.memberId, account: m?.account, transactionId: x.id }); save(); window.print(); };
  document.querySelector("#receipt-verify").onclick = () => { closeDialog(); state.page = "verification"; render(); verifyLocal(x.receipt); };
}
async function downloadReceiptPdf(transaction) {
  const receipt = document.querySelector("#receipt-printable");
  const jsPDF = window.jspdf?.jsPDF;
  if (!receipt || !window.html2canvas || !jsPDF) { toast(state.lang === "bn" ? "PDF জেনারেটর লোড হয়নি; Print ব্যবহার করুন" : "PDF export is unavailable. Use Print to save this receipt as PDF.", true); return; }
  try {
    const canvas = await window.html2canvas(receipt, { scale: 3, backgroundColor: "#ffffff", useCORS: true });
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const width = 180;
    const height = canvas.height * width / canvas.width;
    pdf.addImage(canvas.toDataURL("image/jpeg", 0.98), "JPEG", (210 - width) / 2, 15, width, height, undefined, "FAST");
    pdf.save(`receipt-${transaction.receipt}.pdf`);
    addActivity("Receipt PDF downloaded", { actionType: "receipt_download", memberId: transaction.memberId, account: member(transaction.memberId)?.account, transactionId: transaction.id });
    save();
  } catch { toast(state.lang === "bn" ? "PDF তৈরি করা যায়নি" : "Could not create the PDF receipt.", true); }
}
function downloadReceiptJpg() {
  const receipt = document.querySelector("#receipt-printable");
  if (!receipt) return;
  if (!window.html2canvas) { toast(state.lang === "bn" ? "JPG রেন্ডারার লোড হয়নি" : "Receipt image renderer is unavailable. Use PDF / Print instead.", true); return; }
  window.html2canvas(receipt, { scale: 3, backgroundColor: "#ffffff", useCORS: true }).then((canvas) => {
    const link = document.createElement("a");
    link.download = `receipt-${document.querySelector(".receipt-identifiers strong")?.textContent || "record"}.jpg`;
    link.href = canvas.toDataURL("image/jpeg", 0.96);
    link.click();
    const txId = document.querySelector(".receipt-details strong")?.textContent || "";
    addActivity("Receipt JPG downloaded", { actionType: "receipt_download", transactionId: txId }); save();
  }).catch(() => toast(state.lang === "bn" ? "JPG তৈরি করা যায়নি" : "Could not create the JPG receipt.", true));
}
function downloadMemberStatement(memberId) {
  const m = member(memberId);
  if (!m) return;
  const rows = state.data.transactions.filter((tx) => tx.memberId === m.id).sort((a, b) => a.date.localeCompare(b.date) || (a.createdAt || "").localeCompare(b.createdAt || ""));
  const deposits = rows.filter((tx) => !tx.voided && tx.type === "deposit").reduce((sum, tx) => sum + tx.amount, 0);
  const withdrawals = rows.filter((tx) => !tx.voided && tx.type === "withdrawal").reduce((sum, tx) => sum + tx.amount, 0);
  const loanCredits = rows.filter((tx) => !tx.voided && tx.type === "disbursement").reduce((sum, tx) => sum + tx.amount, 0);
  let balance = 0;
  const tr = rows.map((tx) => {
    const isCredit = ["deposit", "disbursement"].includes(tx.type);
    if (!tx.voided) balance += isCredit ? tx.amount : tx.type === "withdrawal" ? -tx.amount : 0;
    const description = `${tx.voided ? "VOIDED · " : ""}${tx.type === "disbursement" ? "Loan Disbursement Credit" : typeLabel(tx.type)}${tx.notes ? ` · ${tx.notes}` : ""}`;
    return `<tr><td>${esc(dateFmt(tx.date))}</td><td>${esc(tx.id)}</td><td>${esc(tx.receipt)}</td><td>${esc(description)}</td><td>${!tx.voided && tx.type === "withdrawal" ? money(tx.amount) : "—"}</td><td>${!tx.voided && isCredit ? money(tx.amount) : "—"}</td><td>${money(balance)}</td></tr>`;
  }).join("");
  const generated = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Tokyo", dateStyle: "medium", timeStyle: "medium" }).format(new Date()) + " JST";
  const win = window.open("", "_blank");
  if (!win) { toast(state.lang === "bn" ? "পপ-আপ অনুমতি দিন" : "Allow the statement window to open, then try again.", true); return; }
  win.opener = null;
  win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Member Statement · ${esc(m.account)}</title><style>@page{size:A4;margin:18mm 14mm;@bottom-right{content:"Page " counter(page) " of " counter(pages);font:9px Arial,sans-serif;color:#627382}}*{box-sizing:border-box}body{font:12px/1.5 Arial,sans-serif;color:#17364b;margin:0}.head{display:flex;align-items:center;gap:14px;border-bottom:2px solid #17364b;padding-bottom:16px}.seal{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:#17364b;color:white;font-size:24px;font-weight:bold}.head h1{font-size:19px;margin:0}.head p{margin:2px 0;color:#627382}.title{margin:20px 0 10px;font-size:18px}.facts{display:grid;grid-template-columns:1fr 1fr;gap:5px 20px;margin:12px 0 18px}.summary{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}.summary div{border:1px solid #dce5e9;border-radius:6px;padding:8px}.summary small{display:block;color:#627382;margin-bottom:2px}.summary strong{font-size:13px}.table{width:100%;border-collapse:collapse;font-size:10px}.table thead{display:table-header-group}.table th{background:#edf2f5;text-align:left}.table th,.table td{border-bottom:1px solid #dce5e9;padding:6px 5px;vertical-align:top}.table td:nth-child(5),.table td:nth-child(6),.table td:nth-child(7){white-space:nowrap;text-align:right}.closing{margin-top:18px;text-align:right;font-size:14px;font-weight:bold}.footer{margin-top:24px;padding-top:9px;border-top:1px solid #dce5e9;color:#627382;font-size:10px}@media print{tr{break-inside:avoid}}@media screen{body{max-width:900px;margin:28px auto;padding:0 20px}}</style></head><body><header class="head"><div class="seal">N</div><div><h1>${esc(state.data.settings.society || "Nippon Unity Cooperative Society")}</h1><p>${esc(state.data.settings.address || "—")} · ${esc(state.data.settings.phone || "—")}</p></div></header><h2 class="title">Member Savings Statement</h2><div class="facts"><span><b>Member:</b> ${esc(m.name)}</span><span><b>Account:</b> ${esc(m.account)}</span><span><b>Phone:</b> ${esc(m.phone || "—")}</span><span><b>Membership start:</b> ${esc(dateFmt(m.joined))}</span><span><b>Statement generated:</b> ${esc(generated)}</span></div><div class="summary"><div><small>Opening balance</small><strong>${money(0)}</strong></div><div><small>Total deposits</small><strong>${money(deposits)}</strong></div><div><small>Total withdrawals</small><strong>${money(withdrawals)}</strong></div><div><small>Loan disbursement credits</small><strong>${money(loanCredits)}</strong></div><div><small>Current savings balance</small><strong>${money(accountBalance(m.id))}</strong></div></div><table class="table"><thead><tr><th>Date</th><th>Transaction ID</th><th>Receipt No.</th><th>Description</th><th>Debit</th><th>Credit</th><th>Balance</th></tr></thead><tbody>${tr || `<tr><td colspan="7">No transactions recorded</td></tr>`}</tbody></table><div class="closing">Closing balance: ${money(accountBalance(m.id))}</div><div class="footer">All monetary values are whole Japanese Yen (JPY). This statement includes the complete local transaction history.</div><script>window.addEventListener('load',()=>setTimeout(()=>window.print(),250))<\/script></body></html>`);
  win.document.close();
  addActivity("Member statement downloaded", { actionType: "statement_download", memberId: m.id, account: m.account }); save();
}
function verifyLocal(receipt) {
  const result = document.querySelector("#verify-result");
  if (!result) return;
  const tx = state.data.transactions.find(
    (x) => x.receipt === receipt || x.id === receipt,
  );
  if (!tx) {
    result.innerHTML = `<div class="verification-box unverifiable">${t("notFound")}</div>`;
    return;
  }
  const reconstructed = {
    id: tx.id,
    receipt: tx.receipt,
    verificationId: tx.verificationId,
    memberId: tx.memberId,
    type: tx.type,
    amount: tx.amount,
    notes: tx.notes,
    date: tx.date,
    createdAt: tx.createdAt,
  };
  const valid = state.data.transactions.some(
    (x) =>
      x.id === reconstructed.id &&
      x.receipt === reconstructed.receipt &&
      x.verificationId === reconstructed.verificationId &&
      x.amount === reconstructed.amount &&
      x.type === reconstructed.type &&
      x.memberId === reconstructed.memberId &&
      x.date === reconstructed.date &&
      x.notes === reconstructed.notes,
  );
  addActivity(`Receipt verification ${valid ? "matched" : "failed"} · ${tx.receipt}`, { actionType: "receipt_verification", memberId: tx.memberId, account: member(tx.memberId)?.account, transactionId: tx.id }); save();
  result.innerHTML = `<div class="verification-box ${valid ? "verified" : "invalid"}"><strong>${valid ? (state.lang === "bn" ? "যাচাইকৃত মূল রসিদ" : "VERIFIED · Original receipt") : t("invalid")}</strong><p>${valid ? t("signatureWarning") : t("invalid")}</p><div class="receipt-details"><div><span>${t("receiptNumber")}</span><strong>${esc(tx.receipt)}</strong></div><div><span>${t("transactionId")}</span><strong>${esc(tx.id)}</strong></div><div><span>${t("member")}</span><strong>${esc(memberName(tx.memberId))}</strong></div><div><span>${t("amount")}</span><strong>${money(tx.amount)}</strong></div></div></div>`;
}
function bindPage() {
  document
    .querySelectorAll("[data-action]")
    .forEach(
      (b) =>
        (b.onclick = () =>
          openDialog(b.dataset.action, b.dataset.memberId || null)),
    );
  document.querySelectorAll("[data-member]").forEach(
    (b) =>
      (b.onclick = () => {
        state.memberId = b.dataset.member;
        state.page = "profile";
        render();
      }),
  );
  document
    .querySelectorAll("[data-receipt]")
    .forEach((b) => (b.onclick = () => showReceipt(b.dataset.receipt)));
  document.querySelectorAll("[data-eligibility]").forEach(
    (b) =>
      (b.onclick = () => {
        const m = member(b.dataset.eligibility);
        const previous = m.eligible;
        m.eligible = !m.eligible;
        addActivity(`${m.name} · ${t(m.eligible ? "eligible" : "notEligible")}`, { actionType: "member_update", memberId: m.id, account: m.account, previous: { eligible: previous }, next: { eligible: m.eligible } });
        save();
        render();
      }),
  );
  document.querySelectorAll("[data-active]").forEach(
    (b) =>
      (b.onclick = () => {
        const m = member(b.dataset.active);
        const previous = m.active;
        m.active = !m.active;
        addActivity(`${m.name} · ${t(m.active ? "active" : "inactive")}`, { actionType: "member_update", memberId: m.id, account: m.account, previous: { active: previous }, next: { active: m.active } });
        save();
        render();
      }),
  );
  document.querySelectorAll("[data-repay]").forEach(
    (b) =>
      (b.onclick = () => {
        openDialog("repayment");
        const select = document.querySelector('[name="loanId"]');
        if (select) select.value = b.dataset.repay;
      }),
  );
  const ms = document.querySelector("#member-search");
  if (ms)
    ms.oninput = () => {
      state.search = ms.value;
      const pos = ms.selectionStart;
      render();
      const n = document.querySelector("#member-search");
      n.focus();
      n.setSelectionRange(pos, pos);
    };
  const mf = document.querySelector("#member-filter");
  if (mf)
    mf.onchange = () => {
      state.filter = mf.value;
      render();
    };
  const as = document.querySelector("#activity-search");
  if (as) as.oninput = () => { state.activitySearch = as.value; render(); const next = document.querySelector("#activity-search"); next.focus(); next.setSelectionRange(next.value.length, next.value.length); };
  const at = document.querySelector("#activity-type");
  if (at) at.onchange = () => { state.activityType = at.value; render(); };
  const af = document.querySelector("#activity-from");
  if (af) af.onchange = () => { state.activityFrom = af.value; render(); };
  const ato = document.querySelector("#activity-to");
  if (ato) ato.onchange = () => { state.activityTo = ato.value; render(); };
  const ts = document.querySelector("#tx-search");
  if (ts)
    ts.oninput = () => {
      state.search = ts.value;
      const p = ts.selectionStart;
      render();
      const n = document.querySelector("#tx-search");
      n.focus();
      n.setSelectionRange(p, p);
    };
  const tf = document.querySelector("#tx-filter");
  if (tf)
    tf.onchange = () => {
      state.filter = tf.value;
      render();
    };
  const vf = document.querySelector("#verify-form");
  if (vf)
    vf.onsubmit = (e) => {
      e.preventDefault();
      verifyLocal(new FormData(vf).get("receipt").trim());
    };
  document
    .querySelectorAll("[data-verify]")
    .forEach(
      (b) =>
        (b.onclick = () =>
          verifyLocal(
            state.data.transactions.find((x) => x.id === b.dataset.verify)
              ?.receipt || "",
          )),
    );
  const sf = document.querySelector("#settings-form");
  if (sf) sf.onsubmit = (e) => {
    e.preventDefault();
    const previous = { ...state.data.settings };
    const next = { ...previous, ...Object.fromEntries(new FormData(sf)) };
    const applySettings = () => {
      state.data.settings = next;
      addActivity(next.society !== previous.society ? "Society name and settings updated" : "Society settings updated", { actionType: next.society !== previous.society ? "society_name_change" : "settings_update", previous: { society: previous.society, address: previous.address, phone: previous.phone }, next: { society: next.society, address: next.address, phone: next.phone } });
      save(); render(); toast(t("saved"));
    };
    if (previous.society && next.society.trim() !== previous.society) {
      requireTypedConfirmation(state.lang === "bn" ? "সমিতির নাম পরিবর্তন" : "Change society name", `${previous.society} → ${next.society}`, applySettings);
    } else applySettings();
  };
  document.querySelectorAll("[data-delete-member]").forEach((button) => button.onclick = () => {
    const m = member(button.dataset.deleteMember);
    if (!m) return;
    requireTypedConfirmation(state.lang === "bn" ? "সদস্য রেকর্ড মুছুন" : "Delete member record", `${m.name} · ${m.account}`, () => {
      const previous = { name: m.name, active: m.active, deletedAt: m.deletedAt || null };
      const hasFinancialHistory = state.data.transactions.some((tx) => tx.memberId === m.id) || state.data.loans.some((loan) => loan.memberId === m.id);
      if (hasFinancialHistory) { m.deletedAt = now(); m.active = false; }
      else state.data.members = state.data.members.filter((entry) => entry.id !== m.id);
      addActivity(`${hasFinancialHistory ? "Member archived to preserve linked financial history" : "Member record deleted"}: ${m.name}`, { actionType: "record_deletion", memberId: m.id, account: m.account, previous, next: { deletedAt: m.deletedAt || null, archived: hasFinancialHistory }, memberName: m.name });
      save(); state.page = "members"; render(); toast(t("saved"));
    }, { memberId: m.id, account: m.account });
  });
  document.querySelectorAll("[data-void]").forEach((button) => button.onclick = () => {
    const tx = state.data.transactions.find((entry) => entry.id === button.dataset.void);
    if (!tx || tx.voided) return;
    const linkedLoan = tx.loanId ? state.data.loans.find((loan) => loan.id === tx.loanId) : null;
    const unsafeDisbursement = tx.type === "disbursement" && (accountBalance(tx.memberId) < tx.amount || (linkedLoan && linkedLoan.repaid > 0));
    const unsafeDeposit = tx.type === "deposit" && (accountBalance(tx.memberId) < tx.amount || cashBalance() < tx.amount);
    if (unsafeDisbursement || unsafeDeposit) {
      toast(state.lang === "bn" ? "এই লেনদেন নিরাপদে বাতিল করা যাবে না; সংশ্লিষ্ট সঞ্চয় বা পরিশোধ পরিবর্তিত হয়েছে" : "This transaction cannot be safely reversed because its savings balance has already been used or repaid.", true);
      return;
    }
    requireTypedConfirmation(state.lang === "bn" ? "লেনদেন বাতিল করুন" : "Void financial transaction", `${tx.id} · ${money(tx.amount)} · ${memberName(tx.memberId)}`, () => {
      tx.voided = true; tx.voidedAt = now(); tx.voidReason = "Admin-confirmed reversal";
      if (tx.type === "disbursement" && linkedLoan) linkedLoan.voided = true;
      if (tx.type === "repayment" && linkedLoan) { linkedLoan.repaid = Math.max(0, linkedLoan.repaid - tx.amount); linkedLoan.remaining = linkedLoan.original - linkedLoan.repaid; linkedLoan.status = linkedLoan.remaining ? "active" : "completed"; }
      addActivity(`Financial transaction reversed: ${tx.id} · ${money(tx.amount)}`, { actionType: "transaction_reversal", memberId: tx.memberId, account: member(tx.memberId)?.account, transactionId: tx.id, previous: { type: tx.type, amount: tx.amount }, next: { voided: true } });
      save(); render(); toast(t("saved"));
    }, { memberId: tx.memberId, account: member(tx.memberId)?.account, transactionId: tx.id });
  });
  document.querySelectorAll("[data-statement]").forEach((button) => button.onclick = () => downloadMemberStatement(button.dataset.statement));
  const csv = document.querySelector("#export-csv");
  if (csv) csv.onclick = exportCsv;
}
function exportCsv() {
  const rows = [
    [
      t("date"),
      t("transactionId"),
      t("member"),
      t("account"),
      t("type"),
      t("amount"),
      t("notes"),
    ],
    ...state.data.transactions.map((x) => [
      x.date,
      x.id,
      memberName(x.memberId),
      member(x.memberId)?.account || "",
      typeLabel(x.type),
      x.amount,
      x.notes || "",
    ]),
  ];
  const csv =
    "\ufeff" +
    rows
      .map((r) =>
        r.map((v) => '"' + String(v).replace(/^[=+\-@]/, "'$&").replaceAll('"', '""') + '"').join(","),
      )
      .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  a.download = "samabaya-transactions.csv";
  a.click();
  URL.revokeObjectURL(a.href);
  addActivity("Transaction report CSV downloaded", { actionType: "statement_download" }); save();
}
document.addEventListener("click", (e) => {
  const navButton = e.target.closest("[data-page]");
  if (navButton) {
    state.page = navButton.dataset.page;
    state.search = "";
    state.filter = "all";
    closeSidebar();
    if (location.hash.slice(1) !== state.page)
      history.pushState(null, "", `#${state.page}`);
    render();
    window.scrollTo(0, 0);
  }
});
document.querySelector("#language-toggle").onclick = () => {
  state.lang = state.lang === "bn" ? "en" : "bn";
  localStorage.setItem("samabaya.lang", state.lang);
  render();
};
const pageKeys = [...nav.map(([k]) => k), "settings"];
function closeSidebar() {
  document.querySelector("#sidebar").classList.remove("open");
  document.querySelector("#mobile-menu").setAttribute("aria-expanded", "false");
}
document.querySelector("#mobile-menu").onclick = (e) => {
  e.stopPropagation();
  const open = document.querySelector("#sidebar").classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", String(open));
};
document.addEventListener("click", (e) => {
  if (!e.target.closest("#sidebar")) closeSidebar();
});
window.addEventListener("hashchange", () => {
  const p = location.hash.slice(1);
  if (pageKeys.includes(p) && p !== state.page) {
    state.page = p;
    closeSidebar();
    render();
  }
});
document.querySelector("#dialog-close").onclick = closeDialog;
document.querySelector("#overlay").addEventListener("click", (e) => {
  if (e.target.id === "overlay") closeDialog();
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!document.querySelector("#overlay").hidden) closeDialog();
  closeSidebar();
});
state.data = load();
save();
{
  const h = location.hash.slice(1);
  if (pageKeys.includes(h)) state.page = h;
}
render();
