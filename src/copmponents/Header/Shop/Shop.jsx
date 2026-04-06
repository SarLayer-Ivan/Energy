import cart from './ShopCart.module.css'
import {Fragment, useMemo, useState, useEffect} from "react";
import ShopCart1 from "./ShopCart/ShopCart1";
import ShopCart2 from "./ShopCart/ShopCart2";
import {hells, monsters} from "../../../data";
import Search from "./Search/Search";

export default function Shop() {
    const [search, setSearch] = useState('');
    const [cartItems, setCartItems] = useState([]);

    // Загрузка корзины при монтировании
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }
    }, []);

    // Сохранение корзины в localStorage при каждом изменении
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
        // Вызываем событие обновления корзины для Header
        window.dispatchEvent(new Event('cartUpdated'));
    }, [cartItems]);

    // Функция добавления в корзину
    const addToCart = (item) => {
        setCartItems(prevItems => {
            // Проверяем, есть ли уже такой товар в корзине по уникальному ID
            const existingItemIndex = prevItems.findIndex(
                cartItem => cartItem.originalId === item.originalId
            );

            if (existingItemIndex !== -1) {
                // Если товар уже есть, обновляем количество
                const updatedItems = [...prevItems];
                updatedItems[existingItemIndex].quantity += item.quantity;
                return updatedItems;
            } else {
                // Добавляем новый товар
                return [...prevItems, item];
            }
        });

        console.log('Товар добавлен в корзину:', item);
    };

    // Фильтрация товаров HELL
    const filteredHells = useMemo(() => {
        if (!search.trim()) return hells;
        return hells.filter(item => {
            const searchLower = search.toLowerCase();
            return (
                item.title.toLowerCase().includes(searchLower) ||
                item.taste.toLowerCase().includes(searchLower)
            );
        });
    }, [search]);

    // Фильтрация товаров MONSTER
    const filteredMonsters = useMemo(() => {
        if (!search.trim()) return monsters;
        return monsters.filter(item => {
            const searchLower = search.toLowerCase();
            return (
                item.titlem.toLowerCase().includes(searchLower) ||
                item.tastem.toLowerCase().includes(searchLower)
            );
        });
    }, [search]);

    const handleSearch = (value) => {
        setSearch(value);
    };

    const hasResults = filteredHells.length > 0 || filteredMonsters.length > 0;

    return (
        <Fragment>
            <Search onSearch={handleSearch} />

            {search && !hasResults && (
                <div className={cart.noResults}>
                    <p>❌ Ничего не найдено для "{search}"</p>
                </div>
            )}

            {filteredHells.length > 0 && (
                <div className={cart.conainerblock1}>
                    <h1 className={cart.titlet}>HELL ({filteredHells.length})</h1>
                    <div className={cart.scrollContainer}>
                        {filteredHells.map((item) => (
                            <ShopCart1
                                key={item.id}
                                {...item}
                                onAddToCart={addToCart}
                            />
                        ))}
                    </div>
                </div>
            )}

            {filteredMonsters.length > 0 && (
                <div className={cart.conainerblock2}>
                    <h1 className={cart.titlet}>MONSTER ({filteredMonsters.length})</h1>
                    <div className={cart.scrollContainer}>
                        {filteredMonsters.map((item) => (
                            <ShopCart2
                                key={item.id}
                                {...item}
                                onAddToCart={addToCart}
                            />
                        ))}
                    </div>
                </div>
            )}
        </Fragment>
    )
}