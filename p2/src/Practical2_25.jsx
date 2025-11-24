<title>In a library system, display available book titles from an array using map() and
assign unique keys.</title>

const Practical2_25 = () => {
  // Book list with quantity
  const books = [
    { id: 1, title: 'The Great Gatsby', quantity: 2 },
    { id: 2, title: 'To Kill a Mockingbird', quantity: 0 },
    { id: 3, title: '1984', quantity: 5 },
    { id: 4, title: 'Pride and Prejudice', quantity: 0 },
    { id: 5, title: 'The Alchemist', quantity: 3 }
  ];

  return (
    <div>
      <h2>
        Library Books Availability
      </h2>

      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} -{' '}
            {book.quantity > 0 ? (
              <span style={{ color: 'green' }}>Available</span>
            ) : (
              <span style={{ color: 'red' }}>Not Available</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Practical2_25;
