/* BunaBox Coffee Shop Order Tracker – BeXpert Week One Project */

// --- A. Shop Information ---
const shop = {
  name: "BunaBox",
  location: "Addis Ababa",
  owner: {
    name: "Hana",
    role: "Owner & Barista",
  },
  contact: {
    phone: "+251-911-000000",
    email: "hello@bunabox.et",
  },
};

const CURRENCY = "ETB";
const LINE = "--------------------------------------------";
const DOUBLE_LINE = "============================================";

// --- Helpers: functions (declaration, expression, arrow, callback) ---

function formatMoney(amount) {
  return `${amount.toFixed(2)} ${CURRENCY}`;
}

const calculateOrderTotal = function (quantity, pricePerItem) {
  return quantity * pricePerItem;
};

const isPaid = (status) => status.toLowerCase() === "paid";

const withOrderTotals = (orders, getTotal) => {
  return orders.map((order) => ({
    ...order,
    total: getTotal(order.quantity, order.pricePerItem),
  }));
};

function applyDiscount(price, discountPercent = 10) {
  const rate = Number(discountPercent);
  return price - price * (rate / 100);
}

function printSection(title) {
  console.log(title);
  console.log(LINE);
}

function padCell(value, width) {
  const text = String(value);
  return text.length >= width ? text.slice(0, width) : text.padEnd(width, " ");
}

// --- B. Customer Orders (9 orders – includes optional notes) ---
const rawOrders = [
  {
    orderId: "001",
    customerName: "Abel",
    itemName: "Coffee",
    quantity: 2,
    pricePerItem: 80,
    paymentStatus: "Paid",
  },
  {
    orderId: "002",
    customerName: "Sara",
    itemName: "Tea",
    quantity: 1,
    pricePerItem: 40,
    paymentStatus: "Paid",
  },
  {
    orderId: "003",
    customerName: "Dawit",
    itemName: "Sandwich",
    quantity: 2,
    pricePerItem: 120,
    paymentStatus: "Pending",
    note: "Extra cheese",
  },
  {
    orderId: "004",
    customerName: "Liya",
    itemName: "Macchiato",
    quantity: 1,
    pricePerItem: 100,
    paymentStatus: "Paid",
  },
  {
    orderId: "005",
    customerName: "Mahi",
    itemName: "Juice",
    quantity: 1,
    pricePerItem: 90,
    paymentStatus: "Paid",
  },
  {
    orderId: "006",
    customerName: "Nahom",
    itemName: "Cake",
    quantity: 2,
    pricePerItem: 70,
    paymentStatus: "Pending",
  },
  {
    orderId: "007",
    customerName: "Helen",
    itemName: "Coffee",
    quantity: 3,
    pricePerItem: 80,
    paymentStatus: "Paid",
    note: "To go",
  },
  {
    orderId: "008",
    customerName: "Yonas",
    itemName: "Tea",
    quantity: 1,
    pricePerItem: 40,
    paymentStatus: "Pending",
  },
  {
    orderId: "009",
    customerName: "Marta",
    itemName: "Sandwich",
    quantity: 1,
    pricePerItem: 120,
    paymentStatus: "Paid",
  },
];

const orders = withOrderTotals(rawOrders, calculateOrderTotal);

// Discount demo on one item (spread – original unchanged)
const discountedCoffeePrice = applyDiscount(80, 15);
const updatedSampleOrder = {
  ...orders[0],
  pricePerItem: discountedCoffeePrice,
  total: calculateOrderTotal(orders[0].quantity, discountedCoffeePrice),
  note: "Loyalty discount applied",
};

// --- C. Order Analysis ---
const totalOrders = orders.length;

const paidOrders = orders.filter((o) => isPaid(o.paymentStatus));
const pendingOrders = orders.filter((o) => !isPaid(o.paymentStatus));

const paidCount = paidOrders.length;
const pendingCount = pendingOrders.length;

const revenueCollected = paidOrders.reduce((sum, order) => sum + order.total, 0);
const outstandingAmount = pendingOrders.reduce((sum, order) => sum + order.total, 0);
const totalOrderValue = orders.reduce((sum, order) => sum + order.total, 0);

const averageOrderValue = totalOrderValue / totalOrders;

let mostExpensiveOrder = orders[0];
for (let i = 1; i < orders.length; i++) {
  if (orders[i].total > mostExpensiveOrder.total) {
    mostExpensiveOrder = orders[i];
  }
}

let cheapestOrder = orders[0];
orders.forEach((order) => {
  if (order.total < cheapestOrder.total) {
    cheapestOrder = order;
  }
});

const uniqueItems = [...new Set(orders.map((o) => o.itemName))];

const searchCustomerName = "Liya";
const customerOrder = orders.find(
  (o) => o.customerName.toLowerCase() === searchCustomerName.toLowerCase()
);

const ordersWithMoreThanTwoItems = orders.filter((o) => o.quantity > 2);
const potentialRevenueIfAllPaid = revenueCollected + outstandingAmount;

function groupOrdersByPaymentStatus(orderList) {
  return orderList.reduce((groups, order) => {
    const key = order.paymentStatus;
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(order);
    return groups;
  }, {});
}

const groupedByStatus = groupOrdersByPaymentStatus(orders);

function getStatusBadge(status) {
  switch (status) {
    case "Paid":
      return "Paid";
    case "Pending":
      return "Pending";
    default:
      return "Unknown";
  }
}

