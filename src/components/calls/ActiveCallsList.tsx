import React from 'react';
import { Call } from '../../types';
import { Phone, Clock, User, Mic, MicOff, Volume2, VolumeX } from 'lucide-react';

interface ActiveCallsListProps {
  calls: Call[];
  onMonitor: (callId: string) => void;
}

const ActiveCallsList: React.FC<ActiveCallsListProps> = ({ calls, onMonitor }) => {
  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="card overflow-hidden">
      <div className="bg-slate-700 px-4 py-3 border-b border-slate-600">
        <h3 className="font-medium text-white">Active Calls ({calls.length})</h3>
      </div>
      <div className="divide-y divide-slate-700">
        {calls.length === 0 ? (
          <div className="p-6 text-center text-slate-400">
            <Phone className="mx-auto mb-2 text-slate-500" size={24} />
            <p>No active calls at the moment</p>
          </div>
        ) : (
          calls.map((call) => (
            <div key={call.id} className="p-4 hover:bg-slate-750">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3">
                    <User size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-white">{call.callerName}</h4>
                    <p className="text-sm text-slate-400">{call.callerNumber}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="flex items-center mr-6">
                    <Clock size={14} className="mr-1 text-slate-400" />
                    <span className="text-sm">{formatDuration(call.duration || 0)}</span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button 
                      className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 transition-colors"
                      title="Toggle mute"
                    >
                      {Math.random() > 0.5 ? <Mic size={16} /> : <MicOff size={16} />}
                    </button>
                    
                    <button 
                      className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 transition-colors"
                      title="Toggle audio"
                    >
                      {Math.random() > 0.5 ? <Volume2 size={16} /> : <VolumeX size={16} />}
                    </button>
                    
                    <button 
                      onClick={() => onMonitor(call.id)}
                      className="px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-700 transition-colors text-xs font-medium"
                    >
                      Monitor
                    </button>
                  </div>
                </div>
              </div>
              
              {call.agentId && (
                <div className="mt-3 pl-13">
                  <div className="inline-flex items-center px-2 py-1 bg-slate-700 rounded-full text-xs">
                    <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                    <span>Agent: {call.agentId}</span>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActiveCallsList;