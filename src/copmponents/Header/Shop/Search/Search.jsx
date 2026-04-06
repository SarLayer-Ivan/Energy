import {useState} from "react";
import searchStyles from './SearchStyle.module.css'

export default function Search({onSearch}) {
    const [search, setSearch] = useState('');

    const handleChange = (e) => {
        const value = e.target.value;
        setSearch(value);
        onSearch(value);
    };

    return (
        <div className={searchStyles.searchContainer}>
            <input
                type="text"
                placeholder="Поиск"
                value={search}
                onChange={handleChange}
                className={searchStyles.searchInput}
            />
            {search && (
                <button onClick={() => {
                    setSearch('');
                    onSearch('');
                }}
                        className={searchStyles.clearButton}    >
                    X
                </button>
            )}
        </div>
    )

}