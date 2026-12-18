'use client';

import React from 'react';

export default function HeavyTextBlock() {
  const items = Array.from({ length: 15000 }, (_, i) => {
    return `Log Entry #${i + 1}: Dynamically loaded heavy text payload verified.`;
  });

  return (
    <div className="mt-4 max-h-64 overflow-y-auto rounded-lg border border-gray-300 bg-gray-50 p-4 text-sm text-gray-800">
      <p className="mb-2 font-semibold text-green-700">
        Heavy Component Loaded ({items.length.toLocaleString()} lines rendered)
      </p>
      <ul className="space-y-1 font-mono text-xs">
        {items.slice(0, 100).map((text, index) => (
          <li key={index}>{text}</li>
        ))}
      </ul>
    </div>
  );
}
