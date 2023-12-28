function Home() {

  const sectionStyles = {
    section: "w-full h-auto px-[5%] py-6 flex odd:flex-row-reverse  items-center justify-between",
    text: "flex flex-col gap-5 items-start max-w-[50%]",
    img: "max-w-[45%]",
    btn: "mt-auto mb-[20px]"
  }

  const gridItems = Array.from({ length: 10 }, (_, index) => (
    <section className={sectionStyles.section}>
      <div className={sectionStyles.text} id="about">
        <h1>About {index}</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pharetra, augue in cursus sagittis, mauris magna pharetra mi, at sodales massa tortor euismod mauris. Mauris sit amet metus eget libero sagittis convallis vitae in purus. Donec justo risus, pellentesque quis maximus nec, aliquam sit amet enim.</p>
        <button className={sectionStyles.btn}>Btn</button>
      </div>
      <img className={sectionStyles.img} src="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fphandroid.s3.amazonaws.com%2Fwp-content%2Fuploads%2F2014%2F10%2Fmountains.jpg&f=1&nofb=1&ipt=21aec19128eb01bfc943936564be2c5540ab898158acebe61a6cb52712d529bb&ipo=images" alt="" />
    </section>
  ));

  return (
    <div className="w-[100vw] h-auto relative flex flex-col overflow-y-auto">
      <nav className='w-full h-14 grid grid-cols-3 px-6 z-50 items-center justify-center absolute top-0 left-0 text-back bg-white'>
        <img src="" alt="logo" />
        <div className='w-auto h-auto flex items-center justify-center gap-10'>
          <a href="/#services">Services</a>
          <a href="/#products">Produtos</a>
          <a href="/#about">About</a>
        </div>
      </nav>
      <section className='w-full h-[100vh] relative overflow-hidden'>
        <section className='text-white absolute z-10 top-[50%] w-full px-[10%]'>
          <h1>Titulo</h1>
          <h2>Sub titulo</h2>
        </section>
        <img className='w-full h-full absolute top-0 left-0 z-0' src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.freecreatives.com%2Fwp-content%2Fuploads%2F2016%2F04%2FWebsite-Backgrounds-For-Desktop.jpg&f=1&nofb=1&ipt=21fe150cbadad7481651529154a7548e226f36f7e7038f9a0616dfd9f1e3a5b3&ipo=images" alt="" />
      </section>
      <div className="flex flex-col ">
        {gridItems}
      </div>
      <footer className="flex px-[5%] py-14 items-start justify-between w-full">
        <img src="" alt="logo" />
        <div className="flex flex-col gap-3 items-center">
          <a href="">LINK</a>
          <a href="">LINK</a>
          <a href="">LINK</a>
          <a href="">LINK</a>
        </div>
        <div  className="flex flex-col items-end gap-3">
          <a href="">Contacto</a>
          <a href="">Contacto</a>
          <a href="">Contacto</a>
          <a href="">Contacto</a>
        </div>

      </footer>
    </div>
  );
}

export default Home;
