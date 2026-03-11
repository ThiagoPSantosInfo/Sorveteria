import estilos from "./Rodape.module.css";
import Image from "next/image";
import Logo from "../../../public/logo.png";

export default function Rodape(){
    return(
        <footer className={estilos.container}>
            <section className={estilos.container_rodape}>
                <Image className={estilos.img} src={Logo} alt="logo"/>
                <article className={estilos.article}>
                    <h3>ENDEREÇO</h3>
                    <p>Av. Bernardino de Campos, 98</p>
                    <p>São Paulo, SP 12345-678</p>
                    
                </article>
                <article className={estilos.article}>
                    <h3>CONTATO</h3>
                    <p>info@meusite.com</p>
                    <p>Tel:(11) 3456-7800</p>
                   
                </article>
                <article className={estilos.article}>
                    <h3>HORÁRIOS</h3>
                    <p>ABERTO TODOS OS DIAS</p>
                    <p>10:00 - 22:00</p>
                    
                </article>
            </section>
            <p className={estilos.autor}>Gelateria. Orgulhosamente desenvolvido por "Thiago Santos"</p>
        </footer>
    )
};