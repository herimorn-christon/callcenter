import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface CallData {
  time: string;
  actual: number;
  predicted?: number;
}

interface CallVolumeChartProps {
  data: CallData[];
}

const CallVolumeChart: React.FC<CallVolumeChartProps> = ({ data }) => {
  return (
    <div className="card p-5 h-80">
      <h3 className="text-lg font-medium text-white mb-4">Call Volume</h3>
      <ResponsiveContainer width="100%" height="85%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1} />
            </linearGradient>
            <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="time" 
            tick={{ fill: '#94A3B8' }} 
            axisLine={{ stroke: '#475569' }}
            tickLine={{ stroke: '#475569' }}
          />
          <YAxis 
            tick={{ fill: '#94A3B8' }} 
            axisLine={{ stroke: '#475569' }}
            tickLine={{ stroke: '#475569' }}
          />
          <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1E293B', 
              border: 'none',
              borderRadius: '0.375rem',
              color: '#F8FAFC',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }}
            itemStyle={{ color: '#F8FAFC' }}
            labelStyle={{ color: '#CBD5E1', fontWeight: 600, marginBottom: '0.5rem' }}
          />
          <Legend
            wrapperStyle={{ color: '#CBD5E1', paddingTop: '1rem' }}
          />
          <Area 
            type="monotone" 
            dataKey="actual" 
            stroke="#3B82F6" 
            fillOpacity={1}
            fill="url(#colorActual)" 
            name="Actual Calls"
          />
          <Area 
            type="monotone" 
            dataKey="predicted" 
            stroke="#14B8A6" 
            fillOpacity={1}
            fill="url(#colorPredicted)" 
            name="Predicted Calls"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CallVolumeChart;