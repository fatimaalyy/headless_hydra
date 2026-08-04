
import React from 'react';
import { useCombobox } from '../hooks/useCombobox';
import type { BookOption } from '../data/mockDataSource';

interface MinimalSkinProps {
  options: BookOption[];
}

export const MinimalSkin: React.FC<MinimalSkinProps> = ({ options }) => {
  const {
    isOpen,
    isLoading,
    isEmpty,
    options: filteredOptions,
    getInputProps,
    getOptionProps,
    getListProps,
    getLabelProps,
    getToggleButtonProps,
    selectedItem,
  } = useCombobox<BookOption>({
    options,
    getOptionLabel: (opt) => opt.title,
    getOptionValue: (opt) => opt.id,
    mode: 'sync',
  });

  return (
    <div className="minimal-container">
      <label {...getLabelProps({ className: 'minimal-label' })}>Select Book (Sync)</label>
      <div className="minimal-input-wrapper">
        <input
          {...getInputProps({
            placeholder: 'Search 600+ books by title or author...',
            className: 'minimal-input',
          })}
        />
        <button {...getToggleButtonProps({ className: 'minimal-toggle' })}>
          {isOpen ? '▲' : '▼'}
        </button>
      </div>

      {isOpen && (
        <ul {...getListProps({ className: 'minimal-listbox' })}>
          {isLoading && <li className="minimal-status">Loading library...</li>}
          {isEmpty && <li className="minimal-status">No books found</li>}
          {!isLoading &&
            filteredOptions.map((book, index) => {
              const optionProps = getOptionProps(index, book, {
                className: 'minimal-option',
              });
              return (
                <li key={book.id} {...optionProps}>
                  <div className="minimal-option-title">{book.title}</div>
                  <div className="minimal-option-sub">By {book.author} • {book.genre}</div>
                </li>
              );
            })}
        </ul>
      )}
      {selectedItem && (
        <p className="minimal-selection-text">
          📖 Selected: <strong>{selectedItem.title}</strong> by {selectedItem.author} ({selectedItem.year})
        </p>
      )}
    </div>
  );
};