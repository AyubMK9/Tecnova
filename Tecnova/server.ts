import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs/promises";
import path from "path";

const PRODUCTS_FILE = path.join(process.cwd(), "products.json");
const ORDERS_FILE = path.join(process.cwd(), "orders.json");

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ limit: "10mb", extended: true }));

  // Ensure files exist
  try {
    await fs.access(PRODUCTS_FILE);
  } catch {
    await fs.writeFile(PRODUCTS_FILE, "[]");
  }
  try {
    await fs.access(ORDERS_FILE);
  } catch {
    await fs.writeFile(ORDERS_FILE, "[]");
  }

  // API Routes
  app.get("/api/products", async (req, res) => {
    try {
      const data = await fs.readFile(PRODUCTS_FILE, "utf-8");
      res.json(JSON.parse(data));
    } catch (error) {
      res.status(500).json({ error: "Error reading products" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const data = await fs.readFile(PRODUCTS_FILE, "utf-8");
      const products = JSON.parse(data);
      const newProduct = { ...req.body, id: Date.now().toString() };
      products.push(newProduct);
      await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2));
      res.status(201).json(newProduct);
    } catch (error) {
      res.status(500).json({ error: "Error saving product" });
    }
  });

  app.put("/api/products/:id", async (req, res) => {
    try {
      const data = await fs.readFile(PRODUCTS_FILE, "utf-8");
      let products = JSON.parse(data);
      const index = products.findIndex((p: any) => p.id === req.params.id);
      if (index !== -1) {
        products[index] = { ...products[index], ...req.body };
        await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2));
        res.json(products[index]);
      } else {
        res.status(404).json({ error: "Product not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating product" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      const data = await fs.readFile(PRODUCTS_FILE, "utf-8");
      let products = JSON.parse(data);
      products = products.filter((p: any) => p.id !== req.params.id);
      await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2));
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Error deleting product" });
    }
  });

  // Orders API
  app.get("/api/orders", async (req, res) => {
    try {
      const data = await fs.readFile(ORDERS_FILE, "utf-8");
      res.json(JSON.parse(data));
    } catch (error) {
      res.status(500).json({ error: "Error reading orders" });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const data = await fs.readFile(ORDERS_FILE, "utf-8");
      const orders = JSON.parse(data);
      const newOrder = { 
        ...req.body, 
        id: Date.now().toString(),
        date: new Date().toISOString(),
        status: "Pendiente"
      };
      orders.push(newOrder);
      await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2));
      res.status(201).json(newOrder);
    } catch (error) {
      res.status(500).json({ error: "Error saving order" });
    }
  });

  app.put("/api/orders/:id", async (req, res) => {
    try {
      const data = await fs.readFile(ORDERS_FILE, "utf-8");
      let orders = JSON.parse(data);
      const index = orders.findIndex((o: any) => o.id === req.params.id);
      if (index !== -1) {
        orders[index] = { ...orders[index], ...req.body };
        await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2));
        res.json(orders[index]);
      } else {
        res.status(404).json({ error: "Order not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating order" });
    }
  });

  app.delete("/api/orders/:id", async (req, res) => {
    try {
      const data = await fs.readFile(ORDERS_FILE, "utf-8");
      let orders = JSON.parse(data);
      orders = orders.filter((o: any) => o.id !== req.params.id);
      await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2));
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Error deleting order" });
    }
  });

  // Simple Admin Login
  app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    if (username === "Tecnova" && password === "Admin_Tecnova") {
      res.json({ success: true, token: "fake-jwt-token" });
    } else {
      res.status(401).json({ success: false, error: "Credenciales inválidas" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
