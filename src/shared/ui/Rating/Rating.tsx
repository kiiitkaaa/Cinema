import styles from './Rating.module.scss';

type RatingProps = {
    rating: number
    type: 'big' | 'small'
}

const getRatingColor = (rating: number): string => {
    if (rating === 0 || !rating) {
        return '#777777';
    }
    
    if (rating >= 7) {
        return '#308E21';
    }
    
    if (rating >= 4) {
        return '#A59400';
    }
    
    return '#C82020';
};

const Rating = ({rating, type}: RatingProps) => {
    const backgroundColor = getRatingColor(rating);
    
    return (
        <span className={`${styles.rating} ${type === 'big' ? styles.big : styles.small}`} style={{ backgroundColor }}>
            <img src="/star.svg" alt="S"/>
            {rating.toFixed(1)}
        </span>
    );
};

export default Rating;