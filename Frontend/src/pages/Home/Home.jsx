import { useState } from 'react'
import './Home.css'

const reviews = [
    {
        book: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        username: 'reader01',
        rating: 4.5,
        comment: 'A beautiful exploration of ambition, love and the American Dream.'
    },
    {
        book: '1984',
        author: 'George Orwell',
        username: 'reader02',
        rating: 5,
        comment: 'A thought-provoking story that stays with you long after reading.'
    }
]

function renderStars(rating) {
    const fullStars = '★'.repeat(Math.floor(rating))
    const halfStar = '½'.repeat((rating) % 1 === 0.5 ? 1 : 0)
    const stars = `${fullStars}${halfStar}`
    return stars
}

function Home() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [previousIndex, setPreviousIndex] = useState(0)
    const [direction, setDirection] = useState(1)
    const [isAnimating, setIsAnimating] = useState(false)
    const currentReview = reviews[currentIndex]
    const oldReview = reviews[previousIndex]
    
    function nextReview() {
        setDirection(1)
        setPreviousIndex(currentIndex)
        setIsAnimating(true)
        setCurrentIndex((currentIndex + 1) % reviews.length)
    }

    function previousReview() {
        setDirection(-1)
        setPreviousIndex(currentIndex)
        setIsAnimating(true)
        setCurrentIndex((currentIndex - 1 + reviews.length) % reviews.length)
    }

    return (
        <main>
            <section className='hero'>
                <h1>Your journey begins here</h1>
                <p>Discover books, track your reading journey and share your thoughts.</p>
                <a href="#discover-books">Explore books</a>
            </section>
            <section className='discover-books' id='discover-books'>
                <h2>Popular this week</h2>
                <div className='books-container'>
                    <article className='book-card'>
                        <div className="book-cover brown">
                            <h3>The Great Gatsby</h3>
                            <p>F. Scott Fitzgerald</p>
                        </div>
                    </article>
                    <article className='book-card'>
                        <div className="book-cover blue">
                            <h3>1984</h3>
                            <p>George Orwell</p>
                        </div>
                    </article>
                    <article className='book-card'>
                        <div className="book-cover beige">
                            <h3>Pride and Prejudice</h3>
                            <p>Jane Austen</p>
                        </div>
                    </article>
                </div>
            </section>
            <section className='recently-reviewed'>
                <h2>Recently reviewed</h2>
                <div className='reviews-container'>
                    <button className='reviews-button' onClick={previousReview} disabled={isAnimating} aria-label='Previous review'>‹</button>
                    <div className='review-slider'>
                        <div className='review-card-positioner'>
                            <article className={`review-card entering-${direction}`} key={currentIndex}>
                                <div className='mini-book-cover'>
                                    <h4>{currentReview.book}</h4>
                                </div>
                                <div className='book-review'>
                                    <h3>{currentReview.book}</h3>
                                    <p>{currentReview.author}</p>
                                    <p>{currentReview.username} · {renderStars(currentReview.rating)}</p>
                                    <p>{currentReview.comment}</p>
                                </div>
                            </article>
                        </div>
                        <div className='review-card-positioner'>
                            {isAnimating && (
                                <article className={`review-card exiting-${direction}`} onAnimationEnd={() => {setIsAnimating(false)}}>
                                    <div className='mini-book-cover'>
                                        <h4>{oldReview.book}</h4>
                                    </div>
                                    <div className='book-review'>
                                        <h3>{oldReview.book}</h3>
                                        <p>{oldReview.author}</p>
                                        <p>{oldReview.username} · {renderStars(oldReview.rating)}</p>
                                        <p>{oldReview.comment}</p>
                                    </div>
                                </article>
                            )}
                        </div>
                    </div>
                    <button className='reviews-button' onClick={nextReview} disabled={isAnimating} aria-label='Next review'>›</button>
                </div>
            </section>
        </main>
    )
}

export default Home