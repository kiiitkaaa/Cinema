import {Outlet} from "react-router-dom";
import Header from "../../widgets/Header/Header.tsx";
import styles from "./Layout.module.scss";
import Footer from "../../widgets/Footer/Footer.tsx";

const Layout = () => {
    return (
        <div className={styles.layout}>
            <Header/>
            <Outlet/>
            <Footer/>
        </div>
    );
};

export default Layout;