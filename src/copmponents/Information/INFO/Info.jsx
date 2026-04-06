// Info.jsx
import {infos} from "../../../data";
import InfoItem from "./InfoItem/InfoItem";

export default function Info() {
    // Добавляем позиции для каждого элемента
    const positions = ['right', 'left']; // для 3 элементов

    return (
        <div>
            {infos.map((info, index) => (
                <InfoItem
                    key={index}
                    {...info}
                    position={positions[index % positions.length]}
                />
            ))}
        </div>
    );
}