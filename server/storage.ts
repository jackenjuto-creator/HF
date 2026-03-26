import { type User, type InsertUser, type InsertLead, type Lead } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createLead(lead: InsertLead): Promise<Lead>;
  getLeads(): Promise<Lead[]>;
  recordPageView(path: string): Promise<void>;
  getPageViewStats(): Promise<{ total: number; byPath: { path: string; count: number }[] }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private leads: Map<string, Lead>;
  private views: { id: string; path: string; createdAt: Date }[];

  constructor() {
    this.users = new Map();
    this.leads = new Map();
    this.views = [];
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createLead(insertLead: InsertLead): Promise<Lead> {
    const id = randomUUID();
    const lead: Lead = { ...insertLead, id, createdAt: new Date() };
    this.leads.set(id, lead);
    return lead;
  }

  async getLeads(): Promise<Lead[]> {
    return Array.from(this.leads.values()).sort(
      (a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0)
    );
  }

  async recordPageView(path: string): Promise<void> {
    this.views.push({ id: randomUUID(), path, createdAt: new Date() });
  }

  async getPageViewStats(): Promise<{ total: number; byPath: { path: string; count: number }[] }> {
    const total = this.views.length;
    const counts: Record<string, number> = {};
    for (const v of this.views) {
      counts[v.path] = (counts[v.path] ?? 0) + 1;
    }
    const byPath = Object.entries(counts)
      .map(([path, count]) => ({ path, count }))
      .sort((a, b) => b.count - a.count);
    return { total, byPath };
  }
}

export const storage = new MemStorage();
