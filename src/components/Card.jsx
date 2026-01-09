function Card({image, onClick}){
    return (
        <div className="card" onClick={onClick}>
            <img src={image} alt="memory-card"></img>
        </div>
    );
}

export default Card;