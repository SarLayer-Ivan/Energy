import { useState } from 'react';
import carttovar from './../ShopCart.module.css';
import ModalWindow from "../../../BuyWindow/Modal/ModalWindow";

export default function ShopCart1({ id, title, price, taste, image, onAddToCart }) {
    const [showModal, setShowModal] = useState(false);

    const handleBuyClick = () => {
        setShowModal(true);
    };

    const handleAddToCart = (itemWithQuantity) => {
        onAddToCart(itemWithQuantity);
    };

    return (
        <>
            <div className={carttovar.container}>
                <div className={carttovar.card}>
                    <img src={image} alt="Hell" className={carttovar.image}/>
                    <h1 className={carttovar.title}>{title}</h1>
                    <p className={carttovar.price}>{price}</p>
                    <p>{taste}</p>
                    <p>
                        <button className={carttovar.button} onClick={handleBuyClick}>
                            Купить
                        </button>
                    </p>
                </div>
            </div>

            {showModal && (
                <ModalWindow
                    item={{
                        originalId: id,  // Передаем оригинальный ID товара
                        title: title,
                        price: price,
                        taste: taste,
                        image: image
                    }}
                    onClose={() => setShowModal(false)}
                    onAddToCart={handleAddToCart}
                />
            )}
        </>
    );
}