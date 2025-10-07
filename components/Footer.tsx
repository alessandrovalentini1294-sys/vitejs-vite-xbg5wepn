import { MapPin, Phone, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-judo-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Grid principale responsive */}
        <div className="py-8 sm:py-10 md:py-12 grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
          {/* Colonna sinistra: LOGO3 BIANCO + testo */}
          <div className="col-span-2 flex flex-col justify-between h-full">
            <div className="flex items-center mb-3">
              <img 
                src="/assets/src/logo3bianco.svg" 
                alt="Logo Judo Rieti" 
                className="h-16 md:h-20 w-auto object-contain"
              />
            </div>
            <p className="text-gray-300 text-sm sm:text-sm leading-relaxed mb-0">
              Da oltre 15 anni formiamo campioni di judo e, soprattutto, persone migliori.
            </p>
            <p className="text-gray-300 text-xs sm:text-sm leading-snug mb-0">
              道場 (Dōjō) significa “luogo di allenamento”, dove corpo e mente crescono insieme.
            </p>
            <p className="text-gray-300 text-xs sm:text-sm leading-snug mb-0">
              柔道 (Jūdō) è “la via della cedevolezza”, l’arte di usare la forza con equilibrio e rispetto.
            </p>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-0">
              Unisciti alla nostra famiglia e scopri il Judo a 360°.
            </p>
          </div>

          {/* Colonna destra: LINK RAPIDI + CONTATTI */}
          <div className="col-span-2 flex flex-col justify-between h-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 h-full">
              {/* Quick Links */}
              <div>
                <h4 className="text-white font-display font-bold text-lg sm:text-xl mb-2 tracking-wide">LINK RAPIDI</h4>
                <ul className="space-y-2 text-sm sm:text-base">
                  <li><a href="#home" className="text-gray-300 hover:text-[#3C69AE] transition-colors">Home</a></li>
                  <li><a href="#corsi" className="text-gray-300 hover:text-[#3C69AE] transition-colors">I Nostri Corsi</a></li>
                  <li><a href="#chi-siamo" className="text-gray-300 hover:text-[#3C69AE] transition-colors">Chi Siamo</a></li>
                  <li><a href="#galleria" className="text-gray-300 hover:text-[#3C69AE] transition-colors">Galleria</a></li>
                  <li><a href="#contatti" className="text-gray-300 hover:text-[#3C69AE] transition-colors">Contatti</a></li>
                </ul>
              </div>

              {/* Contatti */}
              <div>
                <h4 className="text-white font-display font-bold text-lg sm:text-xl mb-2 tracking-wide">CONTATTI</h4>
                <div className="space-y-2 text-sm sm:text-base">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-[#3C69AE] mt-1" />
                    <div className="text-gray-300">
                      Via Isonzo, 115<br />02100 Rieti, RI
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-[#3C69AE]" />
                    <span className="text-gray-300">+39 320 419 6999</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-[#3C69AE]" />
                    <span className="text-gray-300">info@judorieti.it</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Riga loghi allineati con la griglia principale */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 mt-4 sm:mt-6 md:mt-8">
          {/* Fijlkam sotto logo3bianco */}
          <div className="col-span-2 flex justify-start">
            <img 
              src="/assets/src/fijlkambianco.png" 
              alt="FIJLKAM Logo" 
              className="w-64 sm:w-80 md:w-[24rem] lg:w-[28rem] object-contain"
            />
          </div>
          {/* Logo1bianca sotto Link Rapidi */}
          <div className="col-span-2 flex justify-end">
            <img 
              src="/assets/src/logo1bianca.svg" 
              alt="Logo Judo Rieti" 
              className="w-64 sm:w-80 md:w-[22rem] lg:w-[26rem] object-contain"
            />
          </div>
        </div>

        {/* Bottom Bar responsive */}
        <div className="border-t border-gray-700 py-3 sm:py-4 md:py-5 mt-4 sm:mt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-1 md:space-y-0">
            <div className="text-gray-400 text-sm sm:text-base md:text-[13px] text-center md:text-left">
              © {currentYear} Judo Rieti. Tutti i diritti riservati.
            </div>
            <div className="flex flex-wrap justify-center md:justify-end items-center space-x-2 sm:space-x-3 text-gray-400 text-sm sm:text-base md:text-[13px]">
              <span>Fatto con</span>
              <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-[#3C69AE]" />
              <span>per la comunità judoka di Rieti</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
