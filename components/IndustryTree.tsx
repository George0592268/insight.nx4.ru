import React from 'react';
import { Check, ChevronRight } from 'lucide-react';

interface IndustryTreeProps {
  selected: string[];
  onChange: (selected: string[]) => void;
}

const INDUSTRIES = {
  "Финтех": ["Платежи", "Личные финансы", "Блокчейн", "Страхование"],
  "Здоровье": ["Телемедицина", "Биотех", "Психология", "Фитнес"],
  "SaaS": ["B2B Инструменты", "Маркетинг", "Инструменты разработчика", "HR Технологии"],
  "E-commerce": ["Маркетплейсы", "DTC Бренды", "Логистика", "Социальная коммерция"],
  "Образование": ["LMS", "EdTech", "Коучинг", "Навыки и тренинги"]
};

const IndustryTree: React.FC<IndustryTreeProps> = ({ selected, onChange }) => {
  const toggleSelection = (item: string) => {
    if (selected.includes(item)) {
      onChange(selected.filter((i) => i !== item));
    } else {
      onChange([...selected, item]);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Выберите отрасли</h3>
      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
        {Object.entries(INDUSTRIES).map(([category, subItems]) => (
          <div key={category} className="group">
            <div className="mb-1 flex items-center gap-2 text-slate-800 font-medium text-sm">
              <ChevronRight className="w-4 h-4 text-slate-400" />
              {category}
            </div>
            <div className="ml-6 space-y-1 border-l-2 border-slate-100 pl-3">
              {subItems.map((item) => {
                const isSelected = selected.includes(item);
                return (
                  <button
                    key={item}
                    onClick={() => toggleSelection(item)}
                    className={`flex items-center w-full text-left text-sm py-1.5 px-2 rounded-md transition-all duration-200 ${
                      isSelected
                        ? "bg-blue-100 text-blue-700 font-medium"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <div className={`w-4 h-4 mr-2 rounded border flex items-center justify-center transition-colors ${
                      isSelected ? "bg-blue-600 border-blue-600" : "border-slate-300 bg-white"
                    }`}>
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </div>
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IndustryTree;