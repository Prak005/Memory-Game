import {useState} from 'react';
import Header from './components/Header';
import CardGrid from './components/CardGrid';
import cardsData from './components/cards';

function shuffle(array){
    return [...array].sort(() => Math.random() - 0.5);
}

function App(){
    const [cards, setCards] = useState(shuffle(cardsData));
    const [score, setScore] = useState(0);
    const [best, setBest] = useState(0);
    const [clicked, setClicked] = useState([]);

    function handleCardClick(id){
        if(clicked.includes(id)){
            setScore(0);
            setClicked([]);
        } else {
            const newScore = score + 1;
            setScore(newScore);
            setClicked([...clicked, id]);
            
            if (newScore > best){
                setBest(newScore);
            }
        }
        setCards(shuffle(cards));
    }

    return (
        <>
            <Header score={score} best={best} />
            <CardGrid cards={cards} onCardClick={handleCardClick} />
        </>
    );
}

export default App;
