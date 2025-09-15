import React from "react";

function Kino({name, imgSrc, gatunek, wiek, opis, godzina}) {
    return (
        <div className="kino-section">
            <img src={imgSrc} alt={name} className="kino-image" />
            <div className="kino-info">
                <b>{name}</b>
                <div>{gatunek}</div>
                <div className="wiek">{wiek}</div>
                <i>{opis}</i>
                <div className="godziny">
                    {godzina.map((g, index) => (
                        <span key={index} className="godzina-label">{g}</span>
                    ))}
                </div>
            </div>
        </div>
    )
}

function MovieList() {
    return(
        <div className="kino-row">
            <Kino
                name="DOWNTOWN ABBEY. WIELKI FINAŁ"
                imgSrc="https://www.stylowy.net/data/film/38/3857_500x720.jpg"
                gatunek="obyczajowy"
                wiek="od lat 13"
                opis="Finałowa część opowiada o losach rodziny i posiadłości w Anglii w latach 30. XX wieku, kiedy Lady Mary staje w centrum publicznego skandalu, a rodzina boryka się z problemami finansowymi. Crawleyowie..."
                godzina={["16:00", "18:30"]} />
            <Kino
                name="EDEN"
                imgSrc="https://www.stylowy.net/data/film/38/3856_500x720.jpg"
                gatunek="thriller"
                wiek="od lat 15"
                opis="Prawdziwa historia grupy śmiałków, którzy szukając raju znaleźli piekło. Gwiazdorska obsada, epicki rozmach i szokująca intryga w dramatycznej opowieści o ucieczce od cywilizacji. Niemiecki..."
                godzina={["19:15"]} />
            <Kino
                name="NIESAMOWITE PRZYGODY SKARPETEK 2"
                imgSrc="https://www.stylowy.net/data/film/38/3872_500x720.jpg"
                gatunek="animacja"
                wiek="od lat 4"
                opis="Wielki powrót skarpetek! Nietypowi bohaterzy bestsellerowych książek dla dzieci ponownie na wielkim ekranie w zupełnie nowych przygodach! Razem z nimi przebiegniemy cały świat, podbijemy Hollywood..."
                godzina={["16:15"]} />
            <Kino
                name="OBECNOŚĆ 4: OSTATNIE NAMASZCZENIE"
                imgSrc="https://www.stylowy.net/data/film/38/3852_500x720.jpg"
                gatunek="horror"
                wiek="od lat 15"
                opis="Obecność 4: Ostatnie namaszczenie to następny fascynujący rozdział kultowego uniwersum kinowego Obecność, opartego na prawdziwych wydarzeniach. W tej sugestywnej i mrożącej krew w..."
                godzina={["09:00", "17:30", "20:30"]} />
            <Kino
                name="TRIUMF SERCA"
                imgSrc="https://www.stylowy.net/data/film/38/3855_500x720.jpg"
                gatunek="biograficzny, religijny"
                wiek="od lat 16"
                opis="W trzeciej części komediowego hitu „Teściowie” ponownie spotykamy się z rodziną, która tym razem zjeżdża się do spokojnego ośrodka na prowincji na chrzciny. Wanda i Tadeusz organizują uroczystość,..."
                godzina={["16:45"]} />
            <Kino
                name="TEŚCIOWIE"
                imgSrc="https://www.stylowy.net/data/film/38/3833_500x720.jpg"
                gatunek="komedia"
                wiek="od lat 15"
                opis="Poruszający dramat oparty na prawdziwej historii św. Maksymiliana Marii Kolbego – franciszkanina, który w obozie koncentracyjnym Auschwitz oddał życie za współwięźnia. Film amerykańskiego reżysera..."
                godzina={["16:00", "18:00", "20:15"]} />
        </div>
    )
}

export default MovieList;