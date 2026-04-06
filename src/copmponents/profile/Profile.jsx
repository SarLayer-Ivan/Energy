import styles from './Profile.module.css'; // Переименуйте импорт для ясности
import ilya from './assets/Ilya.jpg';
import Serega from './assets/Serega.jpg'
import Ivan from './assets/Ivan.jpg'
import Chel from './assets/Chel.jpg'
import Gleb from './assets/Gleb.jpg'

import {useState} from "react";

export default function Profile() {

    const [activeTab, setActiveTab] = useState('creator');

    return (
        <div className={styles.teamSection}>
            <div className={styles.container}>
                <div className={styles.tabsWrapper}>
                    <button
                        className={`${styles.tabBtn} ${activeTab === 'creator' ? styles.active : ''}`}
                        onClick={() => setActiveTab('creator')}
                    >
                        <span className={styles.tabIcon}>👑</span>
                        Создатель
                    </button>
                    <button
                        className={`${styles.tabBtn} ${activeTab === 'assistants' ? styles.active : ''}`}
                        onClick={() => setActiveTab('assistants')}
                    >
                        <span className={styles.tabIcon}>🤝</span>
                        Команда
                    </button>
                </div>
                    {activeTab === 'creator' ? <CreatorCard photo={Ivan} /> : <AssistantsGrid />}
            </div>
        </div>
    );
}

function CreatorCard({ photo }) {
    return (
        <div className={styles.creatorWrapper}>
            <div className={styles.creatorGrid}>
                <div className={styles.creatorPhotoSide}>
                    <div className={styles.photoFrame}>
                        <img src={photo} alt="Creator" className={styles.creatorPhoto} />
                        <div className={styles.photoGlow}></div>
                        <div className={styles.badgeIcon}>⭐</div>
                    </div>
                </div>

                {/* Правая часть - информация */}
                <div className={styles.creatorInfoSide}>
                    <div className={styles.nameBadge}>
                        <h3 className={styles.creatorName}>Полховский Иван</h3>
                        <span className={styles.roleBadge}>Frontend</span>
                    </div>

                    <div className={styles.statsGrid}>
                        <div className={styles.statItem}>
                            <div className={styles.statNumber}>2</div>
                            <div className={styles.statText}>года в деятельности</div>
                        </div>
                        <div className={styles.statItem}>
                            <div className={styles.statNumber}>1</div>
                            <div className={styles.statText}>успешный проект</div>
                        </div>
                        <div className={styles.statItem}>
                            <div className={styles.statNumber}>6</div>
                            <div className={styles.statText}>партнеров</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function AssistantsGrid() {
    const assistants = [
        {
            id: 1,
            name: "Сергей Лободзинский",
            role: "Lead Designer",
            photo: Serega,
        },
        {
            id: 2,
            name: "Дмитрий Морозов",
            role: "Junior Developer",
            photo: ilya,
        },
        {
            id: 3,
            name: "Дмитрий Морозов",
            role: "Backend Developer",
            photo: Chel,
        },
        {
            id: 4,
            name: "Дмитрий Морозов",
            role: "Helper Developer",
            photo: Gleb,
        },

    ];

    return (
        <div className={styles.assistantsWrapper}>
            {assistants.map((assistant, index) => (
                <AssistantCard key={assistant.id} {...assistant} index={index} />
            ))}
        </div>
    );
}

function AssistantCard({ name, role, description, photo, index }) {
    return (
        <div className={styles.assistantCard} style={{animationDelay: `${index * 0.1}s`}}>
            <div className={styles.cardPhotoContainer}>
                <img src={photo} alt={name} className={styles.assistantPhoto} />
            </div>

            <div className={styles.cardContent}>
                <h4 className={styles.assistantName}>{name}</h4>
                <p className={styles.assistantRole}>{role}</p>
                {description && (
                    <p className={styles.assistantDescription}>{description}</p>
                )}
            </div>
        </div>
    );
}
