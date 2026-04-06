import './InfoItem.css'; // создайте этот файл

export default function InfoItem({title, declaration, img, position = 'right'}) {
    // position может быть 'left', 'right' или 'center'

    const getContainerClass = () => {
        switch(position) {
            case 'left':
                return 'info-item info-item-left';
            case 'right':
            default:
                return 'info-item info-item-right';
        }
    };

    return (
        <div className={getContainerClass()}>
            <img src={img} alt={title} className="info-image"/>
            <div className="info-content">
                <h1>{title}</h1>
                <span>{declaration}</span>
            </div>
        </div>
    );
}