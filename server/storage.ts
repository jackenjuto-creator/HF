import { eq, desc, sql } from "drizzle-orm";
import { db } from "./db";
import { users, leads, pageViews } from "@shared/schema";
import { type User, type InsertUser, type InsertLead, type Lead } from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createLead(lead: InsertLead): Promise<Lead>;
  getLeads(): Promise<Lead[]>;
  recordPageView(path: string): Promise<void>;
  getPageViewStats(): Promise<{ total: number; byPath: { path: string; count: number }[] }>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async createLead(insertLead: InsertLead): Promise<Lead> {
    const [lead] = await db.insert(leads).values(insertLead).returning();
    return lead;
  }

  async getLeads(): Promise<Lead[]> {
    return db.select().from(leads).orderBy(desc(leads.createdAt));
  }

  async recordPageView(path: string): Promise<void> {
    await db.insert(pageViews).values({ path });
  }

  async getPageViewStats(): Promise<{ total: number; byPath: { path: string; count: number }[] }> {
    const rows = await db
      .select({ path: pageViews.path, count: sql<number>`count(*)::int` })
      .from(pageViews)
      .groupBy(pageViews.path)
      .orderBy(desc(sql`count(*)`));

    const total = rows.reduce((sum, r) => sum + r.count, 0);
    return { total, byPath: rows };
  }
}

export const storage = new DatabaseStorage();
