import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { hash, compare } from "bcrypt";
import { insertUserSchema, insertProductSchema, insertOrderSchema } from "@shared/schema";

// Helper to calculate referral commission tier
function calculateCommissionTier(totalReferrals: number): { tier: string; commission: number } {
  if (totalReferrals <= 20) {
    return { tier: "Starter", commission: 2000 };
  } else if (totalReferrals <= 100) {
    return { tier: "Growth", commission: 3000 };
  } else {
    return { tier: "Elite", commission: 5000 };
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const body = insertUserSchema.extend({
        referralCode: z.string().optional(),
      }).parse(req.body);

      // Check if user exists
      const existingUser = await storage.getUserByEmail(body.email);
      if (existingUser) {
        return res.status(400).json({ error: "User already exists" });
      }

      // Hash password
      const hashedPassword = await hash(body.password, 10);

      // Handle referral
      let referredBy: string | undefined;
      if (body.referralCode) {
        const referrer = await storage.getUserByReferralCode(body.referralCode);
        if (referrer) {
          referredBy = referrer.id;
        }
      }

      // Create user
      const user = await storage.createUser({
        username: body.username,
        email: body.email,
        password: hashedPassword,
        referredBy,
      });

      // If user was referred, create referral record
      if (referredBy) {
        const referrer = await storage.getUser(referredBy);
        if (referrer) {
          const currentReferrals = referrer.totalReferrals + 1;
          const { tier, commission } = calculateCommissionTier(currentReferrals);

          // Create referral record
          await storage.createReferral({
            referrerId: referredBy,
            referredUserId: user.id,
            commission: commission.toString(),
            tier,
            status: "completed",
          });

          // Create earning record
          await storage.createEarning({
            userId: referredBy,
            amount: commission.toString(),
            source: "referral",
            description: `Referral commission for ${user.username}`,
          });

          // Update referrer stats
          const newTotalEarnings = (parseFloat(referrer.totalEarnings) + commission).toString();
          await storage.updateUserStats(referredBy, currentReferrals, newTotalEarnings, tier);
        }
      }

      res.json({ 
        user: { 
          id: user.id, 
          username: user.username, 
          email: user.email,
          referralCode: user.referralCode 
        } 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Registration error:", error);
      res.status(500).json({ error: "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = z.object({
        email: z.string().email(),
        password: z.string(),
      }).parse(req.body);

      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const validPassword = await compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      res.json({ 
        user: { 
          id: user.id, 
          username: user.username, 
          email: user.email,
          referralCode: user.referralCode,
          totalReferrals: user.totalReferrals,
          totalEarnings: user.totalEarnings,
          currentTier: user.currentTier,
        } 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  // User routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json({ 
        id: user.id, 
        username: user.username, 
        email: user.email,
        referralCode: user.referralCode,
        totalReferrals: user.totalReferrals,
        totalEarnings: user.totalEarnings,
        currentTier: user.currentTier,
      });
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  app.get("/api/users/:id/stats", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const referrals = await storage.getUserReferrals(req.params.id);
      const earnings = await storage.getUserEarnings(req.params.id);
      const orders = await storage.getUserOrders(req.params.id);

      // Calculate tier info
      const currentReferrals = user.totalReferrals;
      const { tier: currentTier, commission: currentCommission } = calculateCommissionTier(currentReferrals);
      
      let nextTier = "Elite";
      let nextTierThreshold = 100;
      let nextCommission = 5000;
      
      if (currentReferrals <= 20) {
        nextTier = "Growth";
        nextTierThreshold = 21;
        nextCommission = 3000;
      } else if (currentReferrals <= 100) {
        nextTier = "Elite";
        nextTierThreshold = 101;
        nextCommission = 5000;
      }

      res.json({
        totalEarnings: user.totalEarnings,
        totalReferrals: currentReferrals,
        currentTier,
        currentCommission,
        nextTier,
        nextTierThreshold,
        nextCommission,
        recentReferrals: referrals.slice(0, 5),
        recentEarnings: earnings.slice(0, 10),
        totalOrders: orders.length,
      });
    } catch (error) {
      console.error("Get stats error:", error);
      res.status(500).json({ error: "Failed to get stats" });
    }
  });

  // Product routes
  app.get("/api/products", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      const products = await storage.getAllProducts(category);
      res.json(products);
    } catch (error) {
      console.error("Get products error:", error);
      res.status(500).json({ error: "Failed to get products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Get product error:", error);
      res.status(500).json({ error: "Failed to get product" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const product = insertProductSchema.parse(req.body);
      const newProduct = await storage.createProduct(product);
      res.json(newProduct);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Create product error:", error);
      res.status(500).json({ error: "Failed to create product" });
    }
  });

  // Order routes
  app.post("/api/orders", async (req, res) => {
    try {
      const order = insertOrderSchema.parse(req.body);
      const newOrder = await storage.createOrder(order);
      res.json(newOrder);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Create order error:", error);
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  app.get("/api/users/:id/orders", async (req, res) => {
    try {
      const orders = await storage.getUserOrders(req.params.id);
      res.json(orders);
    } catch (error) {
      console.error("Get orders error:", error);
      res.status(500).json({ error: "Failed to get orders" });
    }
  });

  // Referral routes
  app.get("/api/users/:id/referrals", async (req, res) => {
    try {
      const referrals = await storage.getUserReferrals(req.params.id);
      res.json(referrals);
    } catch (error) {
      console.error("Get referrals error:", error);
      res.status(500).json({ error: "Failed to get referrals" });
    }
  });

  // Earnings routes
  app.get("/api/users/:id/earnings", async (req, res) => {
    try {
      const earnings = await storage.getUserEarnings(req.params.id);
      res.json(earnings);
    } catch (error) {
      console.error("Get earnings error:", error);
      res.status(500).json({ error: "Failed to get earnings" });
    }
  });

  // Seed initial products
  app.post("/api/seed-products", async (req, res) => {
    try {
      const sampleProducts = [
        {
          title: "AI Writing Assistant Pro",
          description: "Advanced AI-powered content generation tool with GPT-4 integration. Perfect for blogs, marketing copy, and creative writing.",
          category: "AI Tools" as const,
          originalPrice: "12000",
          discountedPrice: "250",
          resaleMin: "500",
          resaleMax: "900",
          imageUrl: null,
          isActive: true,
        },
        {
          title: "SEO Optimization Suite",
          description: "Complete SEO toolkit with keyword research, competitor analysis, and rank tracking capabilities.",
          category: "AI Tools" as const,
          originalPrice: "8000",
          discountedPrice: "200",
          resaleMin: "400",
          resaleMax: "700",
          imageUrl: null,
          isActive: true,
        },
        {
          title: "Video Editing AI Tool",
          description: "AI-powered video editing software with auto-captioning, scene detection, and smart transitions.",
          category: "AI Tools" as const,
          originalPrice: "15000",
          discountedPrice: "300",
          resaleMin: "600",
          resaleMax: "1000",
          imageUrl: null,
          isActive: true,
        },
        {
          title: "Social Media Manager",
          description: "Automate your social media posting across all platforms with AI-generated content and scheduling.",
          category: "AI Tools" as const,
          originalPrice: "10000",
          discountedPrice: "220",
          resaleMin: "450",
          resaleMax: "800",
          imageUrl: null,
          isActive: true,
        },
        {
          title: "Smart Email Marketing Platform",
          description: "AI-driven email campaigns with personalization, A/B testing, and advanced analytics.",
          category: "AI Tools" as const,
          originalPrice: "18000",
          discountedPrice: "280",
          resaleMin: "550",
          resaleMax: "950",
          imageUrl: null,
          isActive: true,
        },
      ];

      const created = [];
      for (const product of sampleProducts) {
        const newProduct = await storage.createProduct(product);
        created.push(newProduct);
      }

      res.json({ message: "Products seeded successfully", products: created });
    } catch (error) {
      console.error("Seed products error:", error);
      res.status(500).json({ error: "Failed to seed products" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
