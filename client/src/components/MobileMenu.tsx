import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { WhatsAppIcon } from './Brand';

interface MobileMenuProps {
  tabs: Array<{ id: string; label: string; icon: any }>;
  activeTab: string;
  onTabChange: (tabId: string) => void;
  whatsappUrl: string;
}

export default function MobileMenu({ tabs, activeTab, onTabChange, whatsappUrl }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const handleTabClick = (tabId: string) => {
    onTabChange(tabId);
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 right-4 z-[55] w-11 h-11 rounded-full bg-black/60 backdrop-blur border border-[#FF2E4A]/40 flex flex-col items-center justify-center gap-1.5"
        aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={isOpen}
        aria-controls="menu-mobile"
      >
        {isOpen ? (
          <X className="w-5 h-5 text-[#FF2E4A]" />
        ) : (
          <>
            <span className="w-5 h-0.5 bg-[#FF2E4A] rounded-full" />
            <span className="w-5 h-0.5 bg-[#FF2E4A] rounded-full" />
            <span className="w-5 h-0.5 bg-[#FF2E4A] rounded-full" />
          </>
        )}
      </button>

      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <nav
        id="menu-mobile"
        aria-label="Menu"
        aria-hidden={!isOpen}
        inert={!isOpen ? true : undefined}
        className={`fixed top-0 right-0 h-[100dvh] w-[min(20rem,85vw)] bg-gradient-to-b from-black to-[#14000a] border-l border-[#FF2E4A]/20 z-50 md:hidden transition-transform duration-300 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="pt-6 px-6 pb-6 border-b border-[#FF2E4A]/20">
          <h2 className="text-lg font-bold text-white display-font">MENU</h2>
        </div>

        <div className="pt-6 px-6 space-y-3 flex-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              aria-current={activeTab === tab.id ? 'page' : undefined}
              className={`w-full px-5 py-4 rounded-xl font-bold text-sm text-left transition-all duration-300 display-font ${
                activeTab === tab.id
                  ? 'bg-[#FF2E4A] text-white shadow-lg shadow-[#FF2E4A]/40'
                  : 'text-white hover:bg-[#FF2E4A]/10 border border-white/10 hover:border-[#FF2E4A]/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] text-black font-bold display-font py-4"
          >
            <WhatsAppIcon className="w-5 h-5" /> CONTRATAR
          </a>
        </div>
      </nav>
    </>
  );
}
