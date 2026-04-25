let cart = [];
let total = 0;

// STORE DETAILS
const store = {
    name: "Hammad Sports & Stationery",
    phone: "918491981927",
    upi: "JKBMERC00473028@jkb",
    address: "Near Fire Station, Trehgam, Kupwara, Jammu & Kashmir, India - 193224"
};

// ADD TO CART
function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCart();
}

// UPDATE CART
function updateCart() {
    let html = "";

    cart.forEach(item => {
        html += `<p>• ${item.name} - ₹${item.price}</p>`;
    });

    document.getElementById("cartItems").innerHTML = html;
    document.getElementById("total").innerText = total;
}

// GENERATE ORDER ID
function generateOrderId() {
    return "ORD-" + Math.floor(Math.random() * 1000000);
}

// WHATSAPP ORDER
function placeOrder() {
    let name = document.getElementById("name").value;
    let address = document.getElementById("address").value;

    if (!name || !address) {
        alert("Please fill name and address");
        return;
    }

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    let orderId = generateOrderId();

    let message = `🛒 *New Order*\n\n`;
    message += `📦 Order ID: ${orderId}\n`;
    message += `👤 Name: ${name}\n`;
    message += `📍 Address: ${address}\n\n`;

    message += `🛍️ Items:\n`;
    cart.forEach(item => {
        message += `- ${item.name} (₹${item.price})\n`;
    });

    message += `\n💰 Total: ₹${total}\n\n`;
    message += `📍 Store Address:\n${store.address}\n`;
    message += `📞 Contact: ${store.phone}`;

    let encoded = encodeURIComponent(message);

    window.open(`https://wa.me/${store.phone}?text=${encoded}`, "_blank");
}

// PAYMENT (UPI)
function payNow() {
    if (total === 0) {
        alert("Cart is empty!");
        return;
    }

    let orderId = generateOrderId();

    let link = `upi://pay?pa=${store.upi}&pn=${store.name}&am=${total}&cu=INR&tn=Order-${orderId}`;

    window.open(link, "_blank");
}

// PAYMENT INFO
function showPaymentInfo() {
    alert(
        "Payment Methods:\n\n" +
        "• UPI (PhonePe / GPay / Paytm)\n" +
        "• Amount auto-filled\n\n" +
        "After payment, send screenshot on WhatsApp."
    );
}

// CLEAR CART
function clearCart() {
    cart = [];
    total = 0;
    updateCart();
}

// TRACK ORDER
function trackOrder() {
    let id = prompt("Enter your Order ID:");

    if (!id) return;

    alert(
        "Tracking ID: " + id + "\n\n" +
        "Status: Processing 🚚\n\n" +
        "For details contact WhatsApp."
    );
}

// 🔥 PRO INVOICE SYSTEM
function generateInvoice() {

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    let name = document.getElementById("name").value || "Customer";
    let address = document.getElementById("address").value || "Not provided";

    let invoiceNo = "INV-" + Math.floor(Math.random() * 1000000);
    let date = new Date().toLocaleString();

    let itemsHTML = "";
    cart.forEach(item => {
        itemsHTML += `
      <tr>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
      </tr>
    `;
    });

    let win = window.open("", "Invoice");

    win.document.write(`
    <html>
    <head>
      <title>Invoice</title>
      <style>
        body { font-family: Arial; padding: 20px; background: #f4f4f4; }
        .box { background: #fff; padding: 20px; border-radius: 10px; }
        h1 { text-align: center; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        table, th, td { border: 1px solid #ddd; }
        th { background: #007bff; color: white; }
        th, td { padding: 10px; text-align: center; }
        .total { font-weight: bold; background: #f1f1f1; }
        button { margin-top: 20px; padding: 10px; background: green; color: white; border: none; }
      </style>
    </head>

    <body>
      <div class="box">

        <h1>${store.name}</h1>

        <p><b>Invoice:</b> ${invoiceNo}</p>
        <p><b>Date:</b> ${date}</p>
        <p><b>Name:</b> ${name}</p>
        <p><b>Address:</b> ${address}</p>

        <table>
          <tr>
            <th>Product</th>
            <th>Price</th>
          </tr>

          ${itemsHTML}

          <tr class="total">
            <td>Total</td>
            <td>₹${total}</td>
          </tr>
        </table>

        <p>${store.address}</p>
        <p>📞 ${store.phone}</p>

        <button onclick="window.print()">Print / Save PDF</button>

      </div>
    </body>
    </html>
  `);

    win.document.close();
} function placeOrder() {

    let name = document.getElementById("name").value;
    let address = document.getElementById("address").value;

    if (!name || !address || cart.length === 0) {
        alert("Fill all details");
        return;
    }

    let orderId = "ORD-" + Math.floor(Math.random() * 1000000);

    db.collection("orders").doc(orderId).set({
        name: name,
        address: address,
        items: cart,
        total: total,
        status: "Pending",
        time: new Date().toLocaleString()
    });

    alert("Order Placed! Your ID: " + orderId);

} function trackOrder() {

    let id = prompt("Enter your Order ID:");

    if (!id) return;

    db.collection("orders").doc(id).get()
        .then(doc => {

            if (doc.exists) {
                let data = doc.data();

                alert(
                    "Order ID: " + id +
                    "\nStatus: " + data.status +
                    "\nTotal: ₹" + data.total +
                    "\nTime: " + data.time
                );
            } else {
                alert("Order not found!");
            }

        });
} db.collection("orders").add({
    name: name,
    address: address,
    items: cart,
    total: total,
    status: "Pending",
    time: new Date().toLocaleString()
});