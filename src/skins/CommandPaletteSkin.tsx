import React from 'react';
import { useCombobox } from '../hooks/useCombobox';
import { fetchMockBooks } from '../data/mockDataSource';
import type { BookOption } from '../data/mockDataSource';

export const CommandPaletteSkin: React.FC = () => {
  const {
    isOpen,
    isLoading,
    isEmpty,
    options: fetchedBooks,
    getInputProps,
    getOptionProps,
    getListProps,
    getLabelProps,
    selectedItem,
  } = useCombobox<BookOption>({
    fetchOptions: fetchMockBooks,
    getOptionLabel: (opt) => opt.title,
    getOptionValue: (opt) => opt.id,
    mode: 'async',
  });

  return (
    <div className="palette-container">
      <div className="palette-header">
        <label {...getLabelProps({ className: 'palette-label' })}>⌘K Library Search (Async)</label>
        <span className="palette-badge">Async Stream</span>
      </div>

      <div className="palette-search-box">
        <span className="palette-search-icon">📚</span>
        <input
          {...getInputProps({
            placeholder: 'Type book title, author, or genre...',
            className: 'palette-input',
          })}
        />
        {isLoading && <div className="palette-spinner" />}
      </div>

      {isOpen && (
        <div className="palette-popover">
          {isEmpty && <div className="palette-empty">No books found in server registry</div>}
          <ul {...getListProps({ className: 'palette-grid' })}>
            {fetchedBooks.map((book, index) => {
              const optionProps = getOptionProps(index, book, {
                className: 'palette-card',
              });
              return (
                <li key={book.id} {...optionProps}>
                  <div className="palette-avatar">📖</div>
                  <div className="palette-card-content">
                    <span className="palette-card-title">{book.title}</span>
                    <span className="palette-card-role">{book.author} • {book.genre}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {selectedItem && (
        <div className="palette-footer">
          Active Book Selection: <code>{selectedItem.id}</code> - {selectedItem.title} ({selectedItem.year})
        </div>
      )}
    </div>
  );
};