import React, { createContext, useContext, useMemo, useState } from 'react';
import { teamsData } from '../data/basketballData';
import { getUniqueCategoryGenderOptions } from '../utils/basketball';

interface FilterContextValue {
  selectedCategoryGender: string;
  setSelectedCategoryGender: (value: string) => void;
  categoryGenderOptions: Array<{ key: string; label: string }>;
  selectedLabel: string;
}

const FilterContext = createContext<FilterContextValue | undefined>(undefined);

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [selectedCategoryGender, setSelectedCategoryGender] = useState<string>('all');

  const categoryGenderOptions = useMemo(
    () => getUniqueCategoryGenderOptions(teamsData),
    []
  );

  const selectedLabel = useMemo(() => {
    if (selectedCategoryGender === 'all') return 'Todos los Equipos';
    const found = categoryGenderOptions.find((o) => o.key === selectedCategoryGender);
    return found ? found.label : 'Todos los Equipos';
  }, [selectedCategoryGender, categoryGenderOptions]);

  const value = useMemo(
    () => ({
      selectedCategoryGender,
      setSelectedCategoryGender,
      categoryGenderOptions,
      selectedLabel,
    }),
    [selectedCategoryGender, categoryGenderOptions, selectedLabel]
  );

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

export function useFilter(): FilterContextValue {
  const ctx = useContext(FilterContext);
  if (!ctx) {
    throw new Error('useFilter must be used within a FilterProvider');
  }
  return ctx;
}
