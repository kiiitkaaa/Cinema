import styles from './Footer.module.scss';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <a href={'https://vk.com/nikita_deshko'} target={'_blank'} className={styles.social}>
                <img src="/vk.svg" alt=""/>
            </a>
            <a href={'https://t.me/kiiitkaaa'} target={'_blank'}  className={styles.social}>
                <img src="/tg.svg" alt=""/>
            </a>
        </footer>
    );
};

export default Footer;