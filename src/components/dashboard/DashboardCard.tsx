import React, { ReactNode } from 'react';

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: number;
  trendLabel?: string;
  className?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  value,
  icon,
  trend,
  trendLabel,
  className = '',
}) => {
  return (
    <div className={`card p-5 ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm text-slate-400 mb-1">{title}</h3>
          <p className="text-2xl font-semibold text-white">{value}</p>
          
          {trend !== undefined && (
            <div className="flex items-center mt-2">
              {trend > 0 ? (
                <span className="text-green-500 flex items-center text-xs">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                  {trend}% {trendLabel || 'increase'}
                </span>
              ) : (
                <span className="text-red-500 flex items-center text-xs">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                  {Math.abs(trend)}% {trendLabel || 'decrease'}
                </span>
              )}
            </div>
          )}
        </div>
        <div className="p-2 rounded-md bg-slate-700 text-blue-500">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;