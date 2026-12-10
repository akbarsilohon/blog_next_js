import Link from 'next/link';
import Image from 'next/image';

export default function Footer({config}){
    const footer = config?.siteFooter || {};
    return (
        <footer className="footer">
            <div className="footerInner">
                <div className="footerLeft">
                    <Link href="/" className='foorerHomes'>
                        <Image
                            src={footer.footerLogo}
                            className='footerBrand'
                            alt={config?.namaSitus || 'Silohon'}
                            width={280}
                            height={60}
                            loading='lazy'
                        />
                    </Link>

                    <p className="footerDesc">{footer.footerDesc}</p>
                </div>
                <div className="footerRight">
                    {footer.footerWidgets?.map((widget, idx) => (
                        <div key={idx} className="widgetCol">
                            <span className="widgetTitle">{widget.name}</span>
                            <ul className="listItemWg">
                                {widget.items?.map((item, itemIdx) => (
                                <li key={itemIdx}>
                                    <Link href={item.url} className="itemWg">
                                        {item.name}
                                    </Link>
                                </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
            <div className="footerBottom">
                <p>©2026 Copyright {config.namaSitus}. All Reserved.</p>
            </div>
        </footer>
    );
}