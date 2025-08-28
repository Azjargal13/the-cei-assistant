
import React from 'react';
import { Phase, PhaseDataItem } from '../types';
import { PHASE_DATA } from '../constants';
import ChatAssistant from './ChatAssistant';

interface ResultsProps {
  phase: Phase;
  onRestart: () => void;
}

const PhaseDetailCard: React.FC<{ data: PhaseDataItem, color: string }> = ({ data, color }) => (
    <div className="bg-white p-4 rounded-lg border border-gray-200 h-full">
        <div className="flex items-center mb-2">
            <data.icon className={`w-6 h-6 mr-2 ${color}`} />
            <h4 className="text-md font-semibold text-gray-700">{data.title}</h4>
        </div>
        <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
            {data.items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
    </div>
);


const Results: React.FC<ResultsProps> = ({ phase, onRestart }) => {
  const data = PHASE_DATA[phase];
  const Icon = data.icon;

  return (
    <div className="space-y-8">
        <div className={`p-8 rounded-xl border ${data.accentColor.replace('bg-', 'border-').replace('-100', '-200')} ${data.accentColor}`}>
            <div className="flex flex-col md:flex-row items-center gap-6">
                <Icon className={`w-20 h-20 ${data.color}`} />
                <div>
                    <h2 className={`text-sm font-bold uppercase ${data.color}`}>Your Current Phase</h2>
                    <h3 className={`text-4xl font-bold text-gray-800`}>{phase}</h3>
                    <p className="text-lg text-gray-600 mt-1">{data.description}</p>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.values(data.details).map((detail) => (
                <PhaseDetailCard key={detail.title} data={detail} color={data.color} />
            ))}
        </div>
        
        <ChatAssistant phase={phase} />

        <div className="text-center pt-8">
            <button
                onClick={onRestart}
                className="bg-gray-700 text-white font-bold py-2 px-6 rounded-full hover:bg-gray-800 transition-colors"
            >
                Start Over
            </button>
        </div>
    </div>
  );
};

export default Results;
