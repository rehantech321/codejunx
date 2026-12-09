export type TechStack =
  | "React"
  | "Next.js"
  | "Node.js"
  | "MongoDB"
  | "Flutter"
  | "Firebase"
  | "Tailwind"
  | "TypeScript"
  | "Express"
  | "PostgreSQL"
  | "PHP"
  | "MySQL";

export type ProjectCategory =
  | "MERN"
  | "Next.js"
  | "React"
  | "Flutter"
  | "Node.js"
  | "PHP"
  | "MySQL"
  | "UI Kits";

export interface Review {
  id: string;
  userId?: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  screenshots: string[];
  category: ProjectCategory;
  techStack: TechStack[];
  pricing: "free" | "paid";
  price?: number;
  rating: number;
  reviewCount: number;
  downloads: number;
  features: string[];
  included: string[];
  demoUrl?: string;
  demoVideoUrl?: string;
  downloadUrl?: string;
  reviews: Review[];
  featured?: boolean;
}

export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  photo: string;
  role: string;
  experience: string;
  createdAt: number;
}

export type PageStatus = "draft" | "published";

export interface CustomPage {
  slug: string;
  title: string;
  content: string;
  metaDescription: string;
  status: PageStatus;
  showInNavbar: boolean;
  showInFooter: boolean;
  createdAt: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  /**
   * Decimal places to display. Stats with decimals (e.g. an average rating)
   * are rendered statically rather than counted up, since the count-up
   * animation works on whole numbers.
   */
  decimals?: number;
}

export type OrderType = "purchase" | "service_request" | "download" | "account_deletion";
export type OrderStatus = "pending" | "in_progress" | "completed" | "cancelled";

export type SetupMethod = "remote_session" | "deploy_account";
export type RemoteTool = "AnyDesk" | "Zoom";
export type DeployPlatform = "Vercel" | "Netlify" | "Hostinger" | "Other";

export interface SetupRequest {
  method: SetupMethod;
  remoteTool?: RemoteTool;
  deployPlatform?: DeployPlatform;
  preferredTime?: string;
  notes?: string;
  fee?: number;
  paid?: boolean;
}

export interface Order {
  id: string;
  type: OrderType;
  item: string;
  itemSlug?: string;
  customerName: string;
  customerEmail: string;
  userId?: string;
  amount?: number;
  details?: string;
  status: OrderStatus;
  date: string;
  setup?: SetupRequest;
}

export type ChatRole = "user" | "admin";

export interface ChatMessage {
  id: string;
  senderId: string;
  senderRole: ChatRole;
  text: string;
  createdAt: number;
}

export interface Chat {
  id: string;
  userName: string;
  userEmail: string;
  lastMessage: string;
  lastMessageAt: number;
  lastMessageBy: ChatRole;
  unreadByAdmin: boolean;
  unreadByUser: boolean;
  createdAt: number;
}

export type BlogStatus = "draft" | "published";

export interface BlogPost {
  slug: string;
  title: string;
  thumbnail?: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  targetKeyword: string;
  /** Publication date, `YYYY-MM-DD`. Date only — it carries no time of day. */
  publishedAt: string;
  /**
   * Creation time in epoch milliseconds, used to order posts that share a
   * `publishedAt` date. Optional: posts created before this field existed
   * don't have it.
   */
  createdAt?: number;
  readTime: string;
  content: string;
  status: BlogStatus;
  relatedProjectCategory?: string;
  relatedServiceSlugs?: string[];
}
