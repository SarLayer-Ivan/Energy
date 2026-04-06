import { useState } from 'react';
import modal from './ModalWindow.module.css';

export default function ModalWindow({ item, onClose, onAddToCart }) {
    const [quantity, setQuantity] = useState(1);

    // Функция для получения числового значения цены (работает с запятыми и точками)
    const getPriceAsNumber = (price) => {
        if (typeof price === 'string') {
            // Заменяем запятую на точку и удаляем все кроме цифр и точки
            let cleanPrice = price.replace(',', '.');
            cleanPrice = cleanPrice.replace(/[^0-9.-]/g, '');
            const numericPrice = parseFloat(cleanPrice);
            return isNaN(numericPrice) ? 0 : numericPrice;
        }
        return price;
    };

    // Функция для форматирования цены в долларах
    const formatPrice = (price) => {
        const numericPrice = getPriceAsNumber(price);
        // Форматируем с двумя знаками после запятой
        return `${numericPrice.toFixed(2)}$`;
    };

    const increment = () => {
        setQuantity(prev => prev + 1);
    };

    const decrement = () => {
        if (quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    };

    const handleAddToCart = () => {
        const numericPrice = getPriceAsNumber(item.price);

        const cartItem = {
            id: Date.now() + Math.random(), // Уникальный ID для позиции в корзине
            originalId: item.originalId,    // Оригинальный ID товара из данных
            title: item.title,
            price: numericPrice,
            originalPrice: item.price,
            currency: '$',
            taste: item.taste,
            image: item.image,
            quantity: quantity
        };

        onAddToCart(cartItem);
        onClose();
    };

    // Вычисляем итоговую цену для отображения
    const totalPrice = getPriceAsNumber(item.price) * quantity;

    return (
        <div className={modal.overlay} onClick={onClose}>
            <div className={modal.modal} onClick={(e) => e.stopPropagation()}>
                <h2 className={modal.title}>Добавить в корзину</h2>

                <div className={modal.productInfo}>
                    <img src={item.image} alt={item.title} className={modal.productImage} />
                    <h3>{item.title} - {item.taste}</h3>
                    <p className={modal.price}>{formatPrice(item.price)}</p>
                    <p>{item.taste}</p>
                </div>

                <div className={modal.quantitySection}>
                    <label>Количество:</label>
                    <div className={modal.quantityControls}>
                        <button onClick={decrement} className={modal.quantityBtn}>-</button>
                        <span className={modal.quantityValue}>{quantity}</span>
                        <button onClick={increment} className={modal.quantityBtn}>+</button>
                    </div>
                </div>

                <div className={modal.totalPrice}>
                    Итого: {totalPrice.toFixed(2)}$
                </div>

                <div className={modal.buttons}>
                    <button onClick={onClose} className={modal.cancelBtn}>Отмена</button>
                    <button onClick={handleAddToCart} className={modal.addBtn}>Добавить в корзину</button>
                </div>
            </div>
        </div>
    );
}