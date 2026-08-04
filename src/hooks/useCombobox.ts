import { useReducer, useEffect, useRef, useId, useCallback, useMemo } from 'react';
import type { UseComboboxProps, UseComboboxReturn } from '../types/types';
import { comboboxReducer, createInitialState } from './reducer';

// Helper function to safely merge consumer handlers with internal handlers
function callAllHandlers(...fns: Array<((...args: any[]) => void) | undefined>) {
  return (...args: any[]) => {
    fns.forEach((fn) => {
      if (fn && typeof fn === 'function') {
        fn(...args);
      }
    });
  };
}

export function useCombobox<T>({
  options: syncOptions = [],
  getOptionLabel,
  getOptionValue,
  onSelect,
  fetchOptions,
  debounceMs = 300,
  controlledInputValue,
  onInputValueChange,
  controlledSelectedItem,
  mode = 'sync',
}: UseComboboxProps<T>): UseComboboxReturn<T> {
  const [state, dispatch] = useReducer(
    comboboxReducer,
    createInitialState(syncOptions)
  ) as [ReturnType<typeof createInitialState<T>>, React.Dispatch<any>];

  const baseId = useId();
  const inputId = `hydra-input-${baseId}`;
  const labelId = `hydra-label-${baseId}`;
  const listboxId = `hydra-listbox-${baseId}`;
  const getOptionId = (index: number) => `hydra-option-${baseId}-${index}`;

  const requestIdRef = useRef<number>(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const inputValue = controlledInputValue !== undefined ? controlledInputValue : state.inputValue;
  const selectedItem = controlledSelectedItem !== undefined ? controlledSelectedItem : state.selectedItem;

  // Client-side synchronous filtering logic
  const filteredOptions = useMemo(() => {
    if (mode === 'async') return state.options;
    if (!inputValue.trim()) return syncOptions;
    return syncOptions.filter((opt) =>
      getOptionLabel(opt).toLowerCase().includes(inputValue.toLowerCase())
    );
  }, [mode, syncOptions, inputValue, getOptionLabel, state.options]);

  const activeOptions = mode === 'async' ? state.options : filteredOptions;

  // Async fetching logic with out-of-order response safety
  useEffect(() => {
    if (mode !== 'async' || !fetchOptions) return;

    const currentRequestId = ++requestIdRef.current;
    dispatch({ type: 'SET_ASYNC_STATE', payload: 'loading' });

    const timer = setTimeout(async () => {
      try {
        const results = await fetchOptions(inputValue);
        if (currentRequestId === requestIdRef.current) {
          dispatch({ type: 'SET_OPTIONS', payload: results });
          dispatch({ type: 'SET_ASYNC_STATE', payload: 'success' });
        }
      } catch (err) {
        if (currentRequestId === requestIdRef.current) {
          dispatch({ type: 'SET_ASYNC_STATE', payload: 'error' });
        }
      }
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [inputValue, mode, fetchOptions, debounceMs]);

  const handleSelect = useCallback(
    (option: T) => {
      dispatch({ type: 'SELECT_OPTION', payload: option });
      const label = getOptionLabel(option);
      if (onInputValueChange) {
        onInputValueChange(label);
      } else {
        dispatch({ type: 'SET_INPUT_VALUE', payload: label });
      }
      if (onSelect) onSelect(option);
    },
    [getOptionLabel, onInputValueChange, onSelect]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!state.isOpen) {
          dispatch({ type: 'SET_IS_OPEN', payload: true });
        } else {
          const nextIndex =
            state.highlightedIndex < activeOptions.length - 1
              ? state.highlightedIndex + 1
              : 0; // Wraps to beginning
          dispatch({ type: 'SET_HIGHLIGHTED_INDEX', payload: nextIndex });
        }
        break;

      case 'ArrowUp':
        e.preventDefault();
        if (!state.isOpen) {
          dispatch({ type: 'SET_IS_OPEN', payload: true });
        } else {
          const prevIndex =
            state.highlightedIndex > 0
              ? state.highlightedIndex - 1
              : activeOptions.length - 1; // Wraps to end
          dispatch({ type: 'SET_HIGHLIGHTED_INDEX', payload: prevIndex });
        }
        break;

      case 'Enter':
        if (state.isOpen && state.highlightedIndex >= 0 && activeOptions[state.highlightedIndex]) {
          e.preventDefault();
          handleSelect(activeOptions[state.highlightedIndex]);
        }
        break;

      case 'Escape':
        if (state.isOpen) {
          e.preventDefault();
          dispatch({ type: 'SET_IS_OPEN', payload: false });
        }
        break;

      case 'Home':
        if (state.isOpen) {
          e.preventDefault();
          dispatch({ type: 'SET_HIGHLIGHTED_INDEX', payload: 0 });
        }
        break;

      case 'End':
        if (state.isOpen) {
          e.preventDefault();
          dispatch({ type: 'SET_HIGHLIGHTED_INDEX', payload: activeOptions.length - 1 });
        }
        break;

      case 'Tab':
        if (state.isOpen && state.highlightedIndex >= 0 && activeOptions[state.highlightedIndex]) {
          handleSelect(activeOptions[state.highlightedIndex]);
        }
        break;

      default:
        break;
    }
  };

  // Prop-Getters
  const getInputProps = (userProps: React.InputHTMLAttributes<HTMLInputElement> = {}) => ({
    ...userProps,
    id: inputId,
    ref: inputRef,
    value: inputValue,
    role: 'combobox',
    'aria-expanded': state.isOpen,
    'aria-autocomplete': 'list' as const,
    'aria-controls': listboxId,
    'aria-activedescendant':
      state.isOpen && state.highlightedIndex >= 0
        ? getOptionId(state.highlightedIndex)
        : undefined,
    onChange: callAllHandlers(userProps.onChange, (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      if (onInputValueChange) onInputValueChange(val);
      else dispatch({ type: 'SET_INPUT_VALUE', payload: val });
    }),
    onFocus: callAllHandlers(userProps.onFocus, () => {
      dispatch({ type: 'SET_IS_OPEN', payload: true });
    }),
    onKeyDown: callAllHandlers(userProps.onKeyDown, handleKeyDown),
  });

  const getOptionProps = (
    index: number,
    option: T,
    userProps: React.LiHTMLAttributes<HTMLLIElement> = {}
  ) => {
    const isSelected = selectedItem ? getOptionValue(selectedItem) === getOptionValue(option) : false;
    const isHighlighted = state.highlightedIndex === index;

    return {
      ...userProps,
      id: getOptionId(index),
      role: 'option',
      'aria-selected': isSelected,
      'data-highlighted': isHighlighted ? 'true' : 'false',
      onClick: callAllHandlers(userProps.onClick, () => {
        handleSelect(option);
      }),
      onMouseEnter: callAllHandlers(userProps.onMouseEnter, () => {
        dispatch({ type: 'SET_HIGHLIGHTED_INDEX', payload: index });
      }),
    };
  };

  const getListProps = (userProps: React.HTMLAttributes<HTMLUListElement> = {}) => ({
    ...userProps,
    id: listboxId,
    role: 'listbox',
    'aria-labelledby': labelId,
  });

  const getLabelProps = (userProps: React.LabelHTMLAttributes<HTMLLabelElement> = {}) => ({
    ...userProps,
    id: labelId,
    htmlFor: inputId,
  });

  const getToggleButtonProps = (userProps: React.ButtonHTMLAttributes<HTMLButtonElement> = {}) => ({
    ...userProps,
    type: 'button' as const,
    tabIndex: -1,
    onClick: callAllHandlers(userProps.onClick, () => {
      dispatch({ type: 'SET_IS_OPEN', payload: !state.isOpen });
      if (!state.isOpen && inputRef.current) {
        inputRef.current.focus();
      }
    }),
  });

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const isLoading = state.asyncState === 'loading';
  const isEmpty = !isLoading && activeOptions.length === 0;

  return {
    isOpen: state.isOpen,
    inputValue,
    highlightedIndex: state.highlightedIndex,
    selectedItem,
    options: activeOptions,
    asyncState: state.asyncState,
    isLoading,
    isEmpty,
    getInputProps,
    getOptionProps,
    getListProps,
    getLabelProps,
    getToggleButtonProps,
    reset,
  };
}