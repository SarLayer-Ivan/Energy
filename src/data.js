import man from './image/man32.png'
import man1 from './image/man123.png'
import man2 from './image/man231.png'
import { FaInstagram, FaTelegram, FaVk, FaYoutube } from "react-icons/fa";

import hell2 from './../src/image/hell/hell.png'
import hell1 from './../src/image/hell/hell1.png'
import hell3 from './../src/image/hell/hell2.jpg'
import hell4 from './../src/image/hell/hell3.png'
import hell5 from './../src/image/hell/hell4.png'
import hell6 from './../src/image/hell/hell5.png'
import hell7 from './../src/image/hell/hell6.png'
import hell8 from './../src/image/hell/hell7.png'

import monster from './../src/image/monster/monster.jpg'
import monster1 from './../src/image/monster/monster1.jpg'
import monster2 from './../src/image/monster/monster2.jpg'
import monster5 from './../src/image/monster/monster4.jpg'
import monster6 from './../src/image/monster/monster6.png'
import monster7 from './../src/image/monster/monster7.png'
import monster8 from './../src/image/monster/monster8.png'



export const infos = [
    {title: 'Цены ниже среднего.', declaration: ' Мы не хотим наживаться на твоей жажде. Энергия должна быть доступной.', img: man},
    {title: 'Коллекционируй банки.', declaration: "Многие наши эксклюзивы — это еще и крутой мерч, который украсит твою полку.", img: man1},
    {title: 'Поддержка 24/7.', declaration: ' Есть вопросы по составу или вкусу? Мы всегда на связи и честно расскажем, что стоит попробовать.', img: man2}
]

export const socialLinks = [
    { icon: FaTelegram, name: "Telegram", url: "https://t.me/veseluiparen" },
    { icon: FaInstagram, name: "Instagram", url: "https://www.instagram.com/_veseluiparen_/" },
    { icon: FaVk, name: "VK", url: "#" },
    { icon: FaYoutube, name: "YouTube", url: "https://www.youtube.com/channel/UCvE5APmNUICTxsTqX-271TA/about" }
];

export const hells = [
    {id: 1, title: "HELL", price: "1,98$", taste: 'APPLE', image: hell2},
    {id: 2, title: "HELL", price: "1,34$", taste: 'WATERMELON', image: hell1},
    {id: 3, title: "HELL", price: "1,1$", taste: 'RED GRAPE', image: hell3},
    {id: 4, title: "HELL", price: "1.14$", taste: 'GREEN APPLE', image: hell4},
    {id: 5, title: "HELL", price: "0.9$", taste: 'BLACK CHERRY', image: hell5},
    {id: 6, title: "HELL", price: "1.3$", taste: 'COLA', image: hell6},
    {id: 7, title: "HELL", price: "2$", taste: 'MULTI+', image: hell7},
    {id: 8, title: "HELL", price: "1.2$", taste: 'CLASSIC', image: hell8},
]

export const monsters = [
    {id: 9, titlem: 'MONSTER', pricem: "2$", tastem: 'ULTRA', imagem: monster},
    {id: 10, titlem: 'MONSTER', pricem: "2$", tastem: 'VIOLE', imagem: monster1},
    {id: 11, titlem: 'MONSTER', pricem: "2$", tastem: 'ROBA', imagem: monster2},
    {id: 12, titlem: 'MONSTER', pricem: "2$", tastem: 'PARADISE', imagem: monster5},
    {id: 13, titlem: 'MONSTER', pricem: "2$", tastem: 'SUNRIBE', imagem: monster6},
    {id: 14, titlem: 'MONSTER', pricem: "2$", tastem: 'ORIGINAL', imagem: monster7},
    {id: 15, titlem: 'MONSTER', pricem: "2$", tastem: 'RED', imagem: monster8}
]
