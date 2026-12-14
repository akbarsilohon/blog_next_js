import Image from "next/image";
import Link from "next/link";

export function Hero({config}){
    const hero = config.heroSite;
    return (
        <section className="section_hero">
            <div className="heroInner">
                <div className="heroLeft">
                    <span className="hero_badge">{hero.badge}</span>
                    <h1 className="heroTitle">{hero.title}</h1>
                    <p className="heroDesc">{hero.tagLine}</p>
                    <Link href={hero.linkAction} className="hero_action">
                        <span className="hero_actext">{hero.textAction}</span>
                    </Link>
                </div>
                <div className="heroRight">
                    <Image
                        src={hero.image}
                        alt={hero.title}
                        className="heroImage"
                        width={150}
                        height={150}
                        loading="eager"
                    />
                </div>
            </div>
        </section>
    );
}