import estilos from "./Topo.module.css";
import Link from "next/link";
import Image from "next/image";
import Logo from "../../../public/logo.png";

export default function Topo() {
    return(
        <div className={estilos.container}>
            <header className={estilos.container_topo}>
                <Image className={estilos.img} src={Logo} alt="logo"/>
                <nav className={estilos.nav}>
                    <Link className={estilos.link} href={"/"}>Home</Link>
                    <Link className={estilos.link} href={"/sabores"}>Sabores</Link>
                    <Link className={estilos.link} href={"/sobre"}>Sobre</Link>
                </nav>
            </header>
        </div>
    )
};