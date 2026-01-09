import Card from './Card';

function CardGrid({cards, onCardClick}){
    return (
        <div className="card-grid">
            {cards.map(card => (
                <Card
                    key={card.id}
                    image={card.img}
                    onClick={() => onCardClick(card.id)}
                />
            ))}
        </div>
    );
}

export default CardGrid;