// --- JSON report ---
const jsonReport = {
  shop: {
    name: shop.name,
    location: shop.location,
    owner: shop.owner.name,
  },
  statistics: {
    totalOrders,
    paidOrders: paidCount,
    pendingOrders: pendingCount,
    uniqueItemCount: uniqueItems.length,
    ordersWithQuantityOverTwo: ordersWithMoreThanTwoItems.length,
  },
  financials: {
    revenueCollected,
    outstandingAmount,
    totalOrderValue,
    averageOrderValue: Number(averageOrderValue.toFixed(2)),
    potentialIfAllPendingPaid: potentialRevenueIfAllPaid,
  },
};

const jsonString = JSON.stringify(jsonReport, null, 2);
const parsedReport = JSON.parse(jsonString);

// --- D. Final Shop Report ---
console.log(DOUBLE_LINE);
console.log("          BUNABOX COFFEE SHOP");
console.log("              DAILY REPORT");
console.log(DOUBLE_LINE);
console.log();
console.log(`Shop: ${shop.name}`);
console.log(`Location: ${shop.location}`);
console.log(`Owner: ${shop.owner.name}`);
console.log();

printSection("CUSTOMER ORDERS");
console.log(
  `${padCell("Order", 7)}${padCell("Customer", 10)}${padCell("Item", 12)}${padCell("Qty", 5)}${padCell("Total", 8)}${padCell("Status", 8)}`
);
console.log(LINE);

orders.forEach((order) => {
  const { orderId, customerName, itemName, quantity, total, paymentStatus } = order;
  const notePreview = order.note?.length ? ` (${order.note})` : "";
  const statusLabel = getStatusBadge(paymentStatus);
  const row =
    `${padCell("#" + orderId, 7)}` +
    `${padCell(customerName, 10)}` +
    `${padCell(itemName, 12)}` +
    `${padCell(quantity, 5)}` +
    `${padCell(total, 8)}` +
    `${padCell(statusLabel, 8)}`;
  console.log(row + (notePreview ? notePreview : ""));
});

console.log(LINE);
console.log();

printSection("ORDER SUMMARY");
console.log(`Total Orders:          ${totalOrders}`);
console.log(`Paid Orders:           ${paidCount}`);
console.log(`Pending Orders:        ${pendingCount}`);
console.log();

printSection("FINANCIAL SUMMARY");
console.log(`Revenue Collected:   ${formatMoney(revenueCollected)}`);
console.log(`Outstanding Amount:  ${formatMoney(outstandingAmount)}`);
console.log(`Total Order Value:   ${formatMoney(totalOrderValue)}`);
console.log(`Average Order Value: ${formatMoney(averageOrderValue)}`);
console.log(
  `If Pending Paid:     ${formatMoney(potentialRevenueIfAllPaid)} (type: ${typeof parsedReport.financials.revenueCollected})`
);
console.log();

printSection("MOST EXPENSIVE ORDER");
const {
  customerName: topCustomer,
  itemName: topItem,
  total: topTotal,
  paymentStatus: topStatus,
} = mostExpensiveOrder;
console.log(`Customer: ${topCustomer}`);
console.log(`Item: ${topItem}`);
console.log(`Order Total: ${formatMoney(topTotal)}`);
console.log(`Payment Status: ${topStatus}`);
console.log();

printSection("CHEAPEST ORDER");
console.log(`Customer: ${cheapestOrder.customerName}`);
console.log(`Item: ${cheapestOrder.itemName}`);
console.log(`Order Total: ${formatMoney(cheapestOrder.total)}`);
console.log();

printSection("UNIQUE ITEMS ORDERED");
uniqueItems.forEach((item) => console.log(item));
console.log();

printSection("CUSTOMER SEARCH");
console.log(`Searching for: ${searchCustomerName}`);
if (customerOrder) {
  console.log(`Customer: ${customerOrder.customerName}`);
  console.log(`Item: ${customerOrder.itemName}`);
  console.log(`Quantity: ${customerOrder.quantity}`);
  console.log(
    `Payment Status: ${customerOrder.paymentStatus}${customerOrder.note ? ` — Note: ${customerOrder.note}` : ""}`
  );
} else {
  console.log("No matching order found.");
}
console.log();

printSection("FILTER: PAID ORDERS");
paidOrders.forEach((o) => {
  console.log(`#${o.orderId} ${o.customerName} – ${o.itemName} (${formatMoney(o.total)})`);
});
console.log();

printSection("FILTER: PENDING SANDWICH ORDERS");
const pendingSandwiches = pendingOrders.filter((o) => o.itemName === "Sandwich");
pendingSandwiches.forEach((o) => {
  console.log(`#${o.orderId} ${o.customerName} – qty ${o.quantity}`);
});
console.log();

printSection("ORDERS GROUPED BY PAYMENT STATUS");
Object.entries(groupedByStatus).forEach(([status, list]) => {
  const ids = list.map((o) => o.orderId).join(", ");
  console.log(`${status}: ${list.length} order(s) [${ids}]`);
});
console.log();

printSection("DISCOUNTED ORDER (SPREAD COPY)");
console.log(
  `Original #${orders[0].orderId} total: ${formatMoney(orders[0].total)} | Updated copy total: ${formatMoney(updatedSampleOrder.total)}`
);
console.log(`Updated note: ${updatedSampleOrder.note ?? "N/A"}`);
console.log();

printSection("JSON REPORT SNAPSHOT");
console.log(JSON.stringify(parsedReport.shop, null, 2));
console.log();

console.log(DOUBLE_LINE);
console.log("             END OF REPORT");
console.log(DOUBLE_LINE);