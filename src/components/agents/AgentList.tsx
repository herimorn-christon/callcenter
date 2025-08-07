import React, { useState } from 'react';
import { User } from '../../types';
import { Search, Filter, Edit, Trash, PhoneCall } from 'lucide-react';

interface AgentListProps {
  agents: User[];
  onEdit: (agent: User) => void;
  onDelete: (agentId: string) => void;
  onCall: (agentId: string) => void;
}

const AgentList: React.FC<AgentListProps> = ({ agents, onEdit, onDelete, onCall }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');

  // Filter agents based on search term and filters
  const filteredAgents = agents.filter(agent => {
    return (
      (agent.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        agent.email.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterRole === '' || agent.role === filterRole) &&
      (filterStatus === '' || agent.status === filterStatus)
    );
  });

  // Status badge color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-red-500';
      case 'break': return 'bg-yellow-500';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="card">
      <div className="p-4 border-b border-slate-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-xl font-semibold text-white">Agents</h2>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search agents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-9 w-full sm:w-auto"
            />
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
          </div>

          <div className="flex gap-3">
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="input"
            >
              <option value="">All Roles</option>
              <option value="admin">Admin</option>
              <option value="supervisor">Supervisor</option>
              <option value="agent">Agent</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input"
            >
              <option value="">All Statuses</option>
              <option value="online">Online</option>
              <option value="offline">Offline</option>
              <option value="busy">Busy</option>
              <option value="break">Break</option>
            </select>

            <button className="btn-secondary">
              <Filter size={16} className="mr-2" />
              More Filters
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700 bg-slate-800">
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Name</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Email</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Role</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Skills</th>
              <th className="px-4 py-3 text-right text-sm font-medium text-slate-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {filteredAgents.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                  No agents found matching your criteria
                </td>
              </tr>
            ) : (
              filteredAgents.map((agent) => (
                <tr key={agent.id} className="hover:bg-slate-750">
                  <td className="px-4 py-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-white mr-3">
                        {agent.fullName.charAt(0)}
                      </div>
                      <span>{agent.fullName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-slate-300">{agent.email}</td>
                  <td className="px-4 py-4">
                    <span className="px-2 py-1 text-xs rounded-full bg-slate-700">
                      {agent.role}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center">
                      <div className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)} mr-2`}></div>
                      <span className="capitalize">{agent.status}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-1">
                      {agent.skills.map((skill, index) => (
                        <span key={index} className="px-2 py-0.5 text-xs bg-blue-900 text-blue-200 rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-end space-x-2">
                      <button 
                        onClick={() => onCall(agent.id)} 
                        className="p-1 text-slate-400 hover:text-blue-400 transition-colors"
                      >
                        <PhoneCall size={16} />
                      </button>
                      <button 
                        onClick={() => onEdit(agent)} 
                        className="p-1 text-slate-400 hover:text-blue-400 transition-colors"
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        onClick={() => onDelete(agent.id)} 
                        className="p-1 text-slate-400 hover:text-red-400 transition-colors"
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      <div className="px-4 py-3 border-t border-slate-700 flex items-center justify-between">
        <div>
          <span className="text-sm text-slate-400">
            Showing <span className="font-medium text-slate-300">{filteredAgents.length}</span> of{' '}
            <span className="font-medium text-slate-300">{agents.length}</span> agents
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 bg-slate-700 rounded-md text-sm hover:bg-slate-600 transition-colors">
            Previous
          </button>
          <button className="px-3 py-1 bg-blue-600 rounded-md text-sm hover:bg-blue-700 transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default AgentList;