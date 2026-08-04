
import type { ComboboxState, ComboboxAction } from '../types/types';
export function createInitialState<T>(initialOptions: T[] = []): ComboboxState<T> {
  return {
    inputValue: '',
    selectedItem: null,
    highlightedIndex: -1,
    isOpen: false,
    asyncState: 'idle',
    options: initialOptions,
  };
}

export function comboboxReducer<T>(state: ComboboxState<T>, action: ComboboxAction<T>): ComboboxState<T> {
  switch (action.type) {
    case 'SET_INPUT_VALUE':
      return {
        ...state,
        inputValue: action.payload,
        isOpen: true,
        highlightedIndex: state.options.length > 0 ? 0 : -1,
      };
    case 'SET_HIGHLIGHTED_INDEX':
      return {
        ...state,
        highlightedIndex: action.payload,
      };
    case 'SET_IS_OPEN':
      return {
        ...state,
        isOpen: action.payload,
        highlightedIndex: action.payload ? (state.options.length > 0 ? 0 : -1) : -1,
      };
    case 'SET_SELECTED_ITEM':
      return {
        ...state,
        selectedItem: action.payload,
      };
    case 'SET_OPTIONS':
      return {
        ...state,
        options: action.payload,
        highlightedIndex: action.payload.length > 0 ? 0 : -1,
      };
    case 'SET_ASYNC_STATE':
      return {
        ...state,
        asyncState: action.payload,
      };
    case 'SELECT_OPTION':
      return {
        ...state,
        selectedItem: action.payload,
        isOpen: false,
        highlightedIndex: -1,
      };
    case 'RESET':
      return {
        ...state,
        inputValue: '',
        selectedItem: null,
        isOpen: false,
        highlightedIndex: -1,
        asyncState: 'idle',
      };
    default:
      return state;
  }
}