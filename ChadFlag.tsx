import React from 'react';

const ChadFlag: React.FC<{ className?: string }> = ({ className = "w-12 h-8" }) => {
  return (
    <svg 
      viewBox="0 0 60 40" 
      className={className}
      aria-label="Drapeau du Tchad"
    >
      {/* Blue stripe */}
      <rect x="0" y="0" width="20" height="40" fill="#002664" />
      {/* Yellow stripe */}
      <rect x="20" y="0" width="20" height="40" fill="#FECB00" />
      {/* Red stripe */}
      <rect x="40" y="0" width="20" height="40" fill="#C60C30" />
    </svg>
  );
};

export default ChadFlag;
