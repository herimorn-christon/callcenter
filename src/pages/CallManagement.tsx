import React, { useState } from 'react';
import { Phone, PhoneMissed, PhoneForwarded, Filter, Plus, Download, Search, Clock } from 'lucide-react';
import { mockCallsData } from '../data/mockData';
import { Call } from '../types';
import ActiveCallsList from '../components/calls/ActiveCallsList';

const CallManagement: React.FC = () => {
  const [calls, setCalls] = useState(mockCallsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [dateRange, setDateRange] = useState('today');
  
  const activeCalls = calls.filter(call => call.status === 'in-progress');
  
  // Filter calls
  const filteredCalls = calls.filter(call => {
    return (
      (call.callerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        call.callerNumber.includes(searchTerm)) &&
      (filterStatus === '' || call.status === filterStatus)
    );
  });

  const handleMonitorCall = (callId: string) => {
    console.log('Monitoring call:', callId);
    // This would open a call monitoring interface
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in-progress':
        return <span className="badge bg-blue-100 text-blue-800">In Progress</span>;
      case 'completed':
        return <span className="badge bg-green-100 text-green-800">Completed</span>;
      case 'abandoned':
        return <span className="badge bg-red-100 text-red-800">Abandoned</span>;
      case 'waiting':
        return <span className="badge bg-yellow-100 text-yellow-800">Waiting</span>;
      default:
        return <span className="badge bg-slate-100 text-slate-800">{status}</span>;
    }
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Call Management</h1>
          <p className="text-slate-400 mt-1">
            Manage, monitor and analyze all calls in your call center
          </p>
        </div>

        <div className="flex space-x-3">
          <button className="btn-primary">
            <Phone size={16} className="mr-2" />
            Make Call
          </button>
          
          <button className="btn-secondary">
            <Download size={16} className="mr-2" />
            Export
          </button>
        </div>
      </div>
      
      <div className="card overflow-hidden">
        <div className="bg-slate-700 px-5 py-4 border-b border-slate-600">
          <h2 className="text-lg font-medium text-white">Live Calls</h2>
        </div>
        
        <ActiveCallsList 
          calls={activeCalls}
          onMonitor={handleMonitorCall}
        />
      </div>

      <div className="card">
        <div className="p-4 border-b border-slate-700">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h2 className="text-lg font-medium text-white">Call History</h2>
            
            <div className="flex flex-wrap gap-3">
              <div className="relative flex-1 md:min-w-[200px]">
                <input
                  type="text"
                  placeholder="Search caller..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input pl-9 w-full"
                />
                <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
              </div>
              
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="input"
              >
                <option value="">All Statuses</option>
                <option value="completed">Completed</option>
                <option value="in-progress">In Progress</option>
                <option value="waiting">Waiting</option>
                <option value="abandoned">Abandoned</option>
              </select>
              
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="input"
              >
                <option value="today">Today</option>
                <option value="yesterday">Yesterday</option>
                <option value="last7days">Last 7 Days</option>
                <option value="last30days">Last 30 Days</option>
                <option value="custom">Custom Range</option>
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
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Caller</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Agent</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Queue</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Start Time</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Duration</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filteredCalls.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-400">
                    No calls found matching your criteria
                  </td>
                </tr>
              ) : (
                filteredCalls.map((call) => (
                  <tr key={call.id} className="hover:bg-slate-750">
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium text-white">{call.callerName}</p>
                        <p className="text-sm text-slate-400">{call.callerNumber}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {call.agentId || <span className="text-slate-500">—</span>}
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {call.queueId || <span className="text-slate-500">—</span>}
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(call.status)}
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {new Date(call.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {formatDuration(call.duration)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end space-x-2">
                        {call.status === 'in-progress' && (
                          <button 
                            onClick={() => handleMonitorCall(call.id)} 
                            className="p-1 text-blue-400 hover:text-blue-300"
                          >
                            <Phone size={16} />
                          </button>
                        )}
                        {call.status === 'waiting' && (
                          <button className="p-1 text-green-400 hover:text-green-300">
                            <PhoneForwarded size={16} />
                          </button>
                        )}
                        <button className="p-1 text-slate-400 hover:text-slate-300">
                          <PhoneMissed size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        <div className="px-4 py-3 border-t border-slate-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <span className="text-sm text-slate-400">
              Showing <span className="font-medium text-slate-300">{filteredCalls.length}</span> of{' '}
              <span className="font-medium text-slate-300">{calls.length}</span> calls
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
    </div>
  );
};

export default CallManagement;