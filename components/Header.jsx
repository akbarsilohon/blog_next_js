'use client';

import Link from "next/link";
import Image from "next/image";
import { usePathname } from 'next/navigation';
import { useState, useEffect  } from 'react';

export function Header({config}){
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    return (
        <>
            <header className="header" id="header">
                <div className="headerInner">
                    <div className="header_left">
                        <span className="menuOpen" id="menuOpen" onClick={() => setIsOpen(true)}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px">
                                <path d="M3,21V19H15v2H3Zm0-4V15H21v2H3Zm2-4q-0.83,0-1.41-0.59T3,11V5Q3,4.17 3.59,3.59T5,3H19q0.83,0 1.41,0.59T21,5v6q0,0.82-0.59,1.41T19,13H5Zm0-2H19V5H5v6Zm0,0V5v6Z"/>
                            </svg>
                        </span>
                        <Link href="/" className="header_brand_link">
                            <Image
                                src={config.logoHeader}
                                alt={config.namaSitus}
                                className="brandImage"
                                width={300}
                                height={60}
                                loading="eager"
                            />
                        </Link>
                    </div>

                    <nav className="header_mid">
                        {config?.navLinks?.map((link, index) => {
                            const isActive = pathname === link.url;
                            return(
                                <Link key={index} href={link.url} className={`navlink ${isActive ? 'active' : ''}`}>
                                    <span className="menu_name">{link.name}</span>
                                </Link>
                            )
                        })}
                    </nav>

                    <Link href="/blog" className="actionHeader">
                        Blog
                    </Link>
                </div>
            </header>
            <div className="header_spacer"></div>
            <div className={`flexboxMenu ${isOpen ? 'show' : ''}`} id="fexboxMenu">
                <div className="flexboxHeader">
                    <Link className="flextoHome" href="/">
                        <Image
                            src={config.logoHeader}
                            alt={config.namaSitus}
                            className="flexBrand"
                            width={394}
                            height={80}
                            loading="eager"
                        />
                    </Link>

                    <span className="menuClose" id="closeMenu" onClick={() => setIsOpen(false)}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f">
                            <path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z"/>
                        </svg>
                    </span>
                </div>

                <div className="flexboxBody2">
                    {config.flexboxMenus?.map((menu, idx) => (
                        <div key={idx} className="flexboxGroup">
                            <Link href={menu.url || '#'} className="flexboxItem">
                                {menu.icon && <i className={`${menu.icon}`}></i>}
                                <span className="TextMenu">{menu.name}</span>
                            </Link>

                            { menu.submenus && menu.submenus.length > 0 && (
                                <div className="submenuGroup">
                                    {menu.submenus.map((sub, subIdx) => (
                                        <Link key={subIdx} href={sub.url} className="submenuItem">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px">
                                                <path d="M14,18l-1.4-1.45L16.15,13H4V11H16.15L12.6,7.45L14,6l6,6l-6,6Z"/>
                                            </svg>
                                            <span className="submenuName">{sub.name}</span>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export function HeaderSkeleton(){
    return (
        <>
            <header className="header" id="header">
                <div className="headerInner">
                    <div className="header_left">
                        <span className="myskeleton skele_menuopen"></span>
                        <span className="myskeleton skele_brand"></span>
                    </div>
                    <nav className="header_mid">
                        <span className="myskeleton skele_menuitem"></span>
                        <span className="myskeleton skele_menuitem"></span>
                        <span className="myskeleton skele_menuitem"></span>
                        <span className="myskeleton skele_menuitem"></span>
                    </nav>
                    <span className="myskeleton skele_haction"></span>
                </div>
            </header>
            <div className="header_spacer"></div>
        </>
    );
}