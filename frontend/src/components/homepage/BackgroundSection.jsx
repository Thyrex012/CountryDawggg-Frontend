// import scrawnySkateboard from "../../assets/scrawny-skatboard-riding.mp4";
import FooterSection from "./FooterSection";

function BackgroundSection() {
    return (
        <div>
            <div className="flex flex-col mt-10 items-center justify-center text-black">
                <h1 className="
                    max-w-4xl
                    text-center
                    font-mono
                    font-black
                    text-5xl
                    uppercase
                    tracking-widest
                    leading-tight
                    mt-20
                ">
                    Proud Cambodian brand,
                    ready to make a difference
                    in clothing
                </h1>
            </div>
            <section className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-6 py-14 md:grid-cols-2 md:items-stretch md:gap-12 lg:px-8">
                <div className="flex flex-col justify-center rounded-sm border border-black bg-red-600 p-8 text-white shadow-[8px_8px_0_0_#000] md:p-10">
                    <p className="font-mono text-xs font-bold tracking-[0.24em] uppercase">
                        A LITTLE ABOUT US
                    </p>
                    <h2 className="mt-5 font-mono text-3xl font-black leading-tight uppercase md:text-4xl">
                        Made for the ones who move their own way.
                    </h2>
                    <p className="mt-6 max-w-lg text-base leading-relaxed md:text-lg">
                        CountryDawggg began with a belief that everyday clothing shouldn't be simple and mundane.
                        Shaped by street culture, and the people around us, we make pieces that feel great and stylish.
                        Those that won always comes from those that try, never stop trying and believing in yourself.
                    </p>
                    <p className="mt-5 font-mono text-sm font-bold uppercase tracking-wide">
                        Against the Ordinary
                    </p>
                </div>
                <div className="relative min-h-80 overflow-hidden rounded-sm bg-black shadow-[8px_8px_0_0_#e53935] md:min-h-full">
                    <video
                        className="absolute inset-0 h-full w-full object-cover"
                        src={"https://pub-3ad092f633014205937715a58168ca6a.r2.dev/videos/Skrawny-Skateboard-Riding.mp4"}
                        autoPlay
                        muted
                        loop
                        playsInline
                        aria-label="A skateboarder riding"
                    />
                </div>
            </section>
            <FooterSection/>
        </div>
    )
}

export default BackgroundSection
