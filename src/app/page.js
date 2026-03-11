import estilos from "./page.module.css";
import Image from "next/image";
import img1 from "../../public/banner-sabores.jpg";
import img2 from "../../public/eventos-image.jpg";
import img3 from "../../public/sobre-image.jpg";

export default function Home() {
  return (
    <>
      <main>
        {/*SESSÃO BANNER----------------------------------------------------------------------*/}
        <section className={estilos.container_banner}>
          <div className={estilos.cont_banner}>
            <h1>SORVETE ARTESANAL</h1>
          </div>
        </section>


        {/*SESSÃO INFORMATIVA-----------------------------------------------------------------*/}
        <section>
          <div className={estilos.container_informativa}>
           <Image className={estilos.imagem} src={img1} alt="Diversos Sabores"/>
            
            <div className={estilos.cont_text}>
              <h2>NOSSOS SABORES</h2>
              <span>Novos e deliciosos!</span>
              <p>Sorvete bom é aquele feito com os melhores ingredientes! Aqui na gelateria todos os nossos produtos são naturais, à base de frutas e sem nenhum conservante! Também temos opções sem lactose e sem açúcar. Venha conhecer e perceber que tem como o sorvete ser delicioso e saudável ao mesmo tempo!</p>
            </div>
          </div>

        {/*-----------------------------------------------------*/}
        
          <div className={`${estilos.container_informativa} ${estilos.reverse}`}>
           <div className={estilos.cont_text}>
              <h2>NOSSOS EVENTOS</h2>
              <span>Delicias com sorvete!</span>
              <p>Mais do que uma sorveteria, uma extensão da sua casa! Estamos aqui prontinhos para te atender e oferecer os melhores eventos com os melhores sorvete da sua vida! Venha nos conhecer e passar um tempo aqui com a gente.</p>
            </div>

            <Image className={estilos.imagem} src={img2} alt="Mesa com sorvetes"/>
          </div>

        {/*-----------------------------------------------------*/} 

          <div className={estilos.container_informativa}>
           <Image className={estilos.imagem} src={img3} alt="Diversos Sabores"/>
            
            <div className={estilos.cont_text}>
              <h2>NOSSOS SABORES</h2>
              <span>Novos e deliciosos!</span>
              <p>Sorvete bom é aquele feito com os melhores ingredientes! Aqui na gelateria todos os nossos produtos são naturais, à base de frutas e sem nenhum conservante! Também temos opções sem lactose e sem açúcar. Venha conhecer e perceber que tem como o sorvete ser delicioso e saudável ao mesmo tempo!</p>
            </div>
          </div> 
          
        </section>
      </main>
    </>
  );
}
