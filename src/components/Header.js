import BulbToggle from './BulbToggle';
import Switch from './Switch';
import BubbleMenu from './BubbleMenu';

const MENU_ITEMS = [
  {
    label: 'inicio',
    href: '/',
    ariaLabel: 'Ir al inicio',
    rotation: -6,
    hoverStyles: { bgColor: '#FFCC00', textColor: '#040316' }
  },
  {
    label: 'sobre mí',
    href: '/about',
    ariaLabel: 'Sobre mí',
    rotation: 6,
    hoverStyles: { bgColor: '#130bf4', textColor: '#fbfbfe' }
  },
  {
    label: 'proyectos',
    href: '/projects',
    ariaLabel: 'Proyectos',
    rotation: 5,
    hoverStyles: { bgColor: '#FF3366', textColor: '#fbfbfe' }
  },
  {
    label: 'contacto',
    href: '#contacto',
    ariaLabel: 'Contacto',
    rotation: -6,
    hoverStyles: { bgColor: '#00D68F', textColor: '#040316' }
  }
];

export default function Header() {
  return (
    <>
      <BubbleMenu
        logo={
          <span className="font-heading font-bold text-xl tracking-tight whitespace-nowrap">
            ChariLi
          </span>
        }
        items={MENU_ITEMS}
        menuAriaLabel="Alternar menú de navegación"
        menuBg="var(--bg-color)"
        menuContentColor="var(--text-color)"
        useFixedPosition={true}
        animationEase="back.out(1.5)"
        animationDuration={0.35}
        staggerDelay={0.1}
        mobileFooter={
          <div className="scale-[55%] border-2 border-text bg-background rounded-xl p-2 shadow-lg">
            <Switch />
          </div>
        }
      />
      <div className="hidden md:block z-[100] relative">
        <BulbToggle />
      </div>
    </>
  );
}
