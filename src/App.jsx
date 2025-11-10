
import Banner from './assets/banner.png'
import estilos from './estilos/header.module.css'
import Categorias from './Componentes/Categorias/index'
import CampoDeBuscas from './Componentes/CampoDeBusca'
import Cardapio from './Componentes/Cardapio/Cardapio'

import Entradas from './assets/entrada.png'
import Massas from './assets/massa.png'
import Carnes from './assets/carne.png'
import Bebidas from './assets/bebidas.png'
import Saladas from './assets/salada.png'
import Sobremesa from './assets/sobremesa.png'



function App() {

  const listaDeCategorias = [
    { id: 1, iconeSrc: Entradas, iconeAlt: "Icone de Entradas", texto: "Entradas" },
    { id: 2, iconeSrc: Massas, iconeAlt: "Icone de Massas", texto: "Massas" },
    { id: 2, iconeSrc: Carnes, iconeAlt: "Icone de Carnes", texto: "Carnes" },
    { id: 2, iconeSrc: Bebidas, iconeAlt: "Icone de Bebidas", texto: "Bebidas" },
    { id: 2, iconeSrc: Saladas, iconeAlt: "Icone de Saladas", texto: "Saladas" },
    { id: 2, iconeSrc: Sobremesa, iconeAlt: "Icone de Sobremesas", texto: "Sobremesas" }
  ];

  return (
    <>
      <header className={estilos.banner}>
        <img src={Banner} className={estilos.imagemBanner} />
        <div className={estilos.containerTextoBanner}>
          <h1>RESTAURANT</h1>
          <p>De pratos clássicos a criações surpreendentes, nosso cardápio é um requinte de sabores refinados</p>
        </div>
      </header>
      <main>
        <Cardapio />
      </main>
    </>
  )
}

export default App

