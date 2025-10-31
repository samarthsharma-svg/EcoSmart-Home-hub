
import React from 'react';

const DeviceIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
    <path d="M12 1v6" />
    <path d="M7 1v2" />
    <path d="M17 1v2" />
  </svg>
);

export default DeviceIcon;
