import React from 'react';

const ConfidenceBar = ({ confidence }) => {
  const percentage = (confidence * 100).toFixed(1);
  return (
    <div>
      <div className="flex justify-between text-sm text-cyber-blue mb-2">
        <span>Confidence Score</span>
        <span>{percentage}%</span>
      </div>
      <div className="w-full bg-cyber-dark/50 rounded-full h-3 border border-cyber-green/30">
        <div
          className="bg-gradient-to-r from-cyber-blue to-cyber-green h-3 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ConfidenceBar;
