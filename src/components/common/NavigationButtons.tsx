import React from 'react';

interface NavigationButtonsProps {
  onBack?: () => void;
  onNext?: () => void;
  nextDisabled?: boolean;
  nextLabel?: string;
}

export const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  onBack,
  onNext,
  nextDisabled = false,
  nextLabel = 'Next'
}) => (
  <div className="flex justify-between mt-8">
    {onBack ? (
      <button onClick={onBack} className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
        Back
      </button>
    ) : <div />}
    {onNext && (
      <button
        onClick={onNext}
        disabled={nextDisabled}
        className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {nextLabel}
      </button>
    )}
  </div>
);
