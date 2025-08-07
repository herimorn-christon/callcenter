import { User, Call, DashboardMetrics } from '../types';

// Mock Agents
export const mockAgents: User[] = [
  {
    id: '1',
    username: 'john.smith',
    email: 'john.smith@example.com',
    fullName: 'John Smith',
    role: 'agent',
    skills: ['Technical Support', 'Billing'],
    status: 'online',
    createdAt: '2023-01-15T08:00:00Z',
    updatedAt: '2023-09-10T14:30:00Z'
  },
  {
    id: '2',
    username: 'sarah.jones',
    email: 'sarah.jones@example.com',
    fullName: 'Sarah Jones',
    role: 'agent',
    skills: ['Customer Support', 'Sales'],
    status: 'busy',
    createdAt: '2023-02-20T10:15:00Z',
    updatedAt: '2023-09-10T15:45:00Z'
  },
  {
    id: '3',
    username: 'mike.johnson',
    email: 'mike.johnson@example.com',
    fullName: 'Mike Johnson',
    role: 'agent',
    skills: ['Technical Support', 'Onboarding'],
    status: 'break',
    createdAt: '2023-03-05T09:30:00Z',
    updatedAt: '2023-09-10T13:20:00Z'
  },
  {
    id: '4',
    username: 'lisa.wong',
    email: 'lisa.wong@example.com',
    fullName: 'Lisa Wong',
    role: 'supervisor',
    skills: ['Technical Support', 'Customer Support', 'Escalations'],
    status: 'online',
    createdAt: '2023-01-10T08:45:00Z',
    updatedAt: '2023-09-10T16:10:00Z'
  },
  {
    id: '5',
    username: 'david.miller',
    email: 'david.miller@example.com',
    fullName: 'David Miller',
    role: 'agent',
    skills: ['Sales', 'Billing'],
    status: 'offline',
    createdAt: '2023-04-12T11:20:00Z',
    updatedAt: '2023-09-10T17:00:00Z'
  },
  {
    id: '6',
    username: 'james.wilson',
    email: 'james.wilson@example.com',
    fullName: 'James Wilson',
    role: 'agent',
    skills: ['Technical Support', 'Customer Support'],
    status: 'online',
    createdAt: '2023-02-28T13:15:00Z',
    updatedAt: '2023-09-10T14:50:00Z'
  },
  {
    id: '7',
    username: 'emily.davis',
    email: 'emily.davis@example.com',
    fullName: 'Emily Davis',
    role: 'agent',
    skills: ['Billing', 'Sales'],
    status: 'busy',
    createdAt: '2023-05-05T09:00:00Z',
    updatedAt: '2023-09-10T15:30:00Z'
  },
  {
    id: '8',
    username: 'robert.taylor',
    email: 'robert.taylor@example.com',
    fullName: 'Robert Taylor',
    role: 'admin',
    skills: ['Technical Support', 'Customer Support', 'Sales', 'Billing'],
    status: 'online',
    createdAt: '2023-01-05T08:30:00Z',
    updatedAt: '2023-09-10T16:45:00Z'
  }
];

// Mock Calls
export const mockCallsData: Call[] = [
  {
    id: '1',
    callerId: 'cust-1',
    callerName: 'Alice Johnson',
    callerNumber: '+1 (555) 123-4567',
    agentId: '1',
    queueId: 'tech-support',
    status: 'in-progress',
    startTime: new Date().toISOString(),
    duration: 124,
    sentimentScore: 0.45,
    tags: ['technical-issue', 'priority']
  },
  {
    id: '2',
    callerId: 'cust-2',
    callerName: 'Bob Williams',
    callerNumber: '+1 (555) 234-5678',
    agentId: '2',
    queueId: 'billing',
    status: 'in-progress',
    startTime: new Date().toISOString(),
    duration: 267,
    sentimentScore: -0.2,
    tags: ['billing-issue']
  },
  {
    id: '3',
    callerId: 'cust-3',
    callerName: 'Charlie Brown',
    callerNumber: '+1 (555) 345-6789',
    queueId: 'general',
    status: 'waiting',
    startTime: new Date().toISOString(),
    tags: ['new-customer']
  },
  {
    id: '4',
    callerId: 'cust-4',
    callerName: 'Diana Prince',
    callerNumber: '+1 (555) 456-7890',
    agentId: '5',
    queueId: 'sales',
    status: 'completed',
    startTime: new Date(Date.now() - 3600000).toISOString(),
    endTime: new Date(Date.now() - 3540000).toISOString(),
    duration: 60,
    recordingUrl: 'https://example.com/recordings/call-4.mp3',
    sentimentScore: 0.78,
    tags: ['sales-inquiry', 'converted']
  },
  {
    id: '5',
    callerId: 'cust-5',
    callerName: 'Edward Norton',
    callerNumber: '+1 (555) 567-8901',
    queueId: 'tech-support',
    status: 'abandoned',
    startTime: new Date(Date.now() - 7200000).toISOString(),
    endTime: new Date(Date.now() - 7170000).toISOString(),
    duration: 30,
    tags: ['technical-issue']
  },
  {
    id: '6',
    callerId: 'cust-6',
    callerName: 'Fiona Gallagher',
    callerNumber: '+1 (555) 678-9012',
    agentId: '3',
    queueId: 'customer-support',
    status: 'in-progress',
    startTime: new Date().toISOString(),
    duration: 42,
    sentimentScore: 0.1,
    tags: ['complaint', 'escalation']
  }
];

