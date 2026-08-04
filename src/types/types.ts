
import React from 'react';

export type AsyncState = 'idle' | 'loading' | 'success' | 'error';

export interface ComboboxState<T> {
  inputValue: string;
  selectedItem: T | null;
  highlightedIndex: number;
  isOpen: boolean;
  asyncState: AsyncState;
  options: T[];
}

export type ComboboxAction<T> =
  | { type: 'SET_INPUT_VALUE'; payload: string }
  | { type: 'SET_HIGHLIGHTED_INDEX'; payload: number }
  | { type: 'SET_IS_OPEN'; payload: boolean }
  | { type: 'SET_SELECTED_ITEM'; payload: T | null }
  | { type: 'SET_OPTIONS'; payload: T[] }
  | { type: 'SET_ASYNC_STATE'; payload: AsyncState }
  | { type: 'SELECT_OPTION'; payload: T }
  | { type: 'RESET' };

export interface UseComboboxProps<T> {
  options?: T[];
  getOptionLabel: (option: T) => string;
  getOptionValue: (option: T) => string | number;
  onSelect?: (option: T | null) => void;
  fetchOptions?: (query: string) => Promise<T[]>;
  debounceMs?: number;
  controlledInputValue?: string;
  onInputValueChange?: (value: string) => void;
  controlledSelectedItem?: T | null;
  mode?: 'sync' | 'async';
}

export interface PropGetterProps {
  [key: string]: any;
}

export interface UseComboboxReturn<T> {
  isOpen: boolean;
  inputValue: string;
  highlightedIndex: number;
  selectedItem: T | null;
  options: T[];
  asyncState: AsyncState;
  isLoading: boolean;
  isEmpty: boolean;
  getInputProps: (userProps?: React.InputHTMLAttributes<HTMLInputElement>) => React.InputHTMLAttributes<HTMLInputElement>;
  getOptionProps: (index: number, option: T, userProps?: React.LiHTMLAttributes<HTMLLIElement>) => React.LiHTMLAttributes<HTMLLIElement>;
  getListProps: (userProps?: React.HTMLAttributes<HTMLUListElement>) => React.HTMLAttributes<HTMLUListElement>;
  getLabelProps: (userProps?: React.LabelHTMLAttributes<HTMLLabelElement>) => React.LabelHTMLAttributes<HTMLLabelElement>;
  getToggleButtonProps: (userProps?: React.ButtonHTMLAttributes<HTMLButtonElement>) => React.ButtonHTMLAttributes<HTMLButtonElement>;
  reset: () => void;
}