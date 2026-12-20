import React from 'react';
import { useTranslation } from 'react-i18next';

const ReportsPage: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-[#fdf6f0] flex items-center justify-center p-6">
      <div className="text-center text-[#6d4c41]">
        <h1 className="text-2xl font-serif font-bold mb-2">{t('manager.reports.title')}</h1>
        <p className="text-sm">{t('manager.reports.message')}</p>
      </div>
    </div>
  );
};

export default ReportsPage;
