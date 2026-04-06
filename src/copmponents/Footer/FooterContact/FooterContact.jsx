import foot from "../Footer.module.css";
import {socialLinks} from './../../../data'

export default function FooterContact() {

    return (
        <div className={foot.container}>
            <div className={foot.contacts}>
                <h3 className={foot.title}>Контакты</h3>
                <p>Email: dex4er12@gmail.com</p>
                <p>Телефон: +7 (999) 123-45-67</p>
            </div>

            <div className={foot.social}>
                <h3 className={foot.title}>Мы в соцсетях</h3>
                <div className={foot.socialLinks}>
                    {socialLinks.map((social) => {
                        const Icon = social.icon;
                        return (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={foot.socialLink}
                            >
                                <Icon className={foot.icon} />
                                <span>{social.name}</span>
                            </a>
                        );
                    })}
                </div>
            </div>
        </div>
    )
}