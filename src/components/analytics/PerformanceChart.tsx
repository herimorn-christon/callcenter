import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface PerformanceData {
  name: string;
  calls: number;
  avgHandleTime: number;
  satisfaction: number;
}

interface PerformanceChartProps {
  data: PerformanceData[];
}

const PerformanceChart: React.FC<PerformanceChartProps> = ({ data }) => {
  return (
    <div className="card p-5 h-96">
      <h3 className="text-lg font-medium text-white mb-4">Agent Performance</h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis 
            dataKey="name" 
            tick={{ fill: '#94A3B8' }} 
            axisLine={{ stroke: '#475569' }}
            tickLine={{ stroke: '#475569' }}
          />
          <YAxis 
            yAxisId="left"
            tick={{ fill: '#94A3B8' }} 
            axisLine={{ stroke: '#475569' }}
            tickLine={{ stroke: '#475569' }}
          />
          <YAxis 
            yAxisId="right"
            orientation="right"
            tick={{ fill: '#94A3B8' }} 
            axisLine={{ stroke: '#475569' }}
            tickLine={{ stroke: '#475569' }}
          />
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
          <Legend />
          <Bar 
            yAxisId="left" 
            dataKey="calls" 
            name="Total Calls" 
            fill="#3B82F6" 
            radius={[4, 4, 0, 0]}
          />
          <Bar 
            yAxisId="left" 
            dataKey="avgHandleTime" 
            name="Avg Handle Time (s)" 
            fill="#14B8A6" 
            radius={[4, 4, 0, 0]}
          />
          <Bar 
            yAxisId="right" 
            dataKey="satisfaction" 
            name="Satisfaction (%)" 
            fill="#F97316" 
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceChart;