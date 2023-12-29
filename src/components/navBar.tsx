import logoHor from '../assets/logo-hor.png'

export function NavBar() {
  return (
      <nav className='w-full h-14 grid grid-cols-3 px-6 z-50 items-center justify-center fixed shadow-lg top-0 left-0 text-back bg-white'>
        <img src={logoHor} alt="logo" className='max-h-[60%] aspect-auto' />
        <div className='w-auto h-auto flex items-center justify-center gap-10'>
          <a className='text-lg font-semibold' href="/#about">Sobre</a>
          <a className='text-lg font-semibold' href="/#services">Serviços</a>
          <a className='text-lg font-semibold' href="/#networking">Networking</a>
          <a className='text-lg font-semibold' href="/#contacts">Contactos</a>
        </div>
      </nav>
  );
}

