import { useState, useEffect } from 'react';
import logo from "./Energy1.png"
import head from "./Header.module.css"
import { useNavigate } from "react-router-dom";

export default function Header() {
    const navigate = useNavigate();
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        const updateCartCount = () => {
            const savedCart = localStorage.getItem('cart');
            if (savedCart) {
                const cart = JSON.parse(savedCart);
                const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
                setCartCount(totalItems);
            } else {
                setCartCount(0);
            }
        };

        updateCartCount();

        // Слушаем изменения в localStorage
        window.addEventListener('storage', updateCartCount);
        // Слушаем кастомное событие
        window.addEventListener('cartUpdated', updateCartCount);

        return () => {
            window.removeEventListener('storage', updateCartCount);
            window.removeEventListener('cartUpdated', updateCartCount);
        };
    }, []);

    return (
        <div className={head.bg}>
            <div className={head.logo}>
                <img src={logo} className={head.img} alt="Energy logo" />
                <h3>Energy</h3>
            </div>

            <div className={head.navButtons}>
                <button type="button" className={head.navButton} onClick={() => navigate('/')}>Главная</button>
                <button type="button" className={head.navButton} onClick={() => navigate('/shop')}>Товары</button>
                <button type="button" className={head.navButton} onClick={() => navigate('/profile')}>О нас</button>
            </div>

            <div className={head.rightSection}>
                <span className={head.phone}>+7 (999) 123-45-67</span>
                <button className={head.cartButton} onClick={() => navigate('/cart')}>
                    🛒
                    {cartCount > 0 && <span className={head.cartCount}>{cartCount}</span>}
                </button>
            </div>
        </div>
    );
}