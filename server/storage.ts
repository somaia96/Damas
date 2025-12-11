import { 
  type User, type InsertUser,
  type News, type InsertNews,
  type Event, type InsertEvent,
  type Service, type InsertService,
  type Decision, type InsertDecision,
  type Complaint, type InsertComplaint,
  type Member, type InsertMember,
  type ComplaintStatus
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // News
  getAllNews(): Promise<News[]>;
  getNewsById(id: string): Promise<News | undefined>;
  createNews(news: InsertNews): Promise<News>;
  updateNews(id: string, news: Partial<InsertNews>): Promise<News | undefined>;
  deleteNews(id: string): Promise<boolean>;

  // Events
  getAllEvents(): Promise<Event[]>;
  getEventById(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event | undefined>;
  deleteEvent(id: string): Promise<boolean>;

  // Services
  getAllServices(): Promise<Service[]>;
  getServiceById(id: string): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined>;
  deleteService(id: string): Promise<boolean>;

  // Decisions
  getAllDecisions(): Promise<Decision[]>;
  getDecisionById(id: string): Promise<Decision | undefined>;
  createDecision(decision: InsertDecision): Promise<Decision>;
  updateDecision(id: string, decision: Partial<InsertDecision>): Promise<Decision | undefined>;
  deleteDecision(id: string): Promise<boolean>;

  // Complaints
  getAllComplaints(): Promise<Complaint[]>;
  getComplaintById(id: string): Promise<Complaint | undefined>;
  createComplaint(complaint: InsertComplaint): Promise<Complaint>;
  updateComplaintStatus(id: string, status: ComplaintStatus): Promise<Complaint | undefined>;

  // Members
  getAllMembers(): Promise<Member[]>;
  getMemberById(id: string): Promise<Member | undefined>;
  createMember(member: InsertMember): Promise<Member>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private news: Map<string, News>;
  private events: Map<string, Event>;
  private services: Map<string, Service>;
  private decisions: Map<string, Decision>;
  private complaints: Map<string, Complaint>;
  private members: Map<string, Member>;

  constructor() {
    this.users = new Map();
    this.news = new Map();
    this.events = new Map();
    this.services = new Map();
    this.decisions = new Map();
    this.complaints = new Map();
    this.members = new Map();

    // Create default admin user
    this.createUser({ username: "admin", password: "admin123" });

    // Seed some sample data
    this.seedData();
  }

  private seedData() {
    // Sample news
    const newsItems: InsertNews[] = [
      { title: "Community Center Opens", content: "The new community center is now open to all residents. Join us for the grand opening celebration this weekend with activities for all ages.", image: null },
      { title: "Road Improvement Project Begins", content: "Major road improvements will begin next month on Main Street. Please plan alternative routes during construction.", image: null },
      { title: "Annual Town Meeting Scheduled", content: "The annual town meeting will be held on December 15th. All residents are encouraged to attend and participate.", image: null },
      { title: "New Recycling Program Launched", content: "Our new recycling program makes it easier than ever to recycle. Check out the updated guidelines on our website.", image: null },
    ];
    newsItems.forEach(item => this.createNews(item));

    // Sample events
    const eventItems: InsertEvent[] = [
      { title: "Holiday Festival", content: "Join us for our annual holiday festival with music, food, and fun for the whole family.", date: "December 20, 2024", location: "Town Square", image: null },
      { title: "Town Council Meeting", content: "Monthly town council meeting to discuss budget and community projects.", date: "December 10, 2024", location: "Town Hall", image: null },
      { title: "Community Clean-up Day", content: "Help keep our community beautiful by joining our volunteer clean-up day.", date: "December 28, 2024", location: "Central Park", image: null },
      { title: "New Year Celebration", content: "Ring in the new year with live music, fireworks, and celebration.", date: "December 31, 2024", location: "Civic Center", image: null },
    ];
    eventItems.forEach(item => this.createEvent(item));

    // Sample services
    const serviceItems: InsertService[] = [
      { title: "Building Permits", content: "Apply for building permits online or in person. Our team will guide you through the process.", icon: "building" },
      { title: "Waste Collection", content: "Weekly waste and recycling collection services for all residents. Check your schedule online.", icon: "trash" },
      { title: "Public Records", content: "Request public records and documents. Most requests are fulfilled within 5 business days.", icon: "file" },
      { title: "Business Licensing", content: "Register your business and obtain necessary licenses to operate in our community.", icon: "briefcase" },
    ];
    serviceItems.forEach(item => this.createService(item));

    // Sample decisions
    const decisionItems: InsertDecision[] = [
      { title: "Budget Approval 2025", content: "The 2025 annual budget has been approved with increased funding for infrastructure and education.", category: "Budget" },
      { title: "Zoning Amendment", content: "New zoning regulations for commercial development in the downtown area have been approved.", category: "Policy" },
      { title: "Park Renovation Approved", content: "Funds have been allocated for the renovation of Central Park including new playground equipment.", category: "Infrastructure" },
      { title: "Traffic Safety Measures", content: "New traffic calming measures will be implemented in residential areas to improve pedestrian safety.", category: "Safety" },
    ];
    decisionItems.forEach(item => this.createDecision(item));

    // Sample members
    const memberItems: InsertMember[] = [
      { name: "Sarah Johnson", role: "Mayor", bio: "Serving our community for over 10 years with dedication to transparency and progress.", image: null },
      { name: "Michael Chen", role: "City Manager", bio: "Experienced administrator focused on efficient service delivery and community engagement.", image: null },
      { name: "Emily Rodriguez", role: "Public Works Director", bio: "Leading infrastructure improvements and sustainable development initiatives.", image: null },
      { name: "David Thompson", role: "Community Relations", bio: "Building bridges between citizens and government through open communication.", image: null },
    ];
    memberItems.forEach(item => this.createMember(item));
  }

  // Users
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

  // News
  async getAllNews(): Promise<News[]> {
    return Array.from(this.news.values()).sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getNewsById(id: string): Promise<News | undefined> {
    return this.news.get(id);
  }

  async createNews(insertNews: InsertNews): Promise<News> {
    const id = randomUUID();
    const newsItem: News = { ...insertNews, id, createdAt: new Date() };
    this.news.set(id, newsItem);
    return newsItem;
  }

  async updateNews(id: string, update: Partial<InsertNews>): Promise<News | undefined> {
    const existing = this.news.get(id);
    if (!existing) return undefined;
    const updated: News = { ...existing, ...update };
    this.news.set(id, updated);
    return updated;
  }

  async deleteNews(id: string): Promise<boolean> {
    return this.news.delete(id);
  }

  // Events
  async getAllEvents(): Promise<Event[]> {
    return Array.from(this.events.values()).sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getEventById(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const eventItem: Event = { ...insertEvent, id, createdAt: new Date() };
    this.events.set(id, eventItem);
    return eventItem;
  }

  async updateEvent(id: string, update: Partial<InsertEvent>): Promise<Event | undefined> {
    const existing = this.events.get(id);
    if (!existing) return undefined;
    const updated: Event = { ...existing, ...update };
    this.events.set(id, updated);
    return updated;
  }

  async deleteEvent(id: string): Promise<boolean> {
    return this.events.delete(id);
  }

  // Services
  async getAllServices(): Promise<Service[]> {
    return Array.from(this.services.values()).sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getServiceById(id: string): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async createService(insertService: InsertService): Promise<Service> {
    const id = randomUUID();
    const serviceItem: Service = { ...insertService, id, createdAt: new Date() };
    this.services.set(id, serviceItem);
    return serviceItem;
  }

  async updateService(id: string, update: Partial<InsertService>): Promise<Service | undefined> {
    const existing = this.services.get(id);
    if (!existing) return undefined;
    const updated: Service = { ...existing, ...update };
    this.services.set(id, updated);
    return updated;
  }

  async deleteService(id: string): Promise<boolean> {
    return this.services.delete(id);
  }

  // Decisions
  async getAllDecisions(): Promise<Decision[]> {
    return Array.from(this.decisions.values()).sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getDecisionById(id: string): Promise<Decision | undefined> {
    return this.decisions.get(id);
  }

  async createDecision(insertDecision: InsertDecision): Promise<Decision> {
    const id = randomUUID();
    const decisionItem: Decision = { ...insertDecision, id, createdAt: new Date() };
    this.decisions.set(id, decisionItem);
    return decisionItem;
  }

  async updateDecision(id: string, update: Partial<InsertDecision>): Promise<Decision | undefined> {
    const existing = this.decisions.get(id);
    if (!existing) return undefined;
    const updated: Decision = { ...existing, ...update };
    this.decisions.set(id, updated);
    return updated;
  }

  async deleteDecision(id: string): Promise<boolean> {
    return this.decisions.delete(id);
  }

  // Complaints
  async getAllComplaints(): Promise<Complaint[]> {
    return Array.from(this.complaints.values()).sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getComplaintById(id: string): Promise<Complaint | undefined> {
    return this.complaints.get(id);
  }

  async createComplaint(insertComplaint: InsertComplaint): Promise<Complaint> {
    const id = randomUUID();
    const complaintItem: Complaint = { 
      ...insertComplaint, 
      id, 
      status: "uncompleted",
      createdAt: new Date() 
    };
    this.complaints.set(id, complaintItem);
    return complaintItem;
  }

  async updateComplaintStatus(id: string, status: ComplaintStatus): Promise<Complaint | undefined> {
    const existing = this.complaints.get(id);
    if (!existing) return undefined;
    const updated: Complaint = { ...existing, status };
    this.complaints.set(id, updated);
    return updated;
  }

  // Members
  async getAllMembers(): Promise<Member[]> {
    return Array.from(this.members.values());
  }

  async getMemberById(id: string): Promise<Member | undefined> {
    return this.members.get(id);
  }

  async createMember(insertMember: InsertMember): Promise<Member> {
    const id = randomUUID();
    const memberItem: Member = { ...insertMember, id };
    this.members.set(id, memberItem);
    return memberItem;
  }
}

export const storage = new MemStorage();
