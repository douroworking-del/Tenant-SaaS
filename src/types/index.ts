export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  company_id: string;
}

export interface Company {
  id: string;
  name: string;
  created_at: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  company: Company;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCompanyData {
  companyName: string;
  adminEmail: string;
  adminPassword: string;
  adminName: string;
}

export interface DashboardData {
  totalUsers: number;
  totalRevenue: number;
  activeProjects: number;
  monthlyGrowth: number;
}
