async function searchBooks() {
  const query = document.getElementById('searchInput').value.trim();
  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = '';

  if (!query) {
    resultsDiv.innerHTML = '<p>Please enter a book title.</p>';
    return;
  }

  const response = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`);
  const data = await response.json();

  if (data.docs.length === 0) {
    resultsDiv.innerHTML = '<p>No results found.</p>';
    return;
  }

  data.docs.slice(0, 10).forEach(book => {
    const title = book.title;
    const author = book.author_name ? book.author_name.join(', ') : 'Unknown';
    const coverId = book.cover_i;
    const coverUrl = coverId
      ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
      : 'https://via.placeholder.com/150x200?text=No+Cover';

    const bookDiv = document.createElement('div');
    bookDiv.className = 'book';
    bookDiv.innerHTML = `
      <img src="${coverUrl}" alt="${title}" />
      <h3>${title}</h3>
      <p>${author}</p>
    `;
    resultsDiv.appendChild(bookDiv);
  });
}
