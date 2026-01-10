import {useState} from 'react';
import Header from './components/Header';
import CardGrid from './components/CardGrid';
import cards from './components/cards';

function App(){
    return (
        <>
            <Header score={0} best={0} />
            <CardGrid cards={cards} onCardClick={() => {}} />
        </>
    );
}

export default App;
