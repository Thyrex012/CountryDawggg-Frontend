// import countryDawgggVid from '../../assets/countrydawggg-vid.MP4';

function CountryDawgggVid() {
    const welcomeMessage = 'Welcome to the future with CountryDawggg ✦ ';
    
    return <div>
        <video className="w-full" src={"https://pub-3ad092f633014205937715a58168ca6a.r2.dev/videos/Countrydawgggg-campain-shortened.mp4"} autoPlay muted loop playsInline></video>
        <div className="future-marquee" aria-label="Welcome to the future with CountryDawggg">
            <div className="future-marquee__track">
                <span>{welcomeMessage.repeat(5)}</span>
                <span aria-hidden="true">{welcomeMessage.repeat(5)}</span>
            </div>
        </div>
    </div>
}

export default CountryDawgggVid
