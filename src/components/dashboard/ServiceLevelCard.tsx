import React from 'react';

interface ServiceLevelCardProps {
  percentage: number;
  target: number;
  answerTime: number;
  abandonRate: number;
}

const ServiceLevelCard: React.FC<ServiceLevelCardProps> = ({ 
  percentage, 
  target, 
  answerTime, 
  abandonRate 
}) => {
  // Determine color based on SLA percentage
  const getColor = () => {
    if (percentage >= target) return 'text-green-500';
    if (percentage >= target * 0.8) return 'text-yellow-500';
    return 'text-red-500';
  };
  
  // Determine the rotation for gauge
  const getRotation = () => {
    // Limit to 0-100
    const clamped = Math.max(0, Math.min(100, percentage));
    // Convert percentage to degrees (0% = -90deg, 100% = 90deg)
    return -90 + (clamped * 1.8); 
  };

  return (
    <div className="card p-5">
      <h3 className="text-lg font-medium text-white mb-2">Service Level</h3>
      
      <div className="flex flex-col items-center justify-center mb-4">
        <div className="relative w-40 h-20 overflow-hidden">
          {/* Gauge background */}
          <div className="absolute top-0 w-40 h-40 border-[16px] border-slate-700 rounded-full"></div>
          
          {/* Gauge fill */}
          <div 
            className={`absolute top-0 w-40 h-40 border-[16px] border-transparent border-t-blue-500 border-r-blue-500 rounded-full transition-transform duration-700`}
            style={{ transform: `rotate(${getRotation()}deg)` }}
          ></div>
          
          {/* Target line */}
          <div 
            className="absolute top-0 left-20 h-20 w-[2px] bg-green-500"
            style={{ transform: `rotate(${-90 + (target * 1.8)}deg)`, transformOrigin: 'bottom' }}
          ></div>
          
          {/* Center cover */}
          <div className="absolute top-[16px] left-[16px] w-[112px] h-[112px] bg-slate-800 rounded-full"></div>
        </div>
        
        <div className="text-center mt-2">
          <span className={`text-3xl font-bold ${getColor()}`}>{percentage}%</span>
          <p className="text-xs text-slate-400 mt-1">Target: {target}%</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="text-center p-2 bg-slate-700 rounded-md">
          <p className="text-xs text-slate-400">Avg. Answer Time</p>
          <p className="text-xl font-semibold">
            {answerTime}s
          </p>
        </div>
        <div className="text-center p-2 bg-slate-700 rounded-md">
          <p className="text-xs text-slate-400">Abandon Rate</p>
          <p className={`text-xl font-semibold ${abandonRate > 5 ? 'text-red-500' : 'text-green-500'}`}>
            {abandonRate}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default ServiceLevelCard;