"use strict";
const STORE_KEY = "samabaya.v2";
const seed = () => ({
  // No sample records: society details are filled in from Settings.
  settings: { society: "", address: "", phone: "", authorized: "" },
  members: [],
  loans: [],
  transactions: [],
  activities: [],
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
    reset: "সব ডেটা মুছুন",
    resetConfirm: "সব সদস্য, ঋণ ও লেনদেনের তথ্য মুছে যাবে। চালিয়ে যাবেন?",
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
    reset: "Delete all data",
    resetConfirm: "All members, loans and transactions will be deleted. Continue?",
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
];
const t = (k) => ui[state.lang][k] || k;
const money = (p) =>
  new Intl.NumberFormat(state.lang === "bn" ? "bn-BD" : "en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 2,
  }).format((p || 0) / 100);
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
    disbursement: t("loans"),
    repayment: t("repayment"),
  })[k] || k;
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (
      saved &&
      Array.isArray(saved.members) &&
      Array.isArray(saved.transactions)
    )
      return saved;
  } catch {}
  return seed();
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
    .filter(
      (x) => x.memberId === id && ["deposit", "withdrawal"].includes(x.type),
    )
    .reduce((b, x) => b + (x.type === "deposit" ? x.amount : -x.amount), 0);
}
function cashBalance() {
  return state.data.transactions.reduce(
    (b, x) =>
      b +
      ({
        deposit: x.amount,
        withdrawal: -x.amount,
        disbursement: -x.amount,
        repayment: x.amount,
      }[x.type] || 0),
    0,
  );
}
function outstanding() {
  return state.data.loans.reduce((s, l) => s + l.remaining, 0);
}
function totalType(type) {
  return state.data.transactions
    .filter((x) => x.type === type)
    .reduce((s, x) => s + x.amount, 0);
}
function addActivity(label) {
  state.data.activities.unshift({ label, at: now() });
  state.data.activities = state.data.activities.slice(0, 20);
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
    id: uid("TX"),
    receipt: uid("RCPT"),
    verificationId: uid("VRF"),
    memberId,
    type,
    amount,
    notes,
    date,
    createdAt: now(),
    loanId,
    previousBalance: ["deposit", "withdrawal"].includes(type)
      ? accountBalance(memberId)
      : null,
    newBalance: ["deposit", "withdrawal"].includes(type)
      ? accountBalance(memberId) + (type === "deposit" ? amount : -amount)
      : null,
  };
  state.data.transactions.unshift(tx);
  addActivity(`${typeLabel(type)} · ${m.name} · ${money(amount)}`);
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
        `<tr><td>${dateFmt(x.date)}</td><td><span class="clickable" data-receipt="${esc(x.id)}">${esc(x.id.slice(-10).toUpperCase())}</span></td><td>${personCell(member(x.memberId) || { name: "Unknown", phone: "" })}</td><td>${badge(x.type)}</td><td class="${["deposit", "repayment"].includes(x.type) ? "amount-positive" : "amount-negative"}">${["deposit", "repayment"].includes(x.type) ? "+" : "−"} ${money(x.amount)}</td><td>${esc(x.notes || "—")}</td><td><button class="btn" data-receipt="${esc(x.id)}">${t("view")}</button></td></tr>`,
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
            x.type === type &&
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
    [t("cash"), money(cashBalance()), "৳", t("financialOverview")],
  ];
  const ratio = state.data.members.length
    ? Math.round(
        (state.data.members.filter((m) => m.eligible).length /
          state.data.members.length) *
          100,
      )
    : 0;
  return `${heading(t("dashboard"), new Intl.DateTimeFormat(state.lang === "bn" ? "bn-BD" : "en-BD", { dateStyle: "full" }).format(new Date()))}<div class="quick-actions"><button class="action-card deposit" data-action="deposit"><span><strong>${t("cashDeposit")}</strong><small>${state.lang === "bn" ? "সদস্যের সঞ্চয় হিসাবে অর্থ যোগ করুন" : "Add funds to a member savings account"}</small></span><span class="action-symbol">＋</span></button><button class="action-card withdraw" data-action="withdrawal"><span><strong>${t("cashWithdrawal")}</strong><small>${state.lang === "bn" ? "সদস্যের সঞ্চয় থেকে উত্তোলন" : "Withdraw funds from member savings"}</small></span><span class="action-symbol">↗</span></button></div>${setupNotice()}<div class="section-label">${t("overview")}</div>${metrics(vals)}<div class="dashboard-grid"><section class="panel"><div class="panel-head"><div><h2>${t("monthlyFlow")}</h2><div class="chart-legend"><span><i class="legend-dot" style="background:#247d68"></i>${t("deposit")}</span><span><i class="legend-dot" style="background:#c8dbe3"></i>${t("withdrawal")}</span></div></div><small>6 ${state.lang === "bn" ? "মাস" : "months"}</small></div>${chart(["deposit", "withdrawal"])}</section><section class="panel"><div class="panel-head"><h2>${t("financialOverview")}</h2><small>BDT</small></div><div class="overview-list">${[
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
      (m.name.toLowerCase().includes(q) ||
        m.account.toLowerCase().includes(q)) &&
      (state.filter === "all" ||
        (state.filter === "active" ? m.active : !m.active)),
  );
  return `${heading(t("memberList"), `${state.data.members.length} ${t("totalMembers")}`, `<button class="btn btn-primary" data-action="member">＋ ${t("addMember")}</button>`)}${metrics(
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
  )}<section class="panel table-panel"><div class="table-toolbar"><h2>${t("memberList")}</h2><div class="toolbar-group"><input class="search" id="member-search" placeholder="${t("search")}" value="${esc(state.search)}"><select id="member-filter"><option value="all">${t("all")}</option><option value="active" ${state.filter === "active" ? "selected" : ""}>${t("active")}</option><option value="inactive" ${state.filter === "inactive" ? "selected" : ""}>${t("inactive")}</option></select></div></div><div class="table-wrap"><table><thead><tr><th>${t("account")}</th><th>${t("name")}</th><th>${t("phone")}</th><th>${t("address")}</th><th>${t("balance")}</th><th>${t("joined")}</th><th>${t("status")}</th><th>${t("actions")}</th></tr></thead><tbody>${rows.map((m) => `<tr><td><strong>${esc(m.account)}</strong></td><td><span class="clickable" data-member="${esc(m.id)}">${personCell(m)}</span></td><td>${esc(m.phone || "—")}</td><td>${esc(m.address || "—")}</td><td>${money(accountBalance(m.id))}</td><td>${dateFmt(m.joined)}</td><td><span class="badge">${m.eligible ? t("eligible") : t("notEligible")}</span></td><td><button class="btn" data-member="${esc(m.id)}">${t("view")}</button></td></tr>`).join("") || `<tr><td colspan="8"><div class="empty-state">${t("noData")}</div></td></tr>`}</tbody></table></div></section>`;
}
function loansPage() {
  const active = state.data.loans.filter((l) => l.remaining > 0);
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
  )}<section class="panel table-panel"><div class="table-toolbar"><h2>${t("loanTable")}</h2><span class="helper">${state.lang === "bn" ? "সুদ ও অতিরিক্ত ফি নেই" : "Interest-free principal only"}</span></div><div class="table-wrap"><table><thead><tr><th>${t("loan")}</th><th>${t("member")}</th><th>${t("original")}</th><th>${t("previouslyRepaid")}</th><th>${t("remaining")}</th><th>${t("date")}</th><th>${t("status")}</th><th>${t("actions")}</th></tr></thead><tbody>${state.data.loans.map((l) => `<tr><td>${esc(l.id.slice(-10).toUpperCase())}</td><td>${personCell(member(l.memberId) || { name: "Unknown", phone: "" })}</td><td>${money(l.original)}</td><td>${money(l.repaid)}</td><td>${money(l.remaining)}</td><td>${dateFmt(l.date)}</td><td><span class="badge ${l.remaining ? "" : "repayment"}">${l.remaining ? t("active") : t("completedLoans")}</span></td><td>${l.remaining ? `<button class="btn" data-repay="${esc(l.id)}">${t("repayment")}</button>` : "—"}</td></tr>`).join("") || `<tr><td colspan="8"><div class="empty-state">${t("noData")}</div></td></tr>`}</tbody></table></div></section>`;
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
        `<article class="report-card"><h3>${esc(name)}</h3><p>${esc(t("reportSubtitle"))}</p><strong>${key === "outstanding" ? money(outstanding()) : money(key === "transactions" ? state.data.transactions.reduce((s, x) => s + x.amount, 0) : totalType(key))}</strong></article>`,
    )
    .join(
      "",
    )}</div><section class="panel" style="margin-top:15px"><div class="panel-head"><h2>${t("recentTransactions")}</h2><button class="btn" id="export-csv">${state.lang === "bn" ? "CSV ডাউনলোড" : "Download CSV"}</button></div><p class="helper">${state.lang === "bn" ? "রিপোর্টের অঙ্ক স্থানীয় লেজার থেকে গণনা করা হয়েছে।" : "Report totals are calculated from the local ledger."}</p></section>${txTable(state.data.transactions, t("transactionsTitle"))}`;
}
function verificationPage() {
  return `${heading(t("verifyTitle"), t("verifyDesc"))}<section class="panel"><h2>${t("verifyTitle")}</h2><p class="helper">${state.lang === "bn" ? "এই সংস্করণে QR ক্যামেরা স্ক্যানার বা QR ইমেজ আপলোড নেই। রসিদের তথ্য এখানে যাচাই করুন।" : "Camera QR scanning and QR-image upload are not included in this version. Verify an existing local receipt record below."}</p><form id="verify-form" class="setting-form"><div class="field"><label>${t("receiptNumber")} / ${t("transactionId")}</label><input class="field-input" name="receipt" required placeholder="RCPT-… or TX-…"></div><button class="btn btn-primary" type="submit">${t("verify")}</button></form><div id="verify-result"></div></section><section class="panel" style="margin-top:14px"><h2>${state.lang === "bn" ? "সাম্প্রতিক রসিদ" : "Recent receipts"}</h2><div class="table-wrap"><table><thead><tr><th>${t("receiptNumber")}</th><th>${t("member")}</th><th>${t("type")}</th><th>${t("amount")}</th><th>${t("actions")}</th></tr></thead><tbody>${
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
  return `${heading(t("settingsTitle"), t("localMode"))}<div class="settings-grid"><section class="panel"><h2>${t("settingsTitle")}</h2><form id="settings-form" class="setting-form"><div class="field"><label>${t("societyName")}</label><input class="field-input" name="society" value="${esc(s.society)}" placeholder="${t("placeholderName")}" required></div><div class="field"><label>${t("address")}</label><input class="field-input" name="address" value="${esc(s.address)}" placeholder="—"></div><div class="field"><label>${t("phone")}</label><input class="field-input" name="phone" value="${esc(s.phone)}" placeholder="—"></div><div class="field"><label>${t("authorized")}</label><input class="field-input" name="authorized" value="${esc(s.authorized)}" placeholder="—"></div><button class="btn btn-primary" type="submit">${t("saveSettings")}</button></form></section><section class="panel"><h2>${state.lang === "bn" ? "ডেটা ও সীমাবদ্ধতা" : "Data & limitations"}</h2><p class="helper">${state.lang === "bn" ? "ডেটা শুধু এই ব্রাউজারে সংরক্ষিত থাকে। ব্রাউজারের ডেটা মুছলে তথ্য হারাতে পারে, তাই নিয়মিত CSV রিপোর্ট ডাউনলোড করে রাখুন।" : "Data is stored only in this browser. Clearing browser data erases it, so download CSV reports regularly."}</p><button class="btn btn-danger" id="reset-data">${t("reset")}</button></section></div>`;
}
function profilePage() {
  const m = member(state.memberId);
  if (!m) return membersPage();
  const rows = state.data.transactions.filter((x) => x.memberId === m.id);
  return `${heading(t("memberProfile"), m.account, `<button class="btn" data-action="deposit" data-member-id="${esc(m.id)}">＋ ${t("cashDeposit")}</button><button class="btn" data-action="withdrawal" data-member-id="${esc(m.id)}">− ${t("cashWithdrawal")}</button>`)}${metrics(
    [
      [t("balance"), money(accountBalance(m.id)), "◉", m.account],
      [
        t("eligible"),
        m.eligible ? t("eligible") : t("notEligible"),
        "✓",
        t("loanEligibility"),
      ],
      [
        t("cashDeposit"),
        money(
          rows
            .filter((x) => x.type === "deposit")
            .reduce((s, x) => s + x.amount, 0),
        ),
        "＋",
        t("transactions"),
      ],
      [
        t("cashWithdrawal"),
        money(
          rows
            .filter((x) => x.type === "withdrawal")
            .reduce((s, x) => s + x.amount, 0),
        ),
        "−",
        t("transactions"),
      ],
    ],
  )}<section class="panel"><div class="panel-head"><h2>${esc(m.name)}</h2><span class="heading-actions"><button class="btn" data-eligibility="${esc(m.id)}">${m.eligible ? t("makeIneligible") : t("makeEligible")}</button><button class="btn" data-active="${esc(m.id)}">${m.active ? t("deactivate") : t("activate")}</button></span></div><div class="receipt-details"><div><span>${t("account")}</span><strong>${esc(m.account)}</strong></div><div><span>${t("phone")}</span><strong>${esc(m.phone || "—")}</strong></div><div><span>${t("address")}</span><strong>${esc(m.address || "—")}</strong></div><div><span>${t("joined")}</span><strong>${dateFmt(m.joined)}</strong></div></div></section><div style="margin-top:15px">${txTable(rows, t("transactionsTitle"))}</div>`;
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
  return `<section class="panel setup-panel"><h2>${bn ? "শুরু করার ধাপ" : "Getting started"}</h2><ol>${steps.map((x) => `<li>${x}</li>`).join("")}</ol><button class="btn btn-primary" data-page="settings">${t("settings")}</button> <button class="btn" data-action="member">＋ ${t("addMember")}</button></section>`;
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
                    : `<input class="field-input" id="f-${name}" name="${name}" type="${type}" ${type === "number" ? 'min="0.01" step="0.01"' : ""} ${required ? "required" : ""} ${type === "date" ? 'value="' + today() + '"' : ""}>`
          }</div>`,
      )
      .join(
        "",
      )}</div>${action === "disbursement" ? `<div class="notice warning">${state.lang === "bn" ? "ঋণ সম্পূর্ণ সুদমুক্ত। বিতরণের আগে নিশ্চিতকরণ দেখানো হবে।" : "Interest-free principal only. Confirmation is required before disbursement."}</div>` : ""}<div class="form-actions"><button type="button" class="btn" id="form-cancel">${t("cancel")}</button><button class="btn btn-primary" type="submit">${t("save")}</button></div></form>`;
  openOverlay();
  document.querySelector("#form-cancel").onclick = closeDialog;
  document.querySelector("#entry-form").addEventListener("submit", submitEntry);
}
function amountPaisa(v) {
  const n = Number(v);
  if (
    !Number.isFinite(n) ||
    n <= 0 ||
    !Number.isSafeInteger(Math.round(n * 100))
  )
    throw Error(t("positive"));
  return Math.round(n * 100);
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
      if (d.initial && Number(d.initial) > 0)
        tx = postTransaction({
          memberId: m.id,
          type: "deposit",
          amount: amountPaisa(d.initial),
          date: d.joined,
          notes: state.lang === "bn" ? "প্রাথমিক জমা" : "Initial deposit",
        });
      else {
        addActivity(`${t("memberCreated")} · ${m.name}`);
        save();
      }
      state.memberId = m.id;
      state.page = "profile";
    } else if (form.dataset.action === "repayment") {
      const loan = state.data.loans.find((x) => x.id === d.loanId);
      if (!loan) throw Error("Loan not found");
      tx = postTransaction({
        memberId: loan.memberId,
        loanId: loan.id,
        type: "repayment",
        amount: amountPaisa(d.amount),
        date: d.date,
        notes: d.notes,
      });
    } else {
      const type = form.dataset.action;
      const m = member(d.memberId);
      if (type === "disbursement") {
        if (!m.eligible) throw Error(t("notEligible"));
        if (amountPaisa(d.amount) > cashBalance())
          throw Error(t("insufficient"));
        if (
          !confirm(
            state.lang === "bn"
              ? `${m.name} কে ${money(amountPaisa(d.amount))} সুদমুক্ত ঋণ বিতরণ করবেন?`
              : `Disburse an interest-free loan of ${money(amountPaisa(d.amount))} to ${m.name}?`,
          )
        ) {
          form.dataset.busy = "";
          return;
        }
        const loan = {
          id: uid("LN"),
          memberId: m.id,
          original: amountPaisa(d.amount),
          repaid: 0,
          remaining: amountPaisa(d.amount),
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
          amount: amountPaisa(d.amount),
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
  document.querySelector("#dialog-kicker").textContent =
    t("receiptTitle").toUpperCase();
  document.querySelector("#dialog-title").textContent = t("receiptTitle");
  document.querySelector("#dialog-body").innerHTML =
    `<article class="receipt"><div class="receipt-brand"><div><h3>${esc(state.data.settings.society || t("namePlaceholder"))}</h3><small>${esc([state.data.settings.address, state.data.settings.phone].filter(Boolean).join(" · ") || t("contactPlaceholder"))}</small></div><strong>${esc(x.receipt)}</strong></div><div class="receipt-amount"><small>${typeLabel(x.type)}</small><strong>${money(x.amount)}</strong><small>BDT · ${dateFmt(x.date)}</small></div><div class="receipt-details"><div><span>${t("transactionId")}</span><strong>${esc(x.id)}</strong></div><div><span>${t("member")}</span><strong>${esc(m?.name || "")}</strong></div><div><span>${t("account")}</span><strong>${esc(m?.account || "")}</strong></div><div><span>${t("dateTime")}</span><strong>${new Intl.DateTimeFormat(state.lang === "bn" ? "bn-BD" : "en-BD", { dateStyle: "medium", timeStyle: "short" }).format(new Date(x.createdAt))}</strong></div>${x.previousBalance !== null ? `<div><span>${t("previousBalance")}</span><strong>${money(x.previousBalance)}</strong></div><div><span>${t("newBalance")}</span><strong>${money(x.newBalance)}</strong></div>` : ""}<div><span>${t("notes")}</span><strong>${esc(x.notes || "—")}</strong></div><div><span>${t("authorized")}</span><strong>${esc(state.data.settings.authorized || "—")}</strong></div></div><div class="notice warning">${state.lang === "bn" ? "স্থানীয় রসিদ · এই ব্রাউজারের রেকর্ড অনুযায়ী" : "Local receipt · based on this browser's records"}<br>${esc(x.verificationId)}</div></article><div class="form-actions receipt-actions"><button class="btn" id="receipt-verify">${t("verify")}</button><button class="btn" id="receipt-close">${t("cancel")}</button><button class="btn btn-primary" id="receipt-print">${t("print")}</button></div>`;
  openOverlay();
  document.querySelector("#receipt-close").onclick = closeDialog;
  document.querySelector("#receipt-print").onclick = () => window.print();
  document.querySelector("#receipt-verify").onclick = () => {
    closeDialog();
    state.page = "verification";
    render();
    verifyLocal(x.receipt);
  };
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
        m.eligible = !m.eligible;
        addActivity(
          `${m.name} · ${t(m.eligible ? "eligible" : "notEligible")}`,
        );
        save();
        render();
      }),
  );
  document.querySelectorAll("[data-active]").forEach(
    (b) =>
      (b.onclick = () => {
        const m = member(b.dataset.active);
        m.active = !m.active;
        addActivity(`${m.name} · ${t(m.active ? "active" : "inactive")}`);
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
  if (sf)
    sf.onsubmit = (e) => {
      e.preventDefault();
      state.data.settings = {
        ...state.data.settings,
        ...Object.fromEntries(new FormData(sf)),
      };
      save();
      toast(t("saved"));
    };
  const reset = document.querySelector("#reset-data");
  if (reset)
    reset.onclick = () => {
      if (confirm(t("resetConfirm"))) {
        state.data = seed();
        save();
        render();
        toast(t("saved"));
      }
    };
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
      (x.amount / 100).toFixed(2),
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
{
  const h = location.hash.slice(1);
  if (pageKeys.includes(h)) state.page = h;
}
render();
