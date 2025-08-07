import React from 'react';
import { User } from '../../types';

interface AgentStatusCardProps {
  agents: User[];
}

const AgentStatusCard: React.FC<AgentStatusCardProps> = ({ agents }) => {
  // Count agents by status
  const statusCount = agents.reduce(
    (acc, agent) => {
      acc[agent.status] = (acc[agent.status] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const totalAgents = agents.length;
  
  const getPercentage = (count: number) => {
    return totalAgents > 0 ? Math.round((count / totalAgents) * 100) : 0;
  };

  const statuses = [
    {
      label: 'Online',
      value: statusCount['online'] || 0,
      percentage: getPercentage(statusCount['online'] || 0),
      color: 'bg-green-500',
    },
    {
      label: 'Busy',
      value: statusCount['busy'] || 0,
      percentage: getPercentage(statusCount['busy'] || 0),
      color: 'bg-blue-500',
    },
    {
      label: 'Break',
      value: statusCount['break'] || 0,
      percentage: getPercentage(statusCount['break'] || 0),
      color: 'bg-yellow-500',
    },
    {
      label: 'Offline',
      value: statusCount['offline'] || 0,
      percentage: getPercentage(statusCount['offline'] || 0),
      color: 'bg-slate-500',
    },
  ];

  return (
    <div className="card p-5">
      <h3 className="text-lg font-medium text-white mb-4">Agent Status</h3>
      
      <div className="mb-4">
        <div className="h-4 w-full rounded-full bg-slate-700 overflow-hidden flex">
          {statuses.map((status, index) => (
            <div
              key={index}
              className={`${status.color} h-full`}
              style={{ width: `${status.percentage}%` }}
              title={`${status.label}: ${status.percentage}%`}
            />
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {statuses.map((status, index) => (
          <div key={index} className="text-center">
            <div className="text-xl font-semibold">{status.value}</div>
            <div className="flex items-center justify-center space-x-1 text-sm text-slate-400">
              <div className={`w-3 h-3 rounded-full ${status.color}`}></div>
              <span>{status.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AgentStatusCard;