import { Clock } from 'lucide-react';
import { useWizard } from '../../context/WizardContext';

export const TimeTracker = () => {
  const { elapsedTime, startTime } = useWizard();

  if (!startTime) return null;

  const minutes = Math.floor(elapsedTime / 60);
  const seconds = elapsedTime % 60;

  const isUnder90 = elapsedTime < 90;

  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200">
      <Clock className={`w-4 h-4 ${isUnder90 ? 'text-green-600' : 'text-amber-600'}`} />
      <div className="text-sm">
        <span className="text-gray-600">Time: </span>
        <span className={`font-semibold ${isUnder90 ? 'text-green-600' : 'text-amber-600'}`}>
          {minutes}:{seconds.toString().padStart(2, '0')}
        </span>
      </div>
      {isUnder90 && (
        <span className="text-xs text-green-600 ml-1">✓ On track</span>
      )}
    </div>
  );
};
