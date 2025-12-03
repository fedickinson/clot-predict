import { Eye, EyeOff } from 'lucide-react';
import { useWizard } from '../../context/WizardContext';

export const QuickViewToggle = () => {
  const { viewMode, setViewMode } = useWizard();

  return (
    <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg border border-gray-200 shadow-sm">
      <div className="flex items-center gap-2">
        {viewMode === 'quick' ? (
          <Eye className="w-4 h-4 text-blue-600" />
        ) : (
          <EyeOff className="w-4 h-4 text-gray-600" />
        )}
        <span className="text-sm font-medium text-gray-700">View Mode:</span>
      </div>

      <div className="flex bg-gray-100 rounded-md p-1">
        <button
          onClick={() => setViewMode('quick')}
          className={`px-4 py-1.5 text-sm font-medium rounded transition-colors ${
            viewMode === 'quick'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Quick View
        </button>
        <button
          onClick={() => setViewMode('detailed')}
          className={`px-4 py-1.5 text-sm font-medium rounded transition-colors ${
            viewMode === 'detailed'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Detailed View
        </button>
      </div>

      <div className="text-xs text-gray-500">
        {viewMode === 'quick' ? (
          <span>Essential information only</span>
        ) : (
          <span>Full analysis and details</span>
        )}
      </div>
    </div>
  );
};
