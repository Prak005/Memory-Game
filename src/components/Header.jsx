function Header({score, best}) {
    return (
        <div className="header">
            <div className="header-left">
                <div className="header-title">The Owl House Memory Game</div>
                <div className="header-text">Get points by clicking on an image,  but don't click on any more than once!</div>
            </div>
            <div className="header-right">
                <div className="current-score">Score: {score}</div>
                <div className="best-score">Best Score: {best}</div>
            </div>
        </div>
    );
}

export default Header;