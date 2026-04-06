import { useState } from 'react';
import carttovar from './../ShopCart.module.css';
import ModalWindow from "../../../BuyWindow/Modal/ModalWindow";

export default function ShopCart2({ id, titlem, pricem, tastem, imagem, onAddToCart }) {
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
                    <img src={imagem} alt="Monster" className={carttovar.image}/>
                    <h1 className={carttovar.title}>{titlem}</h1>
                    <p className={carttovar.price}>{pricem}</p>
                    <p>{tastem}</p>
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
                        title: titlem,
                        price: pricem,
                        taste: tastem,
                        image: imagem
                    }}
                    onClose={() => setShowModal(false)}
                    onAddToCart={handleAddToCart}
                />
            )}
        </>
    );
}