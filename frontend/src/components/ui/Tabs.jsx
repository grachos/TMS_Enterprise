import { useState } from 'react';

export function Tabs({ tabs, defaultTab, onChange, variant = 'underline' }) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const handleChange = (tabId) => {
    setActiveTab(tabId);
    onChange?.(tabId);
  };

  const variantStyles = {
    underline: {
      container: 'border-b border-surface-200 dark:border-surface-700',
      tab: (active) =>
        `px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
          active
            ? 'border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400'
            : 'border-transparent text-surface-500 hover:text-surface-700 dark:hover:text-surface-300'
        }`,
    },
    pills: {
      container: 'flex gap-1 p-1 bg-surface-100 dark:bg-surface-800 rounded-xl',
      tab: (active) =>
        `px-4 py-2 text-sm font-medium rounded-lg transition-all ${
          active
            ? 'bg-white text-surface-900 shadow-sm dark:bg-surface-700 dark:text-surface-100'
            : 'text-surface-500 hover:text-surface-700 dark:hover:text-surface-300'
        }`,
    },
    buttons: {
      container: 'flex gap-2',
      tab: (active) =>
        `btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`,
    },
  };

  const styles = variantStyles[variant] || variantStyles.underline;

  return (
    <div>
      <div className={styles.container}>
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleChange(tab.id)}
              className={styles.tab(activeTab === tab.id)}
              disabled={tab.disabled}
            >
              <div className="flex items-center gap-2">
                {tab.icon && <tab.icon className="h-4 w-4" />}
                {tab.label}
                {tab.count !== undefined && (
                  <span className="ml-1 rounded-full bg-surface-200 px-2 py-0.5 text-xs dark:bg-surface-600">
                    {tab.count}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4">
        {tabs.find((t) => t.id === activeTab)?.content}
      </div>
    </div>
  );
}
