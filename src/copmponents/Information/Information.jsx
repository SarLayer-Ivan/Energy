import React from 'react'
import styles from './Information.module.css'

export default function Information() {
    return (
        <div className={styles.background}>
            <div className={styles.content}>
                <h1>Покупай только у нас</h1>
                <p>У нас есть как эксклюзивы так и обычные<br /></p>
            </div>
        </div>
    )
}