import { useState } from 'react'
import { Search } from 'lucide-react'
import { renderStars } from '../../utils/helpers'
import { bookCards } from '../../data/book-cards'
import './Books.css'

const genres = [
    'Adventure',
    'Biography',
    'Classics',
    'Crime',
    'Fantasy',
    'Fiction',
    'Gothic',
    'Horror',
    'Mystery',
    'Non-fiction',
    'Poetry',
    'Romance',
    'Thriller'
]

function Books() {
    // Mostrar generos disponiveis e selecionados
    const [showAllGenres, setShowAllGenres] = useState(false)
    const [selectedGenres, setSelectedGenres] = useState([])

    // Ordernar os generos selecionados/não selecionados por ordem alfabetica
    const sortedSelected = [...genres].filter(genre => selectedGenres.includes(genre)).sort((a, b) => a.localeCompare(b))
    const sortedUnselected = [...genres].filter(genre => !selectedGenres.includes(genre)).sort((a, b) => a.localeCompare(b))
    const orderedGenres = [...sortedSelected, ...sortedUnselected]

    // Definir quantos generos não selecionados serão exibidos junto dos generos selecionados quando o site estiver exibindo só uma parte deles
    const visibleUnselected = sortedUnselected.slice(0, 3)
    const visibleGenres = [...sortedSelected, ...visibleUnselected]
    const displayedGenres = showAllGenres 
    ? orderedGenres 
    : visibleGenres

    // Permitir que o usuario filtre, orderne e pesquise os livros
    const [sortOption, setSortOption] = useState('popular')
    const filteredBooks = selectedGenres.length === 0
    ? bookCards 
    : bookCards.filter(book => book.genres.some(genre => selectedGenres.includes(genre)))
    const [searchTerm, setSearchTerm] = useState('')
    const normalizedSearch = searchTerm.toLowerCase().trim()
    const searchedBooks = filteredBooks.filter(book => (book.title.toLowerCase().includes(normalizedSearch) || book.author.toLowerCase().includes(normalizedSearch)))
    const sortedBooks = sortBooks(searchedBooks)
    
    // Permitir a seleção dos generos
    function handleGenreClick(genre) {
        if (selectedGenres.includes(genre)) {
            setSelectedGenres(selectedGenres.filter(item => item !== genre))
        } 
        else {
            setSelectedGenres([...selectedGenres, genre])
        }
        return
    }

    // Filtrar, ordernar e buscar os livros 
    function sortBooks(books) {
        return [...books].sort((a, b) => {
            const matchesA = a.genres.filter(genre => selectedGenres.includes(genre)).length
            const matchesB = b.genres.filter(genre => selectedGenres.includes(genre)).length
             
            if (matchesA !== matchesB) {
                return matchesB - matchesA
            }
            
            if (sortOption === 'highest-rated') {
                return b.rating - a.rating
            }

            if (sortOption === 'alphabetical') {
                return a.title.localeCompare(b.title)
            }

            if (sortOption === 'popular') {
                return b.view - a.view
            }

            if (sortOption === 'recently-added') {
                return b.addedAt.localeCompare(a.addedAt)
            }
        })
    }

    return (
        <main>
            <section className='books-heading'>
                <h1>Explore books</h1>
                <p>Look through our catalog and find a book that catches your attention</p>
            </section>
            <section className='books-search'>
                <form className='books-form'>
                    <Search className='books-search-icon' />
                    <input type="text" name='search' placeholder='Search for a book or an author...' onChange={(event) => setSearchTerm(event.target.value)} value={searchTerm}/>
                </form>
            </section>
            <section className='books-catalog'>
                <div className='books-catalog-toolbar'>
                        <div className='books-filters'>
                            <button className={selectedGenres.length === 0 ? 'selected-button filter-buttons' : 'filter-buttons'} onClick={() => setSelectedGenres([])}>All books</button>
                            {displayedGenres.map(genre => (
                                <button key={genre} className={selectedGenres.includes(genre) ? 'selected-button filter-buttons' : 'filter-buttons'} onClick={() => handleGenreClick(genre)}>{genre}</button>
                            ))}
                            <button className='filter-buttons' onClick={() => setShowAllGenres(!showAllGenres)}>{showAllGenres ? 'Less' : 'More'}</button>   
                        </div>
                    <div className='books-sort'>
                        <select className='sort-select' onChange={(event) => setSortOption(event.target.value)} value={sortOption}>
                            <option value="popular">Popular</option>
                            <option value="highest-rated">Highest rated</option>
                            <option value="recently-added">Recently added</option>
                            <option value="alphabetical">Alphabetical</option>
                        </select>
                    </div>
                </div>
                <div className='books-grid'>
                    {sortedBooks.length > 0
                    ? sortedBooks.map(book => (
                        <article key={book.id}>                        
                            <div className='book-cover' style={{ '--cover-color': book.coverColor }}>
                                <div className='book-cover-top'>
                                    {book.genres.map(genre => (
                                        <span key={genre}>{genre}</span>
                                    ))}    
                                </div>
                                <div className="book-cover-bottom">
                                    <h3>{book.title}</h3>
                                    <p>{book.author}</p>
                                    <p>{renderStars(book.rating)}</p>
                                </div>
                            </div>
                        </article>
                    ))
                    : <p className='no-books-found'>No books found</p>
                    }                        
                </div>
            </section>
        </main>
    )
}

export default Books