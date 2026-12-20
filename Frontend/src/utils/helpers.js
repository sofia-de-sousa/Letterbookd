export function renderStars(rating) {
    const fullStars = '★'.repeat(Math.floor(rating))
    const halfStar = '½'.repeat((rating) % 1 === 0.5 ? 1 : 0)
    const stars = `${fullStars}${halfStar}`
    return stars
}
