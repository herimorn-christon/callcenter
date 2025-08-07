import React from 'react';
import { Brain, AlertTriangle, Lightbulb, Sparkles, MessageSquare, PieChart } from 'lucide-react';
import SentimentAnalysis from '../components/ai/SentimentAnalysis';
import { mockAIData } from '../data/mockData';

const AIInsights: React.FC = () => {
  const { sentimentData, predictionData, topics } = mockAIData;
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white flex items-center">
            <Brain className="mr-2 text-blue-500" />
            AI Insights
          </h1>
          <p className="text-slate-400 mt-1">
            AI-powered analytics and predictions to optimize your call center operations
          </p>
        </div>

        <div>
          <button className="btn-primary">
            <Sparkles size={16} className="mr-2" />
            Generate New Insights
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <SentimentAnalysis data={sentimentData} />
        </div>
        
        <div className="card p-5">
          <h3 className="text-lg font-medium text-white mb-4">Call Volume Prediction</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-md bg-slate-750 border border-blue-900/30">
              <div className="flex justify-between items-start">
                <h4 className="font-medium">Tomorrow's Forecast</h4>
                <div className="px-2 py-0.5 rounded-full bg-blue-900/40 text-blue-400 text-xs font-medium">
                  92% confidence
                </div>
              </div>
              
              <div className="mt-4 text-center">
                <p className="text-3xl font-bold text-white">{predictionData.tomorrow.predicted}</p>
                <p className="text-sm text-slate-400">Predicted Calls</p>
              </div>
              
              <div className="mt-3 flex justify-between text-sm">
                <div className="text-center">
                  <p className="font-medium">{predictionData.tomorrow.min}</p>
                  <p className="text-xs text-slate-400">Minimum</p>
                </div>
                <div className="text-center">
                  <p className="font-medium">{predictionData.tomorrow.max}</p>
                  <p className="text-xs text-slate-400">Maximum</p>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-slate-700">
                <h5 className="font-medium mb-2 flex items-center">
                  <Users className="mr-1 text-blue-500" size={16} />
                  Recommended Staffing
                </h5>
                <div className="grid grid-cols-3 gap-2">
                  {predictionData.tomorrow.staffing.map((shift, index) => (
                    <div key={index} className="text-center p-2 rounded-md bg-slate-700">
                      <p className="font-medium">{shift.agents}</p>
                      <p className="text-xs text-slate-400">{shift.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-md bg-slate-750 border border-slate-700">
              <h4 className="font-medium mb-3">Weekly Projection</h4>
              <div className="space-y-3">
                {predictionData.weekly.map((day, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-20 text-sm">{day.day}</div>
                    <div className="flex-1">
                      <div className="h-4 w-full bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600"
                          style={{ width: `${(day.predicted / predictionData.weekly[0].predicted) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="w-16 text-right text-sm">{day.predicted}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="card p-5">
          <h3 className="text-lg font-medium text-white mb-4">Common Call Topics</h3>
          <div className="space-y-3">
            {topics.map((topic, index) => (
              <div key={index} className="relative">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm">{topic.name}</span>
                  <span className="text-sm font-medium">{topic.percentage}%</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${index % 3 === 0 ? 'bg-blue-500' : index % 3 === 1 ? 'bg-teal-500' : 'bg-accent-500'}`}
                    style={{ width: `${topic.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h3 className="text-lg font-medium text-white mb-4 flex items-center">
            <AlertTriangle size={18} className="mr-2 text-yellow-500" />
            Issue Detection
          </h3>
          <div className="space-y-4">
            <div className="p-3 rounded-md bg-yellow-900/20 border border-yellow-800/50">
              <h4 className="font-medium text-yellow-400">Long Wait Times</h4>
              <p className="text-sm text-slate-300 mt-1">
                Detected unusually long wait times in the Technical Support queue.
              </p>
              <div className="mt-2 text-xs text-yellow-500">
                Confidence: 89%
              </div>
            </div>
            
            <div className="p-3 rounded-md bg-red-900/20 border border-red-800/50">
              <h4 className="font-medium text-red-400">Call Abandonment Spike</h4>
              <p className="text-sm text-slate-300 mt-1">
                Abandonment rate increased by 15% in the last hour.
              </p>
              <div className="mt-2 text-xs text-red-500">
                Confidence: 94%
              </div>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="text-lg font-medium text-white mb-4 flex items-center">
            <Lightbulb size={18} className="mr-2 text-yellow-400" />
            Smart Suggestions
          </h3>
          <div className="space-y-4">
            <div className="p-3 rounded-md bg-slate-750 border border-slate-700">
              <div className="flex items-start">
                <div className="p-2 rounded-full bg-blue-900/40 text-blue-400 mr-3">
                  <PieChart size={16} />
                </div>
                <div>
                  <h4 className="font-medium">Optimize Queue Allocation</h4>
                  <p className="text-sm text-slate-400 mt-1">
                    Reassign 3 agents from Billing to Technical Support to reduce wait times.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-3 rounded-md bg-slate-750 border border-slate-700">
              <div className="flex items-start">
                <div className="p-2 rounded-full bg-green-900/40 text-green-400 mr-3">
                  <MessageSquare size={16} />
                </div>
                <div>
                  <h4 className="font-medium">Update Call Scripts</h4>
                  <p className="text-sm text-slate-400 mt-1">
                    Customers frequently ask about the new pricing model. Add this to your scripts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;