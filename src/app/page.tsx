import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[95vh] flex items-center bg-[url('/farmacia-en-arguelles.jpg')] bg-cover bg-center">
        {/* Capa superpuesta para oscurecer/dar tono a la imagen */}
        <div className="absolute inset-0 bg-brand-secondary opacity-85"></div>
        
        <div className="container mx-auto px-4 lg:px-16 flex flex-col items-center lg:items-start text-center lg:text-left z-10 text-white py-20">
          <span className="font-extrabold tracking-widest text-sm uppercase text-white mb-4">
            Farmacia Contreras Alarcón
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight max-w-3xl">
            Haz tu pedido online<br/>
            y recoge en farmacia.
          </h1>
          <p className="text-xl mb-10 max-w-2xl text-gray-100">
            Farmacia en Argüelles, farmacia de confianza
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            <Link 
              href="/#nosotros" 
              className="bg-white text-brand-dark px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
            >
              Conócenos
            </Link>
            <Link 
              href="/#servicios" 
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-brand-dark transition-colors"
            >
              Ver servicios
            </Link>
          </div>
        </div>
      </section>

      {/* Nosotros Section */}
      <section id="nosotros" className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            
            {/* Imagen */}
            <div className="relative w-full h-[650px] rounded-3xl overflow-hidden shadow-sm">
              <Image 
                src="/farmacia-arguelles.jpg" 
                alt="Paula y José María - Farmacia Contreras Alarcón" 
                fill 
                className="object-cover"
                unoptimized
              />
            </div>
            
            {/* Contenido */}
            <div className="py-4">
              <h3 className="text-5xl font-extrabold text-brand-navy mb-8 uppercase tracking-tight">
                Quiénes somos
              </h3>
              
              <div className="space-y-6 text-gray-500 font-light text-[17px] leading-relaxed mb-12">
                <p>
                  Somos Paula y José María, dos hermanos que abrimos cada día nuestra farmacia en Argüelles con una idea muy clara: ofrecer una atención cercana, profesional, integral y adaptada a las necesidades de cada persona. Cuidamos de la salud y del bienestar de forma consciente.
                </p>
                <p>
                  Junto a nuestro equipo compartimos la misma visión de la farmacia: un espacio cercano y accesible, donde cada paciente pueda sentirse bien atendido, comprendido y recibir un consejo profesional y de confianza.
                </p>
                <p>
                  Creemos en una atención personalizada, ágil y humana, combinando el criterio farmacéutico con un trato próximo y adaptado al ritmo real del barrio y de quienes forman parte de él.
                </p>
              </div>

              {/* Grid de iconos */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-4 bg-gray-50/50 p-5 rounded-2xl border border-gray-100/50">
                  <div className="w-8 h-8 flex-shrink-0 text-brand-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                      <path d="M144 208c-17.7 0-32 14.3-32 32s14.3 32 32 32 32-14.3 32-32-14.3-32-32-32zm112 0c-17.7 0-32 14.3-32 32s14.3 32 32 32 32-14.3 32-32-14.3-32-32-32zm112 0c-17.7 0-32 14.3-32 32s14.3 32 32 32 32-14.3 32-32-14.3-32-32-32zM256 32C114.6 32 0 125.1 0 240c0 47.6 19.9 91.2 52.9 126.3C38 405.7 7 439.1 6.5 439.5c-6.6 7-8.4 17.2-4.6 26S14.4 480 24 480c61.5 0 110-25.7 139.1-46.3C192 442.8 223.2 448 256 448c141.4 0 256-93.1 256-208S397.4 32 256 32zm0 368c-26.7 0-53.1-4.1-78.4-12.1l-22.7-7.2-19.5 13.8c-14.3 10.1-33.9 21.4-57.5 29 7.3-12.1 14.4-25.7 19.9-40.2l10.6-28.1-20.6-21.8C69.7 314.1 48 282.2 48 240c0-88.2 93.3-160 208-160s208 71.8 208 160-93.3 160-208 160z" />
                    </svg>
                  </div>
                  <span className="font-bold text-brand-navy leading-tight">Atención<br/>personalizada</span>
                </div>
                
                <div className="flex items-center gap-4 bg-gray-50/50 p-5 rounded-2xl border border-gray-100/50">
                  <div className="w-8 h-8 flex-shrink-0 text-brand-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
                      <path d="M319.41,320,224,415.39,128.59,320C57.1,323.1,0,381.6,0,453.79A58.21,58.21,0,0,0,58.21,512H389.79A58.21,58.21,0,0,0,448,453.79C448,381.6,390.9,323.1,319.41,320ZM224,304A128,128,0,0,0,352,176V65.82a32,32,0,0,0-20.76-30L246.47,4.07a64,64,0,0,0-44.94,0L116.76,35.86A32,32,0,0,0,96,65.82V176A128,128,0,0,0,224,304ZM184,71.67a5,5,0,0,1,5-5h21.67V45a5,5,0,0,1,5-5h16.66a5,5,0,0,1,5,5V66.67H259a5,5,0,0,1,5,5V88.33a5,5,0,0,1-5,5H237.33V115a5,5,0,0,1-5,5H215.67a5,5,0,0,1-5-5V93.33H189a5,5,0,0,1-5-5ZM144,160H304v16a80,80,0,0,1-160,0Z" />
                    </svg>
                  </div>
                  <span className="font-bold text-brand-navy leading-tight">Equipo experto</span>
                </div>
                
                <div className="flex items-center gap-4 bg-gray-50/50 p-5 rounded-2xl border border-gray-100/50">
                  <div className="w-8 h-8 flex-shrink-0 text-brand-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor">
                      <path d="M275.3 250.5c7 7.4 18.4 7.4 25.5 0l108.9-114.2c31.6-33.2 29.8-88.2-5.6-118.8-30.8-26.7-76.7-21.9-104.9 7.7L288 36.9l-11.1-11.6C248.7-4.4 202.8-9.2 172 17.5c-35.3 30.6-37.2 85.6-5.6 118.8l108.9 114.2zm290 77.6c-11.8-10.7-30.2-10-42.6 0L430.3 402c-11.3 9.1-25.4 14-40 14H272c-8.8 0-16-7.2-16-16s7.2-16 16-16h78.3c15.9 0 30.7-10.9 33.3-26.6 3.3-20-12.1-37.4-31.6-37.4H192c-27 0-53.1 9.3-74.1 26.3L71.4 384H16c-8.8 0-16 7.2-16 16v96c0 8.8 7.2 16 16 16h356.8c14.5 0 28.6-4.9 40-14L564 377c15.2-12.1 16.4-35.3 1.3-48.9z" />
                    </svg>
                  </div>
                  <span className="font-bold text-brand-navy leading-tight">Siempre cerca</span>
                </div>
                
                <div className="flex items-center gap-4 bg-gray-50/50 p-5 rounded-2xl border border-gray-100/50">
                  <div className="w-8 h-8 flex-shrink-0 text-brand-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" fill="currentColor">
                      <path d="M152.1 236.2c-3.5-12.1-7.8-33.2-7.8-33.2h-.5s-4.3 21.1-7.8 33.2l-11.1 37.5H163zM616 96H336v320h280c13.3 0 24-10.7 24-24V120c0-13.3-10.7-24-24-24zm-24 120c0 6.6-5.4 12-12 12h-11.4c-6.9 23.6-21.7 47.4-42.7 69.9 8.4 6.4 17.1 12.5 26.1 18 5.5 3.4 7.3 10.5 4.1 16.2l-7.9 13.9c-3.4 5.9-10.9 7.8-16.7 4.3-12.6-7.8-24.5-16.1-35.4-24.9-10.9 8.7-22.7 17.1-35.4 24.9-5.8 3.5-13.3 1.6-16.7-4.3l-7.9-13.9c-3.2-5.6-1.4-12.8 4.2-16.2 9.3-5.7 18-11.7 26.1-18-7.9-8.4-14.9-17-21-25.7-4-5.7-2.2-13.6 3.7-17.1l6.5-3.9 7.3-4.3c5.4-3.2 12.4-1.7 16 3.4 5 7 10.8 14 17.4 20.9 13.5-14.2 23.8-28.9 30-43.2H412c-6.6 0-12-5.4-12-12v-16c0-6.6 5.4-12 12-12h64v-16c0-6.6 5.4-12 12-12h16c6.6 0 12 5.4 12 12v16h64c6.6 0 12 5.4 12 12zM0 120v272c0 13.3 10.7 24 24 24h280V96H24c-13.3 0-24 10.7-24 24zm58.9 216.1L116.4 167c1.7-4.9 6.2-8.1 11.4-8.1h32.5c5.1 0 9.7 3.3 11.4 8.1l57.5 169.1c2.6 7.8-3.1 15.9-11.4 15.9h-22.9a12 12 0 0 1-11.5-8.6l-9.4-31.9h-60.2l-9.1 31.8c-1.5 5.1-6.2 8.7-11.5 8.7H70.3c-8.2 0-14-8.1-11.4-15.9z" />
                    </svg>
                  </div>
                  <span className="font-bold text-brand-navy leading-tight">Varios idiomas</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Servicios Section */}
      <section id="servicios" className="py-24 bg-gray-100">
        <div className="container mx-auto px-4 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h3 className="text-4xl font-extrabold text-brand-navy mb-4 tracking-tight">Nuestros servicios</h3>
            <p className="text-gray-500 text-lg">Todo lo que necesitas bajo el mismo techo, con el trato cercano que nos define.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor">
                  <path d="M112 32C50.1 32 0 82.1 0 144v224c0 61.9 50.1 112 112 112s112-50.1 112-112V144c0-61.9-50.1-112-112-112zm48 224H64V144c0-26.5 21.5-48 48-48s48 21.5 48 48v112zm139.7-29.7c-3.5-3.5-9.4-3.1-12.3.8-45.3 62.5-40.4 150.1 15.9 206.4 56.3 56.3 143.9 61.2 206.4 15.9 4-2.9 4.3-8.8.8-12.3L299.7 226.3zm229.8-19c-56.3-56.3-143.9-61.2-206.4-15.9-4 2.9-4.3 8.8-.8 12.3l210.8 210.8c3.5 3.5 9.4 3.1 12.3-.8 45.3-62.6 40.5-150.1-15.9-206.4z" />
                </svg>
              }
              text="Atención farmacéutica integral con asesoramiento personalizado" 
            />
            <ServiceCard 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
                  <path d="M319.41,320,224,415.39,128.59,320C57.1,323.1,0,381.6,0,453.79A58.21,58.21,0,0,0,58.21,512H389.79A58.21,58.21,0,0,0,448,453.79C448,381.6,390.9,323.1,319.41,320ZM224,304A128,128,0,0,0,352,176V65.82a32,32,0,0,0-20.76-30L246.47,4.07a64,64,0,0,0-44.94,0L116.76,35.86A32,32,0,0,0,96,65.82V176A128,128,0,0,0,224,304ZM184,71.67a5,5,0,0,1,5-5h21.67V45a5,5,0,0,1,5-5h16.66a5,5,0,0,1,5,5V66.67H259a5,5,0,0,1,5,5V88.33a5,5,0,0,1-5,5H237.33V115a5,5,0,0,1-5,5H215.67a5,5,0,0,1-5-5V93.33H189a5,5,0,0,1-5-5ZM144,160H304v16a80,80,0,0,1-160,0Z" />
                </svg>
              }
              text="Medición de glucosa y control de parámetros básicos de salud" 
            />
            <ServiceCard 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 004.25 22.5h15.5a1.875 1.875 0 001.865-2.071l-1.263-12a1.875 1.875 0 00-1.865-1.679H16.5V6a4.5 4.5 0 10-9 0zM12 3a3 3 0 00-3 3v.75h6V6a3 3 0 00-3-3zm-3 8.25a3 3 0 106 0v-.75a.75.75 0 011.5 0v.75a4.5 4.5 0 11-9 0v-.75a.75.75 0 011.5 0v.75z" clipRule="evenodd" />
                </svg>
              }
              text="Click and collect: pedidos por whatsapp con recogida rápida en farmacia." 
            />
            <ServiceCard 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                  <path d="M350.85 129c25.97 4.67 47.27 18.67 63.92 42 14.65 20.67 24.64 46.67 29.96 78 4.67 28.67 4.32 57.33-1 86-7.99 47.33-23.97 87-47.94 119-28.64 38.67-64.59 58-107.87 58-10.66 0-22.3-3.33-34.96-10-8.66-5.33-18.31-8-28.97-8s-20.3 2.67-28.97 8c-12.66 6.67-24.3 10-34.96 10-43.28 0-79.23-19.33-107.87-58-23.97-32-39.95-71.67-47.94-119-5.32-28.67-5.67-57.33-1-86 5.32-31.33 15.31-57.33 29.96-78 16.65-23.33 37.95-37.33 63.92-42 15.98-2.67 37.95-.33 65.92 7 23.97 6.67 44.28 14.67 60.93 24 16.65-9.33 36.96-17.33 60.93-24 27.98-7.33 49.96-9.67 65.94-7zm-54.94-41c-9.32 8.67-21.65 15-36.96 19-10.66 3.33-22.3 5-34.96 5l-14.98-1c-1.33-9.33-1.33-20 0-32 2.67-24 10.32-42.33 22.97-55 9.32-8.67 21.65-15 36.96-19 10.66-3.33 22.3-5 34.96-5l14.98 1 1 15c0 12.67-1.67 24.33-4.99 35-3.99 15.33-10.31 27.67-18.98 37z" />
                </svg>
              }
              text="Nos especializamos en suplementación y dietoterapia para abordar de manera integral las necesidades de cada paciente." 
            />
            <ServiceCard 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" fill="currentColor">
                  <path d="M205.22 22.09c-7.94-28.78-49.44-30.12-58.44 0C100.01 179.85 0 222.72 0 333.91 0 432.35 78.72 512 176 512s176-79.65 176-178.09c0-111.75-99.79-153.34-146.78-311.82zM176 448c-61.75 0-112-50.25-112-112 0-8.84 7.16-16 16-16s16 7.16 16 16c0 44.11 35.89 80 80 80 8.84 0 16 7.16 16 16s-7.16 16-16 16z" />
                </svg>
              }
              text="Asesoramiento experto en dermofarmacia, con una gran selección de marcas." 
            />
            <ServiceCard 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" d="M12 2.25a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM12 6a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0V6.75A.75.75 0 0112 6zm-5.25 6a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H7.5a.75.75 0 01-.75-.75zm9.75 0a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5a.75.75 0 01-.75-.75zM12 15a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0112 15zm0 4.5a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75z" clipRule="evenodd" />
                </svg>
              }
              text="Perforación estéril del lóbulo de oreja de manera segura e indolora." 
            />
            <ServiceCard 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" d="M12 3.75a.75.75 0 01.75.75v6.75h6.75a.75.75 0 010 1.5h-6.75v6.75a.75.75 0 01-1.5 0v-6.75H4.5a.75.75 0 010-1.5h6.75V4.5a.75.75 0 01.75-.75z" clipRule="evenodd" />
                </svg>
              }
              text="Gran portfolio de soluciones oftalmológicas, somos la farmacia referencia de la zona." 
            />
            <ServiceCard 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10.5 4.5h3v2h-3v-2zM4.5 9h15v2h-15v-2zM4.5 13.5h15v2h-15v-2zM7.5 18h9v2h-9v-2z" />
                </svg>
              }
              text="Atención en varios idiomas." 
            />
          </div>
        </div>
      </section>

      {/* Banner Parallax */}
      <section 
        className="relative py-32 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: 'url("https://tupedidofacil.com/wp/wp-content/uploads/2023/03/pedidos-por-whatsapp.jpg")' }}
      >
        <div className="absolute inset-0 bg-[#729c62]/85"></div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">
            HAZ TU PEDIDO ONLINE.
          </h2>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-10 tracking-tight">
            RECÓGELO EN LA FARMACIA.
          </h2>
          <a 
            href="#" 
            className="inline-block bg-white text-brand-navy px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg text-lg"
          >
            Haz tu pedido online
          </a>
        </div>
      </section>

      {/* Marcas Section */}
      <section id="marcas" className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4 lg:px-16 text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-extrabold text-brand-navy">Nuestras marcas</h3>
        </div>
        
        <div className="relative w-full overflow-hidden flex">
          <div className="flex animate-marquee items-center gap-24 px-12 shrink-0 w-max opacity-80 hover:opacity-100 transition-opacity">
            {/* Block 1 */}
            <div className="flex gap-24 items-center shrink-0">
              <span className="text-3xl font-extrabold tracking-widest text-black">VICHY</span>
              <span className="text-3xl font-light font-serif text-black">Superlativa</span>
              <span className="text-3xl font-bold text-gray-700">PRANARŌM</span>
              <span className="text-2xl font-normal tracking-widest text-gray-800">KOCOSTAR</span>
              <span className="text-4xl font-black bg-black text-white px-2 py-1">NHCO</span>
              <span className="text-3xl font-extrabold text-blue-600">ISDIN</span>
              <span className="text-3xl font-bold text-blue-900">CeraVe</span>
              <span className="text-3xl font-light text-blue-400">La Roche-Posay</span>
            </div>
            {/* Block 2 (Duplicate for loop) */}
            <div className="flex gap-24 items-center shrink-0">
              <span className="text-3xl font-extrabold tracking-widest text-black">VICHY</span>
              <span className="text-3xl font-light font-serif text-black">Superlativa</span>
              <span className="text-3xl font-bold text-gray-700">PRANARŌM</span>
              <span className="text-2xl font-normal tracking-widest text-gray-800">KOCOSTAR</span>
              <span className="text-4xl font-black bg-black text-white px-2 py-1">NHCO</span>
              <span className="text-3xl font-extrabold text-blue-600">ISDIN</span>
              <span className="text-3xl font-bold text-blue-900">CeraVe</span>
              <span className="text-3xl font-light text-blue-400">La Roche-Posay</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonios Section */}
      <section id="opiniones" className="py-24 bg-brand-light overflow-hidden">
        <div className="container mx-auto px-4 lg:px-16 text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-secondary uppercase mb-4">Testimonios</h2>
          <h3 className="text-4xl font-extrabold text-brand-navy">Lo que dicen nuestros pacientes</h3>
        </div>
        
        <div className="relative overflow-hidden flex group py-4 carousel-viewport">
          <div className="flex animate-snap-marquee items-stretch gap-6 shrink-0 w-max group-hover:[animation-play-state:paused]">
            <TestimonialCard 
              name="Lucia"
              text="Vivo por la zona de Argüelles y desde que descubrí esta farmacia no voy a otra. Jose María me ha asesorado varias veces con dudas sobre medicación y siempre con mucha paciencia y profesionalidad."
            />
            <TestimonialCard 
              name="Mani"
              text="Muy buena atención y trato cercano. Fui con dudas sobre qué tomar para una contractura muscular y me explicaron todo con mucha claridad, resolviendo mis preguntas con calma y profesionalidad."
            />
            <TestimonialCard 
              name="Sebas Cañadilla"
              text="Para mí es la mejor farmacia en Argüelles sin duda. Llevo tiempo yendo y siempre recibo una atención muy cercana. Lucía suele atenderme y se toma el tiempo necesario para explicarte todo."
            />
            <TestimonialCard 
              name="Añade aquí un nombre"
              text="[Añade aquí el texto de la cuarta mejor reseña de Google. Puedes copiarlo y pegarlo directamente en este archivo.]"
            />
            <TestimonialCard 
              name="Añade aquí un nombre"
              text="[Añade aquí el texto de la quinta mejor reseña de Google. Puedes copiarlo y pegarlo directamente en este archivo.]"
            />
            <TestimonialCard 
              name="Añade aquí un nombre"
              text="[Añade aquí el texto de la sexta mejor reseña de Google. Puedes copiarlo y pegarlo directamente en este archivo.]"
            />
            {/* Duplicates for perfect looping */}
            <TestimonialCard 
              name="Lucia"
              text="Vivo por la zona de Argüelles y desde que descubrí esta farmacia no voy a otra. Jose María me ha asesorado varias veces con dudas sobre medicación y siempre con mucha paciencia y profesionalidad."
            />
            <TestimonialCard 
              name="Mani"
              text="Muy buena atención y trato cercano. Fui con dudas sobre qué tomar para una contractura muscular y me explicaron todo con mucha claridad, resolviendo mis preguntas con calma y profesionalidad."
            />
            <TestimonialCard 
              name="Sebas Cañadilla"
              text="Para mí es la mejor farmacia en Argüelles sin duda. Llevo tiempo yendo y siempre recibo una atención muy cercana. Lucía suele atenderme y se toma el tiempo necesario para explicarte todo."
            />
            <TestimonialCard 
              name="Añade aquí un nombre"
              text="[Añade aquí el texto de la cuarta mejor reseña de Google. Puedes copiarlo y pegarlo directamente en este archivo.]"
            />
            <TestimonialCard 
              name="Añade aquí un nombre"
              text="[Añade aquí el texto de la quinta mejor reseña de Google. Puedes copiarlo y pegarlo directamente en este archivo.]"
            />
            <TestimonialCard 
              name="Añade aquí un nombre"
              text="[Añade aquí el texto de la sexta mejor reseña de Google. Puedes copiarlo y pegarlo directamente en este archivo.]"
            />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section id="contacto" className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-brand-primary uppercase mb-4">Encuéntranos</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-brand-navy mb-6">Estamos en Argüelles, Madrid</h3>
            <p className="text-lg text-gray-500">
              A dos pasos del metro Argüelles y del Parque del Oeste. Ven cuando quieras.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-5xl mx-auto">
            {/* Contact List */}
            <div className="space-y-8 flex flex-col justify-center mx-auto lg:mx-0 w-full max-w-md">
              <div className="flex items-center gap-6">
                <div className="w-7 h-7 shrink-0 text-brand-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" fill="currentColor">
                    <path d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z" />
                  </svg>
                </div>
                <p className="text-brand-navy text-[17px]">C. de Sta. Cruz de Marcenado, 30, Centro,<br/>28015 Madrid</p>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-7 h-7 shrink-0 text-brand-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                    <path d="M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z" />
                  </svg>
                </div>
                <p className="text-brand-navy text-[17px]">915 59 78 57</p>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-7 h-7 shrink-0 text-brand-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                    <path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z" />
                  </svg>
                </div>
                <p className="text-brand-navy text-[17px]">farmaciacontrerasalarcon@gmail.com</p>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-7 h-7 shrink-0 text-brand-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                    <path d="M256,8C119,8,8,119,8,256S119,504,256,504,504,393,504,256,393,8,256,8Zm92.49,313h0l-20,25a16,16,0,0,1-22.49,2.5h0l-67-49.72a40,40,0,0,1-15-31.23V112a16,16,0,0,1,16-16h32a16,16,0,0,1,16,16V256l58,42.5A16,16,0,0,1,348.49,321Z" />
                  </svg>
                </div>
                <p className="text-brand-navy text-[17px]">Lun–Vie: 9:00–21:00<br/>Sábado: 09:30–14:00</p>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-7 h-7 shrink-0 text-brand-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
                    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                  </svg>
                </div>
                <p className="text-brand-navy text-[17px]">@farmacontrerasalarcon</p>
              </div>

              <div className="pt-2">
                <a 
                  href="https://maps.google.com/maps?q=Farmacia%20contreras%20alarcon%20madrid"
                  target="_blank"
                  className="inline-block bg-brand-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-[#8eb87d] transition-colors"
                >
                  Cómo llegar
                </a>
              </div>
            </div>
            
            {/* Map */}
            <div className="h-[450px] w-full rounded-3xl overflow-hidden shadow-lg border border-gray-100">
              <iframe 
                src="https://maps.google.com/maps?q=Farmacia%20contreras%20alarcon%20madrid&t=m&z=16&output=embed&iwloc=near" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de Farmacia Contreras Alarcón"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// Subcomponents
function ServiceCard({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-50 flex flex-col items-center text-center hover:shadow-md transition-shadow duration-300 h-full">
      <div className="h-12 w-full mb-6 text-brand-primary opacity-80 flex items-center justify-center [&>svg]:h-full [&>svg]:w-auto [&>svg]:max-w-[3rem]">
        {icon}
      </div>
      <h4 className="font-bold text-brand-navy leading-tight text-[15px]">{text}</h4>
    </div>
  );
}

function TestimonialCard({ name, text }: { name: string, text: string }) {
  return (
    <div 
      className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 shrink-0 whitespace-normal text-left flex flex-col justify-between"
      style={{ width: 'var(--card-width)' }}
    >
      <div>
        <div className="text-yellow-400 text-xl mb-4">★★★★★</div>
        <p className="text-brand-text italic mb-6">"{text}"</p>
      </div>
      <div className="flex items-center gap-3 mt-auto">
        <div className="w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center text-white font-bold shrink-0">
          {name.charAt(0)}
        </div>
        <div>
          <h5 className="font-bold text-brand-dark leading-tight">{name}</h5>
          <p className="text-xs text-gray-500">Google Review</p>
        </div>
      </div>
    </div>
  );
}
