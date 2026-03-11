import estilos from "./sabores.module.css";
import Image from "next/image";
import sorv1 from "../../../public/sabor-oreo.png";
import sorv2 from "../../../public/sabor-pistache.png";
import sorv3 from "../../../public/sabor-cookies-avela.png";
import sorv4 from "../../../public/sorbet-kiwi.png";
import sorv5 from "../../../public/sorbet-morango.png";
import sorv6 from "../../../public/sorbet-limao.png";
export default function Sabores() {
    return (
        <>
            <main>
                {/*SESSÃO BANNER----------------------------------------------------------------------*/}
                <section className={estilos.container_banner}>
                    <div className={estilos.cont_banner}>
                        <h1>NOSSOS SABORES</h1>
                    </div>
                </section>

                {/*SESSÃO SABORES DE SORVETE-----------------------------------------------------------*/}

                <section className={estilos.sessao_sabores}>
                    <h2>SABORES DE SORVETE</h2>
                    <div className={estilos.container_sabores}>
                        <div>
                            <Image className={estilos.imagem} src={sorv1} alt="Sorvete de Oreo"/>
                            <h3>Sorvete Oreo</h3>
                            <p>Delicioso sorvete sabor Oreo. Uma explosão de sabor.</p>
                        </div>
                        <div>
                            <Image className={estilos.imagem} src={sorv2} alt="Sorvete de Pistache"/>
                            <h3>Sorvete Pistache</h3>
                            <p>Cremoso sorvete de sabor pistache com pedacinhos de semente.</p>
                        </div>
                        <div>
                            <Image className={estilos.imagem} src={sorv3} alt="Sorvete Cookies & Avelã"/>
                            <h3>Sorvete Cookies & Avelã</h3>
                            <p>O nosso melhor sorvete. Você vai adorar o sabor.</p>
                        </div>
                        <div>
                            <Image className={estilos.imagem} src={sorv4} alt="Sorvete de Kiwi"/>
                            <h3>Sorvete Kiwi</h3>
                            <p>Delicioso e refrescante sorvete sabor kiwi. Rico em vitamina C</p>
                        </div>
                        <div>
                            <Image className={estilos.imagem} src={sorv5} alt="Sorvete de Morango"/>
                            <h3>Sorvete Morango</h3>
                            <p>Sorvete de morango gourmet. Tradicional e saboroso</p>
                        </div>
                        <div>
                            <Image className={estilos.imagem} src={sorv6} alt="Sorvete de Limão Siciliano"/>
                            <h3>Sorvete Limão Siciliano</h3>
                            <p>O incrivel sorvete gourmet de limão siciliano vai te encantar.</p>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
};