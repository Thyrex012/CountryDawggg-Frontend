import countryDawgggLogo from '../../assets/countrydawggg-logo.PNG';

function FooterSection(){
    return <footer className="bg-red-500 text-white">
        <div className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">

                {/* Social media */}
                <div className="flex flex-col items-center gap-3 md:items-start">
                    <h3 className="font-mono text-sm font-bold uppercase tracking-widest">
                        Follow And Contact
                    </h3>

                    <div className="flex gap-5 font-mono text-sm">
                        <a
                            href="https://www.instagram.com/countrydawggg/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white transition-opacity hover:opacity-70"
                        >
                            Instagram
                        </a>

                        <a
                            href="https://www.tiktok.com/@countrydawggg"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white transition-opacity hover:opacity-70"
                        >
                            TikTok
                        </a>

                        <a
                            href="https://t.me/L3VI04"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white transition-opacity hover:opacity-70"
                        >
                            Telegram (Owner)
                        </a>
                    </div>
                </div>

                {/* Brand */}
                <div>
                    <img
                        className="z-10 w-64"
                        src={countryDawgggLogo}
                        alt="Country Dawggg logo"
                    />
                </div>

                {/* Payment methods */}
                <div className="flex flex-col items-center gap-3 md:items-start">
                    <h3 className="font-mono text-sm font-bold uppercase tracking-widest">
                        Payment Methods
                    </h3>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                        <span className="rounded-sm bg-white px-3 py-2 font-bold text-blue-700">
                            ABA
                        </span>

                        <span className="rounded-sm bg-white px-3 py-2 font-bold text-blue-900">
                            ACLEDA
                        </span>

                        <span className="rounded-sm bg-white px-3 py-2 font-bold text-red-600">
                            Cash on Delivery
                        </span>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="mt-8 border-t border-white/30 pt-4 text-center">
                <p className="font-mono text-xs">
                    © {new Date().getFullYear()} CountryDawggg. All rights reserved.
                </p>
            </div>
        </div>
    </footer>
}

export default FooterSection