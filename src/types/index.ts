export interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  role: 'admin' | 'supervisor' | 'agent';
  skills: string[];
  status: 'online' | 'offline' | 'busy' | 'break';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Call {
  id: string;
  callerId: string;
  callerName: string;
  callerNumber: string;
  agentId?: string;
  queueId?: string;
  status: 'waiting' | 'in-progress' | 'completed' | 'abandoned';
  startTime: string;
  endTime?: string;
  duration?: number;
  recordingUrl?: string;
  notes?: string;
  tags?: string[];
  sentimentScore?: number;
  transcription?: string;
}

export interface Queue {
  id: string;
  name: string;
  description?: string;
  strategy: 'round-robin' | 'least-recent' | 'fewest-calls' | 'skills-based';
  agents: string[];
  waitingCalls: number;
  maxWaitTime: number;
  avgHandlingTime: number;
  status: 'active' | 'inactive';
}

export interface Customer {
  id: string;
  name: string;
  phoneNumber: string;
  email?: string;
  history: Call[];
  tags?: string[];
  notes?: string;
  lastContact?: string;
}

export interface AgentMetrics {
  id: string;
  agentId: string;
  date: string;
  callsHandled: number;
  avgCallDuration: number;
  callsAbandoned: number;
  avgWaitTime: number;
  customerSatisfactionScore?: number;
  totalTalkTime: number;
  totalIdleTime: number;
  loginTime: string;
  logoutTime?: string;
}

export interface DashboardMetrics {
  totalCalls: number;
  activeCalls: number;
  waitingCalls: number;
  abandonedCalls: number;
  avgHandleTime: number;
  avgWaitTime: number;
  callsPerHour: { hour: number; calls: number }[];
  agentPerformance: { agentId: string; calls: number; avgDuration: number }[];
  serviceLevelPercentage: number;
}

export interface PredictionResult {
  predictedCallVolume: number;
  confidenceInterval: [number, number];
  timestamp: string;
  agentsNeeded: number;
}

export interface AsterikConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  context: string;
}