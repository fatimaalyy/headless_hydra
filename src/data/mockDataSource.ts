
export interface BookOption {
  id: string;
  title: string;
  author: string;
  genre: string;
  year: number;
}

// 25 Real Famous Books & Authors
const REAL_BOOKS: Omit<BookOption, 'id'>[] = [
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', genre: 'Classic Fiction', year: 1960 },
  { title: '1984', author: 'George Orwell', genre: 'Dystopian', year: 1949 },
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Classic Fiction', year: 1925 },
  { title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Romance / Classic', year: 1813 },
  { title: 'The Catcher in the Rye', author: 'J.D. Salinger', genre: 'Literary Fiction', year: 1951 },
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy', year: 1937 },
  { title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', genre: 'Fantasy', year: 1997 },
  { title: 'Fahrenheit 451', author: 'Ray Bradbury', genre: 'Dystopian', year: 1953 },
  { title: 'To the Lighthouse', author: 'Virginia Woolf', genre: 'Modernist Fiction', year: 1927 },
  { title: 'Brave New World', author: 'Aldous Huxley', genre: 'Sci-Fi / Dystopian', year: 1932 },
  { title: 'Crime and Punishment', author: 'Fyodor Dostoevsky', genre: 'Psychological Fiction', year: 1866 },
  { title: 'The Alchemist', author: 'Paulo Coelho', genre: 'Philosophical Fiction', year: 1988 },
  { title: 'Clean Code', author: 'Robert C. Martin', genre: 'Software Engineering', year: 2008 },
  { title: 'Design Patterns', author: 'Erich Gamma et al.', genre: 'Software Engineering', year: 1994 },
  { title: 'You Don\'t Know JS', author: 'Kyle Simpson', genre: 'JavaScript Technology', year: 2014 },
  { title: 'The Pragmatic Programmer', author: 'Andrew Hunt & David Thomas', genre: 'Software Engineering', year: 1999 },
  { title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Help', year: 2018 },
  { title: 'Dune', author: 'Frank Herbert', genre: 'Sci-Fi', year: 1965 },
  { title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', genre: 'Non-Fiction / History', year: 2011 },
  { title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', genre: 'Epic Fantasy', year: 1954 },
  { title: 'Frankenstein', author: 'Mary Shelley', genre: 'Gothic Horror', year: 1818 },
  { title: 'The Shining', author: 'Stephen King', genre: 'Horror', year: 1977 },
  { title: 'Refactoring', author: 'Martin Fowler', genre: 'Software Engineering', year: 1999 },
  { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', genre: 'Psychology', year: 2011 },
  { title: 'The Art of Computer Programming', author: 'Donald Knuth', genre: 'Computer Science', year: 1968 },
];

// Generate 600+ records for large option-set performance benchmarking
export const MOCK_BOOKS: BookOption[] = Array.from({ length: 600 }, (_, i) => {
  const baseBook = REAL_BOOKS[i % REAL_BOOKS.length];
  const isDuplicate = i >= REAL_BOOKS.length;

  return {
    id: `book_${i + 1}`,
    title: isDuplicate ? `${baseBook.title} (Vol. ${Math.floor(i / REAL_BOOKS.length) + 1})` : baseBook.title,
    author: baseBook.author,
    genre: baseBook.genre,
    year: baseBook.year + (isDuplicate ? Math.floor(i / REAL_BOOKS.length) : 0),
  };
});

export function fetchMockBooks(query: string): Promise<BookOption[]> {
  const randomDelay = Math.floor(Math.random() * 350) + 150; // 150ms - 500ms delay
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!query.trim()) {
        resolve(MOCK_BOOKS.slice(0, 15));
      } else {
        const filtered = MOCK_BOOKS.filter(
          (b) =>
            b.title.toLowerCase().includes(query.toLowerCase()) ||
            b.author.toLowerCase().includes(query.toLowerCase()) ||
            b.genre.toLowerCase().includes(query.toLowerCase())
        );
        resolve(filtered.slice(0, 30));
      }
    }, randomDelay);
  });
}