// Mock Dashboard Data
export const mockDashboardData = {
  metrics: {
    totalCalls: 143,
    activeCalls: 12,
    waitingCalls: 3,
    abandonedCalls: 7,
    avgHandleTime: 185,
    avgWaitTime: 28,
    serviceLevelPercentage: 78,
    abandonRate: 4.9
  },
  callVolume: [
    { time: '8:00', actual: 12, predicted: 10 },
    { time: '9:00', actual: 19, predicted: 18 },
    { time: '10:00', actual: 25, predicted: 22 },
    { time: '11:00', actual: 20, predicted: 24 },
    { time: '12:00', actual: 18, predicted: 20 },
    { time: '13:00', actual: 22, predicted: 25 },
    { time: '14:00', actual: 28, predicted: 30 },
    { time: '15:00', actual: 30 },
    { time: '16:00', predicted: 24 },
    { time: '17:00', predicted: 18 }
  ],
  agents: mockAgents,
  activeCalls: mockCallsData.filter(call => call.status === 'in-progress'),
  performanceInsights: [
    {
      title: 'Service Level Improving',
      description: 'Service level has increased by 5% compared to last week.',
      trend: 5
    },
    {
      title: 'High Call Volume Expected',
      description: 'Tomorrow\'s call volume is predicted to be 20% higher than average.',
      trend: -1
    },
    {
      title: 'Agent Efficiency Increased',
      description: 'Average handling time reduced by 15 seconds this week.',
      trend: 1
    }
  ],
  aiRecommendations: [
    {
      title: 'Adjust Staffing',
      description: 'Add 2 more agents to the Technical Support queue between 2-4 PM tomorrow.',
      confidence: 87
    },
    {
      title: 'Update IVR Menu',
      description: 'Customers are spending too long in the IVR. Simplify the billing options.',
      confidence: 92
    }
  ]
};

// Mock AI Data
export const mockAIData = {
  sentimentData: [
    { date: 'Mon', score: 0.4 },
    { date: 'Tue', score: 0.6 },
    { date: 'Wed', score: 0.2 },
    { date: 'Thu', score: -0.3 },
    { date: 'Fri', score: -0.1 },
    { date: 'Sat', score: 0.5 },
    { date: 'Sun', score: 0.7 },
  ],
  predictionData: {
    tomorrow: {
      predicted: 245,
      min: 220,
      max: 270,
      confidence: 92,
      staffing: [
        { time: 'Morning', agents: 8 },
        { time: 'Afternoon', agents: 12 },
        { time: 'Evening', agents: 6 }
      ]
    },
    weekly: [
      { day: 'Monday', predicted: 245 },
      { day: 'Tuesday', predicted: 230 },
      { day: 'Wednesday', predicted: 255 },
      { day: 'Thursday', predicted: 240 },
      { day: 'Friday', predicted: 210 },
      { day: 'Saturday', predicted: 150 },
      { day: 'Sunday', predicted: 120 }
    ]
  },
  topics: [
    { name: 'Technical Issues', percentage: 35 },
    { name: 'Billing Questions', percentage: 25 },
    { name: 'Account Management', percentage: 20 },
    { name: 'Feature Requests', percentage: 12 },
    { name: 'Complaints', percentage: 8 }
  ],
  callTranscriptions: [
    {
      id: '1',
      callId: '1',
      text: 'Customer: Hi, I\'m having trouble logging into my account.\nAgent: I understand that can be frustrating. Let me help you with that. Can you please verify your email address?',
      keywords: ['login', 'account', 'email'],
      sentimentScore: 0.2
    },
    {
      id: '2',
      callId: '2',
      text: 'Customer: I think I\'ve been overcharged on my last bill.\nAgent: I apologize for that. Let me look into your billing details and see what happened.',
      keywords: ['overcharged', 'bill', 'billing'],
      sentimentScore: -0.4
    }
  ]
};

// Mock Performance Data
export const mockPerformanceData = [
  { name: 'John S.', calls: 42, avgHandleTime: 180, satisfaction: 92 },
  { name: 'Sarah J.', calls: 38, avgHandleTime: 165, satisfaction: 88 },
  { name: 'Mike J.', calls: 45, avgHandleTime: 195, satisfaction: 85 },
  { name: 'Lisa W.', calls: 30, avgHandleTime: 210, satisfaction: 94 },
  { name: 'David M.', calls: 36, avgHandleTime: 175, satisfaction: 90 },
];