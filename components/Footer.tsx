
import React from 'react';
import { BRAND_NAME, PHONE_NUMBER, ADDRESS, STUDIO_NAME, WHATSAPP_DIRECT } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-[#c19a6b] rounded-lg flex items-center justify-center text-black font-black text-xl">
                IA
              </div>
              <span className="text-2xl font-bold tracking-tighter text-white uppercase">{BRAND_NAME}</span>
            </div>
            <p className="text-gray-500 max-w-sm leading-relaxed mb-4">
              {STUDIO_NAME} - סטודיו לאומנות. 
              סדנאות אומנות יוקרתיות לגברים שרוצים להתחבר, ליצור ולהשתחרר. 
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm text-right">צרו קשר</h4>
            <ul className="space-y-4 text-gray-500 text-right">
              <li className="flex items-center justify-end gap-3">
                <a href={WHATSAPP_DIRECT} target="_blank" rel="noopener noreferrer" className="bg-green-600/20 text-green-500 p-1 rounded hover:bg-green-600 hover:text-white transition-all">
                   <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.483 8.413-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.499-5.688-1.447l-6.308 1.654zm6.222-3.661c1.589.943 3.139 1.439 4.78 1.44 5.432.002 9.85-4.417 9.853-9.85.002-2.634-1.025-5.109-2.892-6.976-1.866-1.867-4.341-2.894-6.974-2.895-5.432 0-9.85 4.418-9.853 9.851-.001 1.738.487 3.432 1.414 4.931l-1.073 3.916 4.026-1.057zm12.082-6.541c-.331-.166-1.956-.966-2.259-1.076-.303-.11-.524-.165-.744.165-.221.331-.856 1.076-1.049 1.3-.193.221-.386.248-.717.083-.331-.166-1.4-.515-2.667-1.644-1.012-.903-1.694-2.019-1.893-2.35-.199-.331-.021-.51.145-.675.15-.148.331-.386.497-.579.166-.193.221-.331.331-.552.11-.221.055-.414-.028-.579-.083-.166-.744-1.792-1.021-2.454-.269-.651-.542-.562-.744-.572-.193-.01-.414-.012-.635-.012s-.579.083-.883.414c-.303.331-1.159 1.132-1.159 2.759s1.214 3.197 1.379 3.418c.165.221 2.39 3.65 5.789 5.117.808.349 1.44.557 1.93.714.811.257 1.549.221 2.132.135.65-.097 1.956-.8 2.232-1.572.276-.773.276-1.435.193-1.573-.083-.138-.303-.221-.634-.387z"/></svg>
                </a>
                <a href={`tel:${PHONE_NUMBER}`} className="hover:text-white transition-colors">{PHONE_NUMBER}</a>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </li>
              <li className="flex items-center justify-end gap-2">
                 {ADDRESS}
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 text-gray-500 text-xs flex justify-between items-center">
          <div>
            © {new Date().getFullYear()} {BRAND_NAME}. סטודיו {STUDIO_NAME}.
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">תקנון</a>
            <a href="#" className="hover:text-white transition-colors">פרטיות</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
