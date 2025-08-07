import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Users, 
  Clock, 
  PhoneOff,
  TrendingUp,
  BarChart
} from 'lucide-react';
import DashboardCard from '../components/dashboard/DashboardCard';
import CallVolumeChart from '../components/dashboard/CallVolumeChart';
import AgentStatusCard from '../components/dashboard/AgentStatusCard';
import ServiceLevelCard from '../components/dashboard/ServiceLevelCard';
import ActiveCallsList from '../components/calls/ActiveCallsList';
import { User, Call } from '../types';
import { mockDashboardData } from '../data/mockData';

const Dashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState(mockDashboardData);
  
  // In a real app, you would fetch data from your API
  useEffect(() => {
    // This would be replaced with an actual API call
    // fetchDashboardData().then(data => setDashboardData(data));
    
    // For demo purposes, we'll use the mock data
    setDashboardData(mockDashboardData);
    
    // Set up interval to simulate real-time updates
    const interval = setInterval(() => {
      // Update some values randomly to simulate real-time changes
      setDashboardData(prev => ({
        ...prev,
        metrics: {
          ...prev.metrics,
          activeCalls: Math.floor(Math.random() * 10) + 10,
          waitingCalls: Math.floor(Math.random() * 5) + 2,
        }
      }));
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const handleMonitorCall = (callId: string) => {
    console.log('Monitoring call:', callId);
    // This would open a call monitoring interface
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <DashboardCard
          title="Total Calls Today"
          value={dashboardData.metrics.totalCalls}
          icon={<Phone size={24} />}
          trend={5.2}
          trendLabel="vs. yesterday"
        />
        <DashboardCard
          title="Active Calls"
          value={dashboardData.metrics.activeCalls}
          icon={<Phone size={24} />}
          className="bg-blue-900/20 border border-blue-800"
        />
        <DashboardCard
          title="Average Handle Time"
          value={`${dashboardData.metrics.avgHandleTime}s`}
          icon={<Clock size={24} />}
          trend={-3.1}
          trendLabel="vs. last week"
        />
        <DashboardCard
          title="Abandoned Calls"
          value={dashboardData.metrics.abandonedCalls}
          icon={<PhoneOff size={24} />}
          trend={2.5}
          trendLabel="vs. yesterday"
          className="bg-red-900/20 border border-red-800"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <CallVolumeChart data={dashboardData.callVolume} />
        </div>
        <ServiceLevelCard 
          percentage={dashboardData.metrics.serviceLevelPercentage}
          target={80}
          answerTime={dashboardData.metrics.avgWaitTime}
          abandonRate={dashboardData.metrics.abandonRate}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <ActiveCallsList 
            calls={dashboardData.activeCalls}
            onMonitor={handleMonitorCall}
          />
        </div>
        <AgentStatusCard agents={dashboardData.agents} />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-white">Performance Insights</h3>
            <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {dashboardData.performanceInsights.map((insight, index) => (
              <div key={index} className="flex items-start p-3 rounded-md bg-slate-750 border border-slate-700">
                <div className={`p-2 rounded-full mr-3 ${
                  insight.trend > 0 ? 'bg-green-900/40 text-green-500' : 'bg-red-900/40 text-red-500'
                }`}>
                  {insight.trend > 0 ? <TrendingUp size={16} /> : <BarChart size={16} />}
                </div>
                <div>
                  <h4 className="font-medium">{insight.title}</h4>
                  <p className="text-sm text-slate-400 mt-1">{insight.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-white">AI Recommendations</h3>
            <div className="px-2 py-1 rounded-full bg-blue-900/40 text-blue-400 text-xs font-medium">
              Powered by ML
            </div>
          </div>
          
          <div className="space-y-4">
            {dashboardData.aiRecommendations.map((recommendation, index) => (
              <div key={index} className="p-3 rounded-md bg-slate-750 border border-slate-700">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{recommendation.title}</h4>
                  <div className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-600/20 text-blue-400">
                    {recommendation.confidence}% confidence
                  </div>
                </div>
                <p className="text-sm text-slate-400 mt-2">{recommendation.description}</p>
                <div className="flex space-x-2 mt-3">
                  <button className="btn-primary text-xs px-3 py-1">
                    Apply
                  </button>
                  <button className="btn-secondary text-xs px-3 py-1">
                    Dismiss
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;