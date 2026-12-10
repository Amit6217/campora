const assert = require("assert");
const http = require("http");
const path = require("path");

const backendRoot = path.resolve(__dirname, "..");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const express = require("express");

async function runSmokeTests() {
  let mockBotServer;
  let apiServer;

  try {
    mockBotServer = http.createServer((req, res) => {
      if (req.method === "POST" && req.url === "/query") {
        let body = "";
        req.on("data", (c) => (body += c));
        req.on("end", () => {
          const parsed = JSON.parse(body || "{}");
          if (!parsed.question) {
            res.writeHead(400, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ error: "No question provided" }));
          }
          res.writeHead(200, { "Content-Type": "application/json" });
          return res.end(JSON.stringify({ answer: `Echoed: ${parsed.question}` }));
        });
        return;
      }
      res.writeHead(404);
      res.end();
    });

    await new Promise((resolve) => mockBotServer.listen(0, "127.0.0.1", resolve));
    const botPort = mockBotServer.address().port;

    process.env.NODE_ENV = "development";
    process.env.PORT = "0";
    process.env.JWT_SECRET = "ci_test_jwt_secret";
    process.env.CHAT_BOT = `http://127.0.0.1:${botPort}/query`;
    process.env.CORS_ORIGIN = "http://localhost:3000";
    process.env.MONGO_URI = "mongodb://127.0.0.1:27017/campora_ci";
    process.env.ADMIN_EMAIL = "admin@mnit.ac.in";
    process.env.SHOP_OWNER_WHATSAPP = "9876543210";

    const users = {
      user1: {
        _id: "user1",
        email: "student@mnit.ac.in",
        name: "Student One",
        department: "CSE",
        year: 2024,
        role: "user",
        isVerified: true,
        authenticate: async (pw) => ({ user: pw === "secret123" ? users.user1 : false }),
      },
      user2: { _id: "user2", email: "other@mnit.ac.in", name: "Student Two", role: "user", isVerified: true },
      admin1: { _id: "admin1", email: "admin@mnit.ac.in", name: "Admin User", role: "admin", isVerified: true },
      shop1: { _id: "shop1", email: "shop@mnit.ac.in", name: "Shop Owner", role: "shopowner", isVerified: true },
    };

    const resellDoc = {
      _id: "resell1",
      name: "Calc",
      owner: "user1",
      isActive: true,
      save: async function () {
        return this;
      },
    };
    const shopProd = { _id: "sp1", name: "Notebook", price: 40, isActive: true };
    const mockOrders = [
      { _id: "ord1", customerName: "Student One", hostel: "H1", room: "101", totalAmount: 60, status: "pending" },
    ];

    mongoose.connect = async () => Promise.resolve();

    require.cache[path.join(backendRoot, "models/User.js")] = {
      exports: {
        findOne: async (q) => Object.values(users).find((u) => u.email === q.email) || null,
        findById: async (id) => users[id] || null,
        find: () => ({ select: async () => Object.values(users) }),
        findByIdAndUpdate: async (id, upd) => (users[id] ? { ...users[id], ...upd } : null),
        findByIdAndDelete: async (id) => users[id] || null,
      },
    };
    require.cache[path.join(backendRoot, "models/Product.js")] = {
      exports: {
        find: () => ({ sort: async () => [{ _id: "op1", name: "Hoodie", isActive: true, images: ["x"] }] }),
        findById: async () => null,
      },
    };
    require.cache[path.join(backendRoot, "models/BookRentalProduct.js")] = {
      exports: { find: () => ({ populate: async () => [] }), findById: async () => null },
    };
    require.cache[path.join(backendRoot, "models/ResellProduct.js")] = {
      exports: {
        find: () => ({ populate: async () => [resellDoc] }),
        findById: async (id) => (id === "resell1" ? resellDoc : null),
      },
    };
    require.cache[path.join(backendRoot, "models/ShopProduct.js")] = {
      exports: {
        find: () => ({ sort: async () => [shopProd] }),
        findById: async (id) => (id === "sp1" ? shopProd : null),
      },
    };
    require.cache[path.join(backendRoot, "models/Order.js")] = {
      exports: {
        create: async (doc) => ({ _id: "newOrder1", ...doc }),
        find: () => ({ populate: () => ({ sort: async () => mockOrders }) }),
        findByIdAndUpdate: async (id, upd) => (id === "ord1" ? { ...mockOrders[0], ...upd } : null),
      },
    };
    require.cache[path.join(backendRoot, "models/Freelancer.js")] = {
      exports: { find: async () => [] },
    };

    const origListen = express.application.listen;
    express.application.listen = function (port, cb) {
      apiServer = http.createServer(this);
      return apiServer.listen(0, "127.0.0.1", cb);
    };
    require(path.join(backendRoot, "app.js"));
    express.application.listen = origListen;

    await new Promise((resolve) => {
      if (apiServer && apiServer.listening) return resolve();
      const iv = setInterval(() => {
        if (apiServer && apiServer.listening) {
          clearInterval(iv);
          resolve();
        }
      }, 20);
    });

    const baseUrl = `http://127.0.0.1:${apiServer.address().port}`;
    async function req(method, urlPath, { body, cookie, origin } = {}) {
      const headers = {};
      if (body !== undefined) headers["Content-Type"] = "application/json";
      if (cookie) headers["Cookie"] = cookie;
      if (origin) headers["Origin"] = origin;
      const res = await fetch(`${baseUrl}${urlPath}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
      const text = await res.text();
      let json = null;
      try {
        json = JSON.parse(text);
      } catch {}
      return { status: res.status, headers: res.headers, json, text };
    }
    const tokenFor = (id) => `token=${jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" })}`;

    // Health, Helmet & CORS
    const ping = await req("GET", "/ping", { origin: "http://localhost:3000" });
    assert.strictEqual(ping.status, 200);
    assert.strictEqual(ping.json.message, "pong");
    assert.strictEqual(ping.headers.get("x-content-type-options"), "nosniff");
    assert.strictEqual(ping.headers.get("access-control-allow-origin"), "http://localhost:3000");

    // Chatbot proxy
    const botOk = await req("POST", "/bot/chatbot", { body: { message: "Tell me about MNIT" } });
    assert.strictEqual(botOk.status, 200);
    assert.strictEqual(botOk.json.reply, "Echoed: Tell me about MNIT");
    assert.strictEqual((await req("POST", "/bot/chatbot", { body: { message: "" } })).status, 400);

    // Auth cookie flow
    const loginRes = await req("POST", "/login", { body: { email: "student@mnit.ac.in", password: "secret123" } });
    assert.strictEqual(loginRes.status, 200);
    const userCookie = loginRes.headers.get("set-cookie").split(";")[0];
    assert.strictEqual((await req("GET", "/me", { cookie: userCookie })).status, 200);
    assert.ok((await req("POST", "/logout", { cookie: userCookie })).headers.get("set-cookie").includes("SameSite=Lax"));

    // Validation & Role Gating
    assert.strictEqual(
      (await req("POST", "/reset-password", { body: { email: "student@mnit.ac.in", otp: "123456", newPassword: "123" } })).status,
      400
    );
    assert.strictEqual((await req("GET", "/admin/marketplace/our-products")).status, 401);
    assert.strictEqual((await req("GET", "/admin/marketplace/our-products", { cookie: tokenFor("user1") })).status, 403);
    assert.strictEqual((await req("GET", "/admin/marketplace/our-products", { cookie: tokenFor("admin1") })).status, 200);
    assert.strictEqual((await req("PUT", "/admin/user/user1", { cookie: tokenFor("admin1"), body: { role: "invalid" } })).status, 400);

    // Marketplace access & ownership
    assert.strictEqual((await req("GET", "/marketplace/our-products", { cookie: tokenFor("user1") })).status, 200);
    assert.strictEqual((await req("PATCH", "/marketplace/resell/resell1/toggle-active", { cookie: tokenFor("user2") })).status, 403);
    assert.strictEqual((await req("PATCH", "/marketplace/resell/resell1/toggle-active", { cookie: tokenFor("user1") })).status, 200);

    // Shop admin & order validation
    assert.strictEqual((await req("GET", "/shop/admin/orders", { cookie: tokenFor("user1") })).status, 403);
    assert.strictEqual((await req("GET", "/shop/admin/orders", { cookie: tokenFor("admin1") })).status, 200);
    assert.strictEqual((await req("GET", "/shop/admin/products", { cookie: tokenFor("shop1") })).status, 200);
    assert.strictEqual(
      (await req("POST", "/shop/orders", { cookie: tokenFor("user1"), body: { items: [{ productId: "sp1", quantity: "abc" }], customerName: "A", hostel: "H1", room: "1" } })).status,
      400
    );

    const okOrder = await req("POST", "/shop/orders", {
      cookie: tokenFor("user1"),
      body: { items: [{ productId: "sp1", quantity: 1 }], customerName: "A", hostel: "H1", room: "1" },
    });
    assert.strictEqual(okOrder.status, 201);
    assert.strictEqual(okOrder.json.order.totalAmount, 60);
    assert.ok(okOrder.json.whatsappLink.startsWith("https://wa.me/919876543210"));

    // Verify missing SHOP_OWNER_WHATSAPP fails cleanly
    delete process.env.SHOP_OWNER_WHATSAPP;
    const missingWa = await req("POST", "/shop/orders", {
      cookie: tokenFor("user1"),
      body: { items: [{ productId: "sp1", quantity: 1 }], customerName: "A", hostel: "H1", room: "1" },
    });
    assert.strictEqual(missingWa.status, 500);

    console.log("ALL BACKEND SMOKE TESTS PASSED!");
  } finally {
    if (apiServer) apiServer.close();
    if (mockBotServer) mockBotServer.close();
  }
}

runSmokeTests().catch((err) => {
  console.error("SMOKE TEST FAILED:", err);
  process.exit(1);
});
