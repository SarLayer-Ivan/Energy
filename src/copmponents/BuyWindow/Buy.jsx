import { useState, useEffect } from 'react';
import cartStyles from './Buy.module.css';

export default function Buy() {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        loadCart();

        window.addEventListener('cartUpdated', loadCart);

        return () => {
            window.removeEventListener('cartUpdated', loadCart);
        };
    }, []);

    const loadCart = () => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        } else {
            setCartItems([]);
        }
    };

    const updateQuantity = (itemId, newQuantity) => {
        if (newQuantity < 1) return;

        const updatedCart = cartItems.map(item =>
            item.id === itemId ? { ...item, quantity: newQuantity } : item
        );
        setCartItems(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
        window.dispatchEvent(new Event('cartUpdated'));
    };

    const removeItem = (itemId) => {
        const updatedCart = cartItems.filter(item => item.id !== itemId);
        setCartItems(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
        window.dispatchEvent(new Event('cartUpdated'));
    };

    // Функция для форматирования цены в долларах
    const formatPrice = (price) => {
        return `${price.toFixed(2)}$`;
    };

    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <div className={cartStyles.cartPage}>
            <h1>Корзина</h1>

            {cartItems.length === 0 ? (
                <p>Корзина пуста</p>
            ) : (
                <>
                    <div className={cartStyles.cartItems}>
                        {cartItems.map(item => (
                            <div key={item.id} className={cartStyles.cartItem}>
                                <img src={item.image} alt={item.title} className={cartStyles.itemImage} />
                                <div className={cartStyles.itemInfo}>
                                    <h3>{item.title}</h3>
                                    <p>{formatPrice(item.price)}</p>
                                    <p>{item.taste}</p>
                                </div>
                                <div className={cartStyles.quantityControls}>
                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                </div>
                                <div className={cartStyles.itemTotal}>
                                    {formatPrice(item.price * item.quantity)}
                                </div>
                                <button onClick={() => removeItem(item.id)} className={cartStyles.removeBtn}>
                                    🗑️
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className={cartStyles.total}>
                        <h2>Итого: {formatPrice(totalPrice)}</h2>
                        <button className={cartStyles.checkoutBtn}>Оформить заказ</button>
                    </div>
                </>
            )}
        </div>
    );
}