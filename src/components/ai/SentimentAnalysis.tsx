import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

interface SentimentData {
  date: string;
  score: number;
}

interface SentimentAnalysisProps {
  data: SentimentData[];
}

const SentimentAnalysis: React.FC<SentimentAnalysisProps> = ({ data }) => {
  // Calculate average sentiment score
  const avgScore = data.reduce((sum, item) => sum + item.score, 0) / data.length;
  
  // Determine overall sentiment
  const getSentimentLabel = (score: number) => {
    if (score >= 0.7) return 'Very Positive';
    if (score >= 0.3) return 'Positive';
    if (score >= -0.3) return 'Neutral';
    if (score >= -0.7) return 'Negative';
    return 'Very Negative';
  };
  
  // Get color based on sentiment score
  const getSentimentColor = (score: number) => {
    if (score >= 0.7) return 'text-green-500';
    if (score >= 0.3) return 'text-green-400';
    if (score >= -0.3) return 'text-slate-400';
    if (score >= -0.7) return 'text-red-400';
    return 'text-red-500';
  };

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-medium text-white">Customer Sentiment Analysis</h3>
          <p className="text-sm text-slate-400 mt-1">
            AI-powered analysis of customer emotions during calls
          </p>
        </div>
        
        <div className="text-right">
          <p className="text-sm text-slate-400">Average Sentiment</p>
          <p className={`text-xl font-semibold ${getSentimentColor(avgScore)}`}>
            {getSentimentLabel(avgScore)}
          </p>
          <p className={`text-sm ${getSentimentColor(avgScore)}`}>
            {avgScore.toFixed(2)} / 1.0
          </p>
        </div>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              dataKey="date" 
              tick={{ fill: '#94A3B8' }}
              axisLine={{ stroke: '#475569' }}
              tickLine={{ stroke: '#475569' }}
            />
            <YAxis 
              domain={[-1, 1]} 
              ticks={[-1, -0.5, 0, 0.5, 1]}
              tick={{ fill: '#94A3B8' }}
              axisLine={{ stroke: '#475569' }}
              tickLine={{ stroke: '#475569' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1E293B', 
                border: 'none',
                borderRadius: '0.375rem',
                color: '#F8FAFC'
              }}
              formatter={(value: number) => [
                `${value.toFixed(2)} (${getSentimentLabel(value)})`,
                'Sentiment Score'
              ]}
              labelStyle={{ color: '#CBD5E1' }}
            />
            <ReferenceLine y={0} stroke="#475569" />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#3B82F6"
              strokeWidth={2}
              dot={{ r: 4, strokeWidth: 2 }}
              activeDot={{ r: 6, strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="grid grid-cols-4 gap-2 mt-4 text-center">
        {[
          { label: 'Very Negative', value: -0.85, color: 'bg-red-500' },
          { label: 'Negative', value: -0.5, color: 'bg-red-400' },
          { label: 'Neutral', value: 0, color: 'bg-slate-400' },
          { label: 'Positive', value: 0.5, color: 'bg-green-400' },
          { label: 'Very Positive', value: 0.85, color: 'bg-green-500' },
        ].map((item, index) => (
          <div key={index} className="p-2 rounded-md bg-slate-700">
            <div className={`w-4 h-4 rounded-full ${item.color} mx-auto mb-1`}></div>
            <p className="text-xs text-slate-300">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SentimentAnalysis;