import foot from './Footer.module.css'
import FooterContact from "./FooterContact/FooterContact";

export default function Footer() {
    return (
        <footer className={foot.footer}>
            <FooterContact/>

        </footer>
    )
}