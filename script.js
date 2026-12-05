let history = []; 
function showPage(html){
history.push(html);
document.body.innerHTML=html;
}

function archive(){
        document.getElementById("archive_movies").style.display = 'block';
        document.getElementById("list").style.display = 'block';
        document.getElementById("everything_html").style.display = 'none';
        document.getElementById("buttonreload").style.display = 'none';

}

function back_button() {
        document.getElementById("everything_html").style.display = 'block';
        document.getElementById("archive_movies").style.display = 'none';
}

function filmSuchen(){

        let suche = document.getElementById("suche").value.toLowerCase();

        let alleFilme = [
        {
        name: "marvel the avengers",
        funktion: action_grup
        },
         {
        name: "indiana jones",
        funktion: action_abenteuer
        },
        {
        name: "spider man homecoming spiderman",
        funktion: action_solo
        },
        {
        name: "f1 formel 1 formel eins",
        funktion: action_sport
        },
        {
        name: "mission impossible",
        funktion: action_kampf
        },
        {
        name: "james bond",
        funktion: action_classic
        },
        {
        name: "john wick",
        funktion: action_1v1
        },
        {
        name: "transformers",
        funktion: action_bigfight
        },
        {
        name: "jurassic park",
        funktion: action_survival
        },
        {
        name: "gladiator",
        funktion: action_reise
        },
        {
        name: "sherlock holmes",
        funktion: action_mystery
        },
        {
        name: "sicario",
        funktion: action_crime
        },
        {
        name: "batman begins",
        funktion: action_mind_crime
        },
        {
        name: "matrix",
        funktion: action_mind_scifi
        },
        {
        name: "das gibt aerger das gibt ärger",
        funktion: comedy_chaos_action
        },
        {
        name: "hangover",
        funktion: comedy_chaos_chaos
        },
        {
        name: "ein zwilling kommt selten allein",
        funktion: comedy_happy
        },
        {
        name: "barbie",
        funktion: comedy_sad
        },
        {
        name: "der teufel traegt trägt prada",
        funktion: comedy_drama
        },
        {
        name: "grand budapest hotel",
        funktion: comedy_mehrstory
        },
        {
        name: "ghostbusters",
        funktion: comedy_mehraction
        },
        {
        name: "titanic",
        funktion: romance_epic
        },
        {
        name: "before sunrise",
        funktion: romance_real
        },
        {
        name: "to all the boys i have loved before tatbilb",
        funktion: romance_teen
        },
        {
        name: "la la land lala land lalaland",
        funktion: romance_music
        },
        {
        name: "september 5 september fünf",
        funktion: drama_thriller
        },
        {
        name: "das drama noch einmal auf anfang",
        funktion: drama_romance
        },
        {
        name: "cars",
        funktion: fam_cars
        },
        {
        name: "die monster ag",
        funktion: fam_fantasie
        },
        {
        name: "kung fu panda",
        funktion: fam_comedey
        },
        {
        name: "drachenzaehmen leicht gemacht drachenzähmen leicht gemacht",
        funktion: fam_abenteuer
        },
        {
        name: "star wars episode 1 die dunkle bedrohung star wars 1",
        funktion: scifi_story
        },
        {
        name: "avatar 1",
        funktion: scifi_visuals
        },
        {
        name: "dune",
        funktion: scifi_politik
        },
        {
        name: "e.t. et e t et der außerirdische",
        funktion: scifi_warm
        },
        {
        name: "oblivion",
        funktion: scifi_action
        },
        {
        name: "interstellar",
        funktion: scifi_Emotionen
        },
        {
        name: "project hail mary",
        funktion: scifi_Science2
        },
        {
        name: "inception",
        funktion: scifi_mind
        },
        {
        name: "zurück in die zukunft",
        funktion: scifi_chaos
        },
         {
        name: "fluch der karibik",
        funktion: fantasie_Action
        },
         {
        name: "flow",
        funktion: fantasie_Vibes
        },
         {
        name: "der herr der ringe",
        funktion: fantasie_epic2
        },
         {
        name: "harry potter",
        funktion: fantasie_magic
        },
         {
        name: "der hobbit",
        funktion: fantasie_leicht
        },
         {
        name: "das ding aus einer anderen welt",
        funktion: horror_monster
        },
         {
        name: "scream",
        funktion: horror_funny
        },
         {
        name: "saw",
        funktion: horror_ernst
        },
         {
        name: "die koenigin des schachs die königin des schachs",
        funktion: doc_chess
        },
         {
        name: "the seat",
        funktion: doc_f1
        },
        {
        name: "arcane",
        funktion: action_welten
        },
        {
        name: "loki",
        funktion: action_time
        },
        {
        name: "daredevil",
        funktion: action_düster
        },
        {
        name: "24 zwei vier vierundzwanzig twentyfour",
        funktion: action_thriller
        },
        {
        name: "brooklyn nine nine brooklyn 99 brooklyn neunundneunzig",
        funktion: comedys_action
        },
        {
        name: "modern family",
        funktion: comedys_Familie
        },
        {
        name: "the office das büro das buero",
        funktion: comedys_Arbeit
        },
        {
        name: "my demon",
        funktion: rom_fantasy
        },
        {
        name: "bridgerton",
        funktion: rom_history
        },
        {
        name: "xo, kitty xo kitty",
        funktion: rom_teen
        },
        {
        name: "in aller freundschaft  die jungen ärzte in aller freundschaft  die jungen aerzte",
        funktion: rom_medi
        },
        {
        name: "breaking bad",
        funktion: draama_pys1
        },
        {
        name: "the bear king of the kitchen",
        funktion: draama_emotional1
        },
        {
        name: "greys anatomy grey's anatomy grey s anatomy grey anatomy",
        funktion: draama_relationship
        },
        {
        name: "das damengambit queens gambit",
        funktion: draama_chess
        },
        {
        name: "suits",
        funktion: draama_karriere
        },
        {
        name: "squid game",
        funktion: draama_pys2
        },
        {
        name: "the last of us",
        funktion: draama_horror1
        },
        {
        name: "the mentalist",
        funktion: draama_thriller
        },
        {
        name: "game of thrones got",
        funktion: draama_politik1
        },
        {
        name: "supernatural",
        funktion: draama_superpower
        },
        {
        name: "silo",
        funktion: draama_pys3
        },
        {
        name: "lucifer",
        funktion: draama_crime
        },
        {
        name: "yellowstone",
        funktion: draama_politik2
        },
        {
        name: "doctor who",
        funktion: draama_abenteuer
        },
        {
        name: "messiah",
        funktion: draama_religion
        },
        {
        name: "peppa wutz peppa pig",
        funktion: fam_animals
        },
        {
        name: "miraculous – geschichten von ladybug und cat noir",
        funktion: fam_superheros
        },
        {
        name: "barbie - traumvilla-abenteuer",
        funktion: fam_realtiy
        },
        {
        name: "black mirror",
        funktion: scifi_tech
        },
        {
        name: "the rain",
        funktion: scifi_survival
        },
        {
        name: "the clone wars",
        funktion: scifi_war
        },
        {
        name: "andor",
        funktion: scifi_spy1
        },
        {
        name: "stranger things",
        funktion: horror_real_life2
        },
        {
        name: "the promised neverland tpn",
        funktion: horror_Survival
        },
        {
        name: "der unglaubliche digitale zirkus the amazing digial circus tadc",
        funktion: horror_escape
        },
        {
        name: "planet erde",
        funktion: doc_nature
        },
        {
        name: "drive to survive dts",
        funktion: doc_formula1
        },
        {
        name: "high potential",
        funktion: crime_rätsel
        },
        {
        name: "mr. mercedes mister mecedes mr mercedes",
        funktion: crime_dark
        },
        {
        name: "peaky blinders",
        funktion: crime_charakters
        },
        {
        name: "Haus des Geldes",
        funktion: crime_action2
        },
        ];

        if (suche.length < 2) {
                alert("Bitte gib min. 2 Buchstaben ein.");
                return;
        }

        let film1 = alleFilme.find(f => f.name.includes(suche));

         if (!film1){
                alert("Leider gib es diesen Film hier nicht. Vielleicht hast du einen Tippffehler gemacht. Hinweis: Es gibt hier momentan nur Filme vom Chooser. Alle andern Filme findest du in der DVD-Sammlung.");
                return;
        }

        film1.funktion();

}

function filmSeite(titel, vollerTitel, jahr, laufzeit, fsk, genre, beschreibung, musik, regie, hauptrollen, weg, dvd){
    showPage(`
    
    <h1>${titel}</h1>

    <h4>${vollerTitel}</h4>

    <p>${jahr} • ${laufzeit} • FSK ${fsk}</p>

    <h3>Genre</h3>
    <p>${genre}</p>

    <h3>Beschreibung</h3>
    <p>${beschreibung}</p>

    <h3>Musik</h3>
    <p>${musik}</p>

    <h3>Regie</h3>
    <p>${regie}</p>

    <h3>Hauptrollen</h3>
    <p>${hauptrollen}</p>

    <h3>Dein Weg zum Film</h3>
    <p>${weg}</p>

    <h3>DVD</h3>
    <p>${dvd}</p>

    <br>

    <button onclick="back()">ZURÜCK</button> 
    `)
}

function serieSeite(titel, jahr, staffeln, fsk, genre, beschreibung, regie, hauptrollen, weg, streaming){
    showPage(`
    
    <h1>${titel}</h1>

    <p>${jahr} • ${staffeln} • FSK ${fsk}</p>

    <h3>Genre</h3>
    <p>${genre}</p>

    <h3>Beschreibung</h3>
    <p>${beschreibung}</p>

    <h3>Regie</h3>
    <p>${regie}</p>

    <h3>Hauptrollen</h3>
    <p>${hauptrollen}</p>

    <h3>Dein Weg zur Serie</h3>
    <p>${weg}</p>

    <h3>Streaming-Service</h3>
    <p>${streaming}</p>

    <br>

    <button onclick="back()">ZURÜCK</button> 
    `)
}

function welcome(){
showPage(`
    <h1 id="h1">Willkommen beim Chooser!</h1>
    <h2>Was möchtest du anschauen?</h2>
    <button onclick="film()">Film</button>
    <button onclick="serie()">Serie</button>
    <button onclick="back()">ZURÜCK</button> 
        `)
}

function film(){
showPage(`
<h3>Du hast Film gewählt!</h3>
<h2>Welche Art von Film?</h2>
<button onclick="action()">Action</button>
<button onclick="comedy()">Comedy</button>
<button onclick="romantisch()">Romantisch</button>
<button onclick="drama()">Drama</button>
<button onclick="familienfilm()">Familienfilm</button>
<button onclick="scifi()">Sci-Fi</button>
<button onclick="fantasy()">Fantasy</button>
<button onclick="horror()">Horror</button>
<button onclick="Dokumentation()">Dokumentation</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function serie(){
showPage(`
<h3>Du hast Serie gewählt!</h3>
<h2>Welche Art von Serie?</h2>
<button onclick="actionserie()">Action Serie</button>
<button onclick="comedyserie()">Comedy Serie</button>
<button onclick="romantischeserie()">Romantische Serie</button>
<button onclick="dramaserie()">Drama Serie</button>
<button onclick="familienserie()">Familienserie</button>
<button onclick="scifiserie()">Sci-Fi Serie</button>
<button onclick="horrorserie()">Horror Serie</button>
<button onclick="Dokumentationserie()">Dokumentation</button>
<button onclick="crimeserie()">Crime Serie</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action(){
showPage(`
<h3>Du hast Action gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="action_schnell()">kampfreiche Action</button>
<button onclick="action_story()">Action mit Story</button>
<button onclick="action_mischung()">Eine Mischung</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_mischung(){
showPage(`
<h3>Du hast eine Mischung gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="action_mehrstory()">mehr Story als Action</button>
<button onclick="action_mehraction()">mehr Action als Story</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_mehrstory(){
showPage(`
<h3>Du hast mehr Story gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="action_superheld()">Ein Superhelden Film</button>
<button onclick="action_abenteuer()">Ein Abenteuer Film</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_abenteuer(){
    filmSeite(
        "Indiana Jones",
        "Jäger des verlorenen Schatzes",
        "1981",
        "1h 55min",
        "12",
        "Abenteuer • Action • Mystery",
        "Indiana Jones erhält Besuch von zwei Vertretern des amerikanischen Geheimdienstes, die mit einem geheimen wie unglaublichen Auftrag an ihn herantreten: Dr. Jones soll für die Regierung die sagenhafte und verschollene Bundeslade so schnell wie möglich sicherstellen, da auch die Nationalsozialisten an ihr Interesse bekunden. Man sagt, dass die Armee, welche die Lade vor sich hertrage, unbesiegbar sei.",
        "John Williams",
        "Steven Spielberg",
        "Harrison Ford • Karen Allen • Paul Freeman • Alfred Molina",
        "Film → Action → eine Mischung → mehr Story → Abenteuer",
        "Ja"
)
}

function action_superheld(){
showPage(`
<h3>Du hast Superhelden Film gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="action_grup()">Eine Superheldengruppe</button>
<button onclick="action_solo()">Ein einzelner Superheld</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_grup(){
filmSeite(
        "Marvel’s The Avengers",
        "",
        "2012",
        "2h 23min",
        "12",
        "Abenteuer • Action • Superhelden",
        "Loki, der Halbbruder des Donnergottes Thor, will die Erde unterjochen. Um der Menschheit diese Zukunft zu ersparen, ruft Nick Fury, Chef der geheimen Regierungsbehörde und Friedensorganisation S.H.I.E.L.D., die größten Helden der Welt zusammen. Captain America wird aus seinem jahrzehntelangen Schlaf geweckt und schließlich greift Fury zudem auf die Dienste des egozentrischen Tony Stark, aka Iron Man, zurück. Auch der Wissenschaftler Dr. Bruce Banner wird ins Team gelockt.",
        "Alan Silvestri",
        "Joss Whedon",
        "Robert Downey Jr. • Chris Hemsworth • Chris Evans • Mark Ruffalo • Scarlett Johansson • Jeremy Renner • Tom Hiddleston",
        "Film → Action → eine Mischung → mehr Story → Superhelden → eine Gruppe",
        "Ja"
)
}

function action_solo(){
filmSeite(
        "Spider-Man",
        "Spider-Man; Homecoming",
        "2017",
        "2h 13min",
        "12",
        "Komödie • Action • Superhelden",
        "Der Teenager Peter Parker alias Spider-Man kehrt nach New York City zurück, um bei seiner Tante zu wohnen. Sein Mentor Tony Stark nimmt ihn unter seine Fittiche, um ihm dabei zu helfen, mit seiner neuen Identität klarzukommen. Peter muss einem geregelten Alltag nachgehen, lässt sich aber allzu leicht durch den Gedanken an seine Fähigkeiten ablenken. Als Bösewicht Vulture für Unruhe in der Stadt sorgt, zwingt das Peter zum Handeln.",
        "Michael Giacchino",
        "Jon Watts",
        "Tom Holland • Zendaya • Jacob Batalon",
        "Film → Action → eine Mischung → mehr Story → Superhelden → einzelner Superheld",
        "Nein"
)
}

function action_mehraction(){
showPage(`
<h3>Du hast mehr Action gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="action_spy()">Spion Film</button>
<button onclick="action_sport()">Sport Film</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_sport(){
filmSeite(
        "F1 - The Movie",
        "",
        "2025",
        "2h 36min",
        "12",
        "Abenteuer • Action • Sportfilm",
        "In den 1990er-Jahren war Sonny Hayes der vielversprechendste Fahrer der Formel 1, bis ein Unfall auf der Rennstrecke fast seine Karriere beendete. Dreißig Jahre später überredet der Besitzer eines angeschlagenen Formel-1-Teams den von Brad Pitt gespielten Sonny zur Rückkehr. Bald fährt Sonny an der Seite eines jungen Rennfahrers des Teams und muss lernen, dass er seinen Weg zum Erfolg nicht allein gehen kann.",
        "Hans Zimmer",
        "Joseph Kosinski",
        "Brad Pitt • Damson Idris • Kerry Condon",
        "Film → Action → eine Mischung → mehr Action → Sportfilm",
        "Ja"
)
}

function action_spy(){
showPage(`
<h3>Du hast Spion Film gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="action_kampf()">Fokus auf Kämpfe</button>
<button onclick="action_classic()">Klassischer Spy Film</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_kampf(){
filmSeite(
        "Mission: Impossible",
        "",
        "1996",
        "1h 50min",
        "12",
        "Agentenfilm • Action • Drama",
        "Die Agenten Jim Phelps und Ethan Hunt erhalten den Auftrag, einen Verräter aus den eigenen Reihen der CIA zu überführen. Sie müssen verhindern, dass er eine Liste mit allen Namen der aktiven US-Spione aus Prag stiehlt. Die Mission gerät außer Kontrolle und alle Agenten außer Ethan kommen ums Leben. Weil Ethan daraufhin selbst unter Verdacht gerät, ein Maulwurf zu sein, muss er den wahren Verräter auf eigene Faust finden. Eine Hetzjagd beginnt.",
        "Danny Elfman",
        "Brian De Palma",
        "Tom Cruise • Ving Rhames • Emmanuelle Béart",
        "Film → Action → eine Mischung → mehr Action → Spion Film → Kämpfe",
        "Ja"
)
}

function action_classic(){
filmSeite(
        "James Bond",
        "007 jagt Dr. No",
        "1962",
        "1h 49min",
        "16",
        "Agentenfilm • Action • Krimi",
        "Nach dem Verschwinden eines britischen Agenten wird James Bond nach Jamaika geschickt, um dessen Verbleib aufzuklären und herauszufinden, welche geheimnisvollen Energiequellen die Flugbahnen amerikanischer Raketen auf Cape Canaveral stören. Bond glaubt, dass der mysteriöse Dr. No dahintersteckt. Dieser lebt auf einer hermetisch abgeriegelten Insel, doch Bond findet einen Weg. Dort trifft er auf Honey, eine aufregende Frau, die Muscheln sammelt, doch keineswegs so harmlos ist, wie sie scheint.",
        "Monty Norman",
        "Terence Young",
        "Sean Connery • Ursula Andress • Joseph Wiseman",
        "Film → Action → eine Mischung → mehr Action → Spion Film → Klassik",
        "Nein"
)
}

function action_kaempfe(){
showPage(`
<h3>Du hast Filme mit Kämpfen gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="action_1v1()">1v1 Kämpfe</button>
<button onclick="action_bigfight()">Große Kämpfe</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_1v1(){
filmSeite(
        "John Wick",
        "",
        "2014",
        "1h 41min",
        "16",
        "Mysteryfilm • Action • Thriller",
        "Der ehemalige Auftragskiller John Wick lebt nach dem Tod seiner Frau zurückgezogen und trauernd in einer Luxusvilla. Der Hund, den seine Frau ihm geschenkt hat, ist das einzige, woran er noch hängt. Eines Nachts brechen drei Männer bei ihm ein, töten seinen Hund und zerstören somit alles, was John noch wichtig ist. Daraufhin kehrt der unverwüstbare John Wick aus seinem Ruhestand zurück und startet einen gnadenlosen Rachefeldzug, der auch vor der russischen Mafia nicht Halt macht.",
        "Tyler Bates • Joel J. Richard",
        "Chad Stahelski",
        "Keanu Reeves • Ian McShane • Lance Reddick",
        "Film → Action → mehr Kämpfe → Kämpfe → 1v1 Kämpfe",
        "Ja"
)
}

function action_bigfight(){
filmSeite(
        "Transformers",
        "",
        "2007",
        "2h 24min",
        "12",
        "Sci-Fi • Action • Komödie",
        "Der Schüler Sam Witwicky wird in den Krieg einer außerirdischen Roboterrasse hineingezogen, als er sein erstes Auto kauft. Dieses ist nämlich ein Autobot, das Sam vor den Außerirdischen namens 'Decepticons' beschützt. Gemeinsam mit neuen Verbündeten muss Sam einen Plan schmieden, um die Welt vor der bevorstehenden Zerstörung durch die Decepticons zu retten und gleichzeitig die Autobots zu beschützen.",
        "Steve Jablonsky",
        "Michael Bay",
        "Megan Fox • Shia LaBeouf • Rachael Taylor",
        "Film → Action → mehr Kämpfe → Kämpfe → Große Kämpfe",
        "Ja"
)
}

function action_survival(){
filmSeite(
        "Jurassic Park",
        "",
        "1993",
        "2h 7min",
        "12",
        "Sci-Fi • Action • Fantasyfilm",
        "Der millionenschwere Unternehmer John Hammond hat sich einen Traum erfüllt und eine Insel gekauft, auf der Dinosaurier dank Klontechnik zu neuem Leben erweckt werden konnten. Er lädt eine Gruppe von Wissenschaftlern zu einer Testbesichtigung seines 'Jurassic Park' ein. Zur Sicherheit ist der von einem großen Elektrozaun umgeben. Als ein verärgerter Mitarbeiter den Strom lahmlegt, können die gefährlichen Raubtiere aus ihren Gehegen ausbrechen und für die Gäste beginnt ein Überlebenskampf.",
        "John Williams",
        "Steven Spielberg",
        "Laura Dern • Sam Neill • Jeff Goldblum",
        "Film → Action → Kämpfe → Survival",
        "Nein"
)
} 

function action_schnell(){
showPage(`
<h3>Du hast kampfreiche Action gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="action_kaempfe()">Kämpfe</button>
<button onclick="action_survival()">Survival</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_story(){
showPage(`
<h3>Du hast Action mit Story gewählt</h3>
<button onclick="action_charakter()">Fokus auf Charaktere</button>
<button onclick="action_mind()">taktische Filme</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_charakter(){
showPage(`
<h3>Du hast Fokus auf Charaktere gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="action_reise()">Persönliche Entwicklung</button>
<button onclick="action_mystery()">Mystery</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_reise(){
filmSeite(
        "Gladiator",
        "",
        "2000",
        "2h 35min",
        "16",
        "Geschichte • Action • Abenteuer",
        "Der römische Feldherr Maximus soll die Nachfolge des sterbenden Kaisers Marcus Aurelius antreten. Doch dessen Sohn Commodus will dies verhindern. Er tötet seinen Vater und ordnet die Exekution von Maximus und seiner Familie an. Doch Maximus gelingt die Flucht. Verwundet wird er von einem Sklavenhändler gefangen genommen und muss sich fortan als Gladiator behaupten. Er schafft es bis ins Kolosseum und will sich rächen.",
        "Hans Zimmer • Lisa Gerrard",
        "Ridley Scott",
        "Russell Crowe • Joaquin Phoenix • Connie Nielsen",
        "Film → Action → Story → Charaktere → Persönliche Entwicklung",
        "Ja"
)
} 

function action_mystery(){
filmSeite(
        "Sherlock Holmes",
        "",
        "2009",
        "2h 8min",
        "12",
       "Komödie • Action • Mystery",
        "Mit Finesse gelingt es Sherlock Holmes und Dr. Watson, Lord Blackwood zur Strecke zu bringen, bevor er in einer schwarzen Messe eine Jungfrau opfern kann. Vor seiner Hinrichtung kündigt Blackwood an, er werde von den Toten auferstehen. Tatsächlich geschehen bald merkwürdige Dinge, die Blackwoods Prophezeiung wahr werden lassen. Als mit Irene Adler auch noch die raffinierte Betrügerin auftaucht, die ihm einst das Herz brach, ist Holmes mehr denn je gefordert.",
        "Hans Zimmer",
        "Guy Ritchie",
        "Robert Downey Jr. • Jude Law • Mark Strong",
        "Film → Action → Story → Charaktere → Mystery",
        "Nein"
)
} 

function action_mind(){
showPage(`
<h3>Du hast taktische Filme gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="action_philosophie()">Film mit Philosophie</button>
<button onclick="action_crime()">Crime</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_crime(){
filmSeite(
        "Sicario",
        "",
        "2015",
        "2h 1min",
        "16",
       "Thriller • Action • Krimi",
        "Die FBI-Agentin Kate Macer wird mit einer Spezialeinheit ins Grenzgebiet von Arizona und Mexiko geschickt, um dem dortigen Drogenschmuggel ein Ende zu setzen. Sie soll einen Drogenbaron aufspüren, doch schon ihr erster Einsatz endet in einer Katastrophe. Kate findet sich schnell in einem Konstrukt aus Korruption wieder, in dem Freund und Feind nicht mehr zu unterscheiden sind und sie letztendlich selbst zur Zielscheibe wird.",
        "Jóhann Jóhannsson",
        "Denis Villeneuve",
        "Emily Blunt • Benicio del Toro • Josh Brolin",
        "Film → Action → Story → Taktik → Crime",
        "Ja"
)
} 

function action_philosophie(){
showPage(`
<h3>Du hast Filme mit Philosophie gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="action_mind_scifi()">Sci-Fi</button>
<button onclick="action_mind_crime()">Crime</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_mind_crime(){
filmSeite(
        "Batman Begins",
        "",
        "2005",
        "2h 20min",
        "12",
       "Sci-Fi • Action • Krimi",
        "Bruce Wayne ist fest entschlossen, Gotham von der Korruption zu befreien und sich an Joe Chill, dem Mörder seiner Eltern, zu rächen. Als ihm zu Ohren kommt, dass dieser gerade aus dem Gefängnis entlassen wurde, wittert Bruce seine Chance. Mit seinen Gefährten, dem Butler Alfred, dem Technikgenie Lucius Fox und dem Polizisten James Gordon, möchte er gegen seinen Erzfeind ankämpfen und kreiert sein Alter Ego 'Batman'.",
        "Hans Zimmer • James Newton Howard",
        "Christopher Nolan",
        "Christian Bale • Cillian Murphy • Michael Caine",
        "Film → Action → Story → Taktik → Philosophie → Crime",
        "Ja"
)
} 

function action_mind_scifi(){
filmSeite(
        "Matrix",
        "",
        "1999",
        "2h 16min",
        "16",
       "Sci-Fi • Action • Drama",
        "Thomas arbeitet als Programmierer und führt nebenbei unter dem Pseudonym 'Neo'Jobs als professioneller Hacker aus. Ihn beschleicht das Gefühl, dass etwas Unvorstellbares und Geheimnisvolles sein Leben lenkt. Das Gefühl wird zur Gewissheit, als die Hackerin Trinity ihm den Anführer Morpheus vorstellt. Morpheus bietet Neo die Möglichkeit, eine Wahrheit kennenzulernen, welche die Grenzen seiner Fantasie überschreitet. Neo wird zum Grenzgänger und aus seinem alten Leben, der Matrix, befreit.",
        "Don Davis",
        "Lana Wachowski • Lilly Wachowski",
        "Keanu Reeves • Carrie-Anne Moss • Laurence Fishburne",
        "Film → Action → Story → Taktik → Philosophie → Sci-Fi",
        "Ja"
)
} 

function comedy(){
showPage(`
<h3>Du hast Comedy gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="comedy_chaos()">Comedy mit Chaos</button>
<button onclick="comedy_story()">Comedy mit Story</button>
<button onclick="comedy_mischung()">Eine Mischung</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function comedy_chaos(){
showPage(`
<h3>Du hast Comedy mit Chaos gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="comedy_chaos_action()">mehr Action</button>
<button onclick="comedy_chaos_chaos()">mehr Chaos</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function comedy_chaos_action(){
filmSeite(
        "Das gibt Ärger",
        "",
        "2012",
        "1h 43min",
        "12",
       "Komödie • Action • Drama",
        "Die beiden CIA-Agenten Tuck und Frank sind harte Kerle, die dem anderen blind vertrauen und sich gegenseitig unterstützen. Doch dann finden sie heraus, dass sie mit derselben Frau ausgehen. Das können die beiden nicht auf sich sitzen lassen, und ein erbitterter Konkurrenzkampf beginnt. Dabei scheuen sie nicht davor zurück, ihre erprobten Mittel, die sie eigentlich für ihre Arbeit benutzen, gegeneinander einzusetzen.",
        "Christophe Beck",
        "Joseph McGinty Nichol",
        "Chris Pine • Reese Witherspoon • Tom Hardy",
        "Film → Comedy → Chaos → mehr Action",
        "Ja"
)
} 

function comedy_chaos_chaos(){
filmSeite(
        "Hangover",
        "",
        "2009",
        "1h 40min",
        "12",
       "Komödie • Abenteuer • Drama",
        "Zwei Tage vor seiner Hochzeit fahren Doug und seine drei besten Freunde nach Las Vegas, um dort einen unvergesslichen Junggesellenabschied zu feiern. Als die drei Trauzeugen am nächsten Morgen aufwachen, wissen sie nichts mehr vom Abend zuvor - und der Ehemann in spe ist verschwunden. Die Zeit läuft und die Freunde machen sich auf den Weg durch die Stadt, um aus Erinnerungsbrocken den Abend zu rekonstruieren und den Bräutigam rechtzeitig zurückzubringen.",
        "Christophe Beck",
        "Todd Phillips",
        "Justin Bartha • Bradley Cooper • Zach Galifianakis • Ed Helms",
        "Film → Comedy → Chaos → mehr Chaos",
        "Ja"
)
} 


function comedy_story(){
showPage(`
<h3>Du hast Comedy mit Story gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="comedy_drama()">Drama</button>
<button onclick="comedy_fam()">Familienfilm</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function comedy_fam(){
showPage(`
<h3>Du hast Familienfilm gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="comedy_happy()">Happy</button>
<button onclick="comedy_sad()">Sad</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function comedy_happy(){
filmSeite(
        "Ein Zwilling kommt selten allein",
        "",
        "1998",
        "2h 8min",
        "0",
       "Komödie • Kinderfilm • Abenteuer",
        "Die 10-jährige Hallie staunt nicht schlecht, als sie im Feriencamp plötzlich ihrem Ebenbild Annie gegenübersteht. Die beiden haben sich noch nie zuvor gesehen, aber ihnen ist sofort klar, dass sie Zwillinge sind. Während Hallie bei ihrem Vater in Kalifornien aufgewachsen ist, hat die wohlerzogene Annie ihre Kindheit bei der Mutter in London verbracht. Wütend darüber, dass ihre Eltern sie bei der Trennung einfach unter sich aufteilten, beschließen sie nach den Ferien die Rollen zu tauschen.",
        "Alan Silvestri",
        "Nancy Meyers",
        "Lindsay Lohan • Natasha Richardson • Dennis Quaid",
        "Film → Comedy → Story → Familienfilm → Happy",
        "Nein"
)
} 

function comedy_sad(){
filmSeite(
        "Barbie",
        "",
        "2023",
        "1h 54min",
        "6",
       "Komödie • Drama • Abenteuer",
        "Barbie und Ken sind in der farbenfrohen und scheinbar perfekten Welt von Barbie-Land überglücklich. Als sie jedoch die Chance bekommen, in die reale Welt einzutauchen, machen sie dort Erfahrungen, die ihr Leben verändern. Denn kaum angekommen, müssen sie feststellen, dass in der realen Welt völlig andere und oftmals schockierende Regeln gelten. Während Barbie versucht, sich den neuen Herausforderungen zu stellen, entdeckt Ken das Patriarchat für sich.",
        "Mark Ronson • Andrew Wyatt",
        "Greta Gerwig",
        "Margot Robbie • Ryan Gosling • Emma Mackey",
        "Film → Comedy → Story → Familienfilm → Sad",
        "Ja"
)
} 

function comedy_drama(){
filmSeite(
        "Der Teufel traegt Prada",
        "",
        "2006",
        "1h 49min",
        "0",
       "Komödie • Drama • Romantik",
        "Die schüchterne Andrea hat gerade das College beendet, als sie einen der gefragtesten Jobs in New York ergattert. Sie darf in dem beliebten Modemagazin 'Runway' als Assistentin der Chefin Miranda Priestley arbeiten. Das Mauerblümchen passt jedoch so gar nicht in die Modebranche, in der Eitelkeit, Neid und Manipulation vorherrschen, und eckt mit ihrer überkandidelten Chefin wiederholt an. Aufgeben will sie jedoch noch lange nicht.",
        "Theodore Shapiro",
        "David Frankel",
        "Meryl Streep • Anne Hathaway • Emily Blunt",
        "Film → Comedy → Story → Drama",
        "Nein"
)
} 

function comedy_mischung(){
showPage(`
<h3>Du hast eine Mischung gewählt</h3>
<h2>Was willst du lieber?</h2>
<button onclick="comedy_mehrstory()">mehr Story als Action</button>
<button onclick="comedy_mehraction()">mehr Action als Story</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function comedy_mehrstory(){
filmSeite(
        "Grand Budapest Hotel",
        "",
        "2014",
        "1h 40min",
        "12",
       "Komödie • Drama",
        "Gustave arbeitet als Concierge im berühmten Grand Budapest Hotel in Zubrowka. Dort wird sein neuer Lobby-Boy Zéro Moustafa zu seinem Freund und Protégé, den er in die Geheimnisse des Berufes einweiht. Aber plötzlich stirbt die reiche 84-jährige Madame D., Gustaves Geliebte, und vererbt ihm ein kostbares Renaissance-Gemälde. Doch die Hinterbliebenen der alten Dame sind damit nicht einverstanden und bezichtigen den Concierge des Mordes. Gustave wird von ihnen sowie der Polizei verfolgt und flieht.",
        "Alexandre Desplat",
        "Wes Anderson",
        "Ralph Fiennes • Tony Revolori • Tilda Swinton • Bill Murray",
        "Film → Comedy → Mischung → mehr Story",
        "Nein"
)
} 

function comedy_mehraction(){
filmSeite(
        "Ghostbusters",
        "Die Geisterjäger",
        "1984",
        "1h 45min",
        "12",
       "Komödie • Horror • Science-Fiction",
        "Die Parapsychologie-Professoren Peter Venkman, Ray Stantz und Egon Spengler haben endlich den Beweis für paranormale Aktivitäten vor den Augen, da werden sie auch schon vom Campus der Universität geworfen: Zu unwichtig und kostenintensiv seien die Forschungen. Frisch in der Arbeitslosigkeit angekommen, aber mit dem Wissen um die Existenz übernatürlicher Phänomene und Geisterwesen bereichert, beschließen sie, eine zukunftsweisende Idee umzusetzen: Sie gründen ein Geisterjäger-Unternehmen.",
        "Ray Parker Jr.(Titelsong) • Elmer Bernstein",
        "Ivan Reitman",
        "Bill Murray • Dan Aykroyd • Harold Ramis • Bill Murray",
        "Film → Comedy → Mischung → mehr Action",
        "Ja"
)
} 


function romantisch(){
showPage(`
<h3>Du hast Romantisch gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="romance_tragisch()">traurigen Film</button>
<button onclick="romance_süß()">süßen Film</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function romance_tragisch(){
showPage(`
<h3>Du hast traurigen Film gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="romance_epic()">epischer Film</button>
<button onclick="romance_real()">realistischer Film</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function romance_epic(){
filmSeite(
        "Titanic",
        "",
        "1997",
        "3h 14min",
        "12",
       "Romantik • Drama • Historienfilm",
        "An Bord der Titanic, des größten Passagierschiffs der Welt, begegnen sich Rose, ein Mädchen der gehobenen Gesellschaft, und der mittellose Maler Jack. Als Jack beobachtet, wie Rose über die Reling klettert, um sich ins Meer zu stürzen, und ihren sicheren Tod abwenden kann, beginnt für beide eine Liebesgeschichte über Klassengrenzen hinweg. Doch ihre Liebe steht unter keinem guten Stern, denn eines Nachts kollidiert die Titanic mit einem riesigen Eisberg, was ihren Untergang sicherstellt.",
        "James Horner",
        "James Cameron",
        "Kate Winslet • Leonardo DiCaprio • Billy Zane",
        "Film → Romantisch → traurig → episch",
        "Ja"
)
} 

function romance_real(){
filmSeite(
        "Before Sunrise",
        "",
        "1995",
        "1h 37min",
        "6",
       "Romantik • Drama",
        "Der Amerikaner Jesse trifft die Franzoesin Celine auf einer Zugfahrt von Budapest nach Paris. Jesse will schon am nächsten Tag einen Flug zurück nach Amerika nehmen und überredet Celine, den Abend gemeinsam mit ihm in Wien zu verbringen. Sie willigt ein, die beiden erleben zusammen eine unvergessliche Nacht in den Straßen Wiens und verlieben sich. Wird Jesse trotzdem an seinem Plan festhalten?",
        "Fred Frith",
        "Richard Linklater",
        "Ethan Hawke • Julie Delpy",
        "Film → Romantisch → traurig → realistischen",
        "Nein"
)
} 

function romance_süß(){
showPage(`
<h3>Du hast süßen Film gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="romance_teen()">Teenager Romance</button>
<button onclick="romance_music()">Musical</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function romance_teen(){
filmSeite(
        "To All the Boys I’ve Loved Before",
        "",
        "2018",
        "1h 39min",
        "12",
       "Romantik • Komödie • Teenagerfilm",
        "Aus unerklärlichen Gründen wurden Lara Jeans geheime Liebesbriefe an ihre fünf Angebeteten verschickt. Als Josh diesen Brief sieht, schließt LJ ein Deal mit Peter Kavinsky ab. Die beiden sind nun in einer 'Fake-Beziehung'. Ziemlich schnell ist klar, ihr ruhiges Schulleben ist vorbei.",
        "Joe Wong",
        "Susan Johnson",
        "Lana Condor • Noah Centineo • Anna Cathcart",
        "Film → Romantisch → süß → Teenager",
        "Nein"
)
} 

function romance_music(){
filmSeite(
        "La La Land",
        "",
        "2016",
        "2h 8min",
        "0",
       "Romantik • Musical • Komödie",
        "Die Schauspielerin Mia und der Jazzpianist Sebastian träumen beide von einer Karriere in Hollywood. Doch zunächst müssen sie sich mit kleinen Nebenjobs über Wasser halten. Als ihre Wege sich zufällig kreuzen, verlieben sie sich sofort ineinander. Sie geben sich gegenseitig Kraft und arbeiten gemeinsam daran, ihre Träume zu verwirklichen. Doch bald müssen sie feststellen, dass das harte Showbusiness auch Opfer fordert und ihre Träume plötzlich drohen, ihre Beziehung zu zerstören.",
        "Justin Hurwitz",
        "Damien Chazelle",
        "Emma Stone • Ryan Gosling",
        "Film → Romantisch → süß → Musical",
        "Ja"
)
} 

function drama(){
showPage(`
<h3>Du hast Drama gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="drama_thriller()">Thriller</button>
<button onclick="drama_romance()">romantisch</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function drama_thriller(){
filmSeite(
        "September 5",
        "",
        "2024",
        "1h 34min",
        "12",
       "Drama • Thriller",
        "Während der zehnte Wettkampftag der Olympischen Sommerspiele 1972 in München ein Zeichen für ein liberales Deutschland setzen soll, wird die Atmosphäre durch Schüsse im Olympischen Dorf gestört, als palästinensische Terroristen elf israelische Sportler als Geiseln nehmen. Das US-amerikanische Senderteam von ABC, darunter der ehrgeizige Producer Geoff und die Dolmetscherin Marianne, wird in einen 21-stündigen Live-Marathon gezogen, der die ethischen Grenzen des Journalismus herausfordert.",
        "Lorenz Dangel",
        "Tim Fehlbaum",
        "Leonie Benesch • Peter Sarsgaard • John Magaro",
        "Film → Drama → Thriller",
        "Ja"
)
} 

function drama_romance (){
filmSeite(
        "Das Drama",
        "Noch einmal auf Anfang",
        "2026",
        "1h 45min",
        "12",
       "Romanze • Psychodrama • Komödie",
        "Ein glückliches, verlobtes Paar bereitet sich auf seine Hochzeit vor und führt ein scheinbar perfektes Leben. Doch kurz vor dem großen Tag bringt ein unerwartetes Geständnis alles ins Wanken. Verdrängte Wahrheiten und neue Zweifel stellen ihre Beziehung auf die Probe. Während die Hochzeitswoche weiterläuft, geraten Vertrauen, Selbstbild und gemeinsame Zukunft zunehmend unter Druck. Zwischen Nähe, Unsicherheit und Konflikten müssen beide herausfinden, ob sie der Belastung standhalten können.",
        "Daniel Pemberton",
        "Kristoffer Borgli",
        "Zendaya • Robert Pattinson",
        "Film → Drama → Romanze",
        "Nein"
)
} 

function familienfilm(){
showPage(`
<h3>Du hast Familienfilm gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="fam_pixar()">Pixar</button>
<button onclick="fam_dreamworks()">Dreamworks</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function fam_pixar(){
showPage(`
<h3>Du hast Pixar gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="fam_cars()">Autos</button>
<button onclick="fam_fantasie()">Fantasie</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function fam_cars (){
filmSeite(
        "Cars",
        "",
        "2006",
        "1h 56min",
        "0",
       "Action • Familienfilm • Komödie",
        "Lightning McQueen ist einer der talentiertesten Rennwagen. Um den größten Preis seiner Karriere zu gewinnen, muss er jedoch das Rennen in Kalifornien für sich entscheiden. Auf dem Weg zum Austragungsort verliert ihn sein Transporttruck und McQueen landet in der Kleinstadt Radiator Springs an der legendären Route 66. Dort wird er nach seinem rüpelhaften Benehmen zu Zwangsarbeit verdonnert: Er muss die Hauptstraße reparieren. Schon bald schließt er neue Freundschaften und lernt für das Leben.",
        "Randy Newman",
        "John Lasseter",
        "Owen Wilson • Bonnie Hunt • Paul Newman",
        "Film → Familienfilm → Pixar → Autos",
        "Nein"
)
} 

function fam_fantasie(){
filmSeite(
        "Die Monster AG",
        "",
        "2001",
        "1h 32min",
        "6",
       "Action • Familienfilm • Komödie",
        "Die Monster AG ist eine große und erfolgreiche Schrei-Verarbeitungsfabrik der Monsterwelt. Nacht für Nacht begeben sich die angestellten Monster in die Zimmer schlafender Kinder und erschrecken sie, um ihre Angstschreie einzusammeln. Die Monster Sulley und Mike Wazowski sind ein überaus erfolgreiches Team. Doch eines Tages geschieht das, was alle Monster fürchten: Ein Menschenkind gelangt in die Monsterwelt und sorgt dort für ein riesiges Durcheinander.",
        "Randy Newman",
        "Pete Docter",
        "Billy Crystal • John Goodman • Mary Gibbs",
        "Film → Familienfilm → Pixar → Fantasie",
        "Ja"
)
} 

function fam_dreamworks(){
showPage(`
<h3>Du hast Dreamworks gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="fam_comedey()">Komödie</button>
<button onclick="fam_abenteuer()">Abenteuer</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function fam_comedey (){
filmSeite(
        "Kung Fu Panda",
        "",
        "2008",
        "1h 32min",
        "6",
       "Action • Familienfilm • Komödie",
        "Der tollpatschige Panda Po wünscht sich nichts sehnlicher, als Kung-Fu-Kämpfer zu sein. Schwerfällig und ungeschickt, wie er ist, darf er aber gerade mal Suppen im Gasthaus seines Vaters servieren. Als er überraschend zum Drachenkrieger gekürt wird, muss er jedoch schnell Kung-Fu lernen, um sein Tal beschützen zu können. Dabei bringt er seine bestens trainierten Mitstreiter zur Verzweiflung. Aber seine Meister müssen aus dem Taugenichts trotzdem einen Helden machen.",
        "Hans Zimmer • John Powel",
        "Mark Osborne • John Stevenson",
        "Jack Black • Dustin Hoffman • Angelina Jolie",
        "Film → Familienfilm → Dreamworks → Komödie",
        "Nein"
)
} 

function fam_abenteuer(){
filmSeite(
        "Drachenzaehmen leicht gemacht",
        "",
        "2010",
        "1h 38min",
        "6",
       "Action • Familienfilm • Komödie",
        "Das Wikingerdorf Berk wird regelmäßig von Drachen angegriffen. Der schwächliche, aber kluge Häuptlingssohn Hicks schafft es eines Tages einen Nachtschatten, einen der gefährlichsten Drachenarten, abzuschießen. Er entdeckt den verletzten Drachen, pflegt ihn und eine innige Freundschaft entsteht, die Hicks' Leben komplett umkrempelt. Er schafft es schließlich auch, die schlechte Meinung, die die Dorfbewohner über Drachen haben, umzukehren.",
        "John Powel",
        "Chris Sanders • Dean DeBlois",
        "Jay Baruchel • America Ferrera • Randy Thom",
        "Film → Familienfilm → Dreamworks → Abenteuer",
        "Nein"
)
} 

function scifi(){
showPage(`
<h3>Du hast Sci-Fi gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="scifi_world()">neue Welten</button>
<button onclick="scifi_philosopie()">Philosophie</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function scifi_world(){
showPage(`
<h3>Du hast neue Welten gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="scifi_epic()">epische Welten</button>
<button onclick="scifi_ruhig()">ruhige Atmosphäre</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function scifi_epic(){
showPage(`
<h3>Du hast epische Welten gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="scifi_politik()">Politik</button>
<button onclick="scifi_abenteuer()">Abenteuer</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function scifi_abenteuer(){
showPage(`
<h3>Du hast Abenteuer gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="scifi_story()">Story</button>
<button onclick="scifi_visuals()">Visuals</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function scifi_story(){
filmSeite(
        "Star Wars: Episode I",
        "Die dunkle Bedrohung",
        "1999",
        "2h 16min",
        "6",
       "Action • Science-Fiction • Abenteuer",
        "Die geldgierige Handelsföderation belagert den friedlichen Planeten Naboo der jungen Königin Amidala. Jedi-Meister Qui-Gon Jinn und sein Schüler Obi-Wan Kenobi werden vom Hohen Rat der Jedi zu Friedensverhandlungen geschickt. Als ihre Mission scheitert, fliehen die Jedi mit Amidala auf den Wüstenplaneten Tatooine. Dort lernen sie den neunjährigen Anakin Skywalker kennen, in dem Qui-Gon eine starke Veranlagung zur Macht erkennt. Er nimmt den Jungen mit, um ihn zum Jedi auszubilden.",
        "John Williams",
        "George Lucas",
        "Ewan McGregor • Liam Neeson • Jake Lloyd • Natalie Portman",
        "Film → Sci-Fi → neue Welten → epische Welten → Abenteuer → Story",
        "Ja"
)
} 

function scifi_visuals(){
filmSeite(
        "Avatar",
        "Aufbruch nach Pandora",
        "2009",
        "2h 42min",
        "12",
       "Action • Science-Fiction • Abenteuer",
        "Der gelähmte Ex-Marine Jake Sully nimmt auf dem fremden Planeten Pandora an einem wissenschaftlichen Experiment teil. Mithilfe eines sogenannten Avatars, eines Hybriden, der mental gesteuert wird und ihm eine neue Art der Mobilität verleiht, erkundet er den Planeten. Dabei trifft er die schöne Na'vi-Frau Neytiri. Durch sie lernt er das Leben und die Kultur der Ureinwohner Pandoras kennen und wird hineingezogen in den Kampf, der das Schicksal des Planeten und seiner Bewohner entscheidet.",
        "James Horner",
        "James Cameron",
        "Zoe Saldana • Sam Worthington • Sigourney Weaver",
        "Film → Sci-Fi → neue Welten → epische Welten → Abenteuer → Visuals",
        "Ja"
)
} 

function scifi_politik(){
filmSeite(
        "Dune",
        "",
        "2021",
        "2h 35min",
        "12",
       "Action • Science-Fiction • Abenteuer",
        "Im Jahre 10191 entbrennt ein gigantischer Machtkampf um die Vorherrschaft über das galaktische Imperium der Menschheit: Aus diesem Grunde schickt der kosmische Imperator Shaddam IV. Fürst Leto auf den unwirtlichen Wüstenplaneten Arrakis, wo monströse Sandwürmer leben, die eine mentale Droge - das Spice - produzieren. Doch Letos Sohn Paul wird mithilfe der Droge zum Erlöser und Befreier der unterdrückten Wüstenplaneten-Bewohner im Kampf gegen Shaddams Truppen.",
        "Hans Zimmer",
        "Denis Villeneuve",
        "Timothée Chalamet • Zendaya • Rebecca Ferguson",
        "Film → Sci-Fi → neue Welten → epische Welten → Politik",
        "Ja"
)
} 
	
function scifi_ruhig(){
showPage(`
<h3>Du hast ruhige Atmosphäre gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="scifi_warm()">Nostalgie</button>
<button onclick="scifi_action()">Action</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function scifi_warm(){
filmSeite(
        "E.T.",
        "Der Außerirdische",
        "1982",
        "2h 0min",
        "6",
       "Familienfilm • Science-Fiction • Abenteuer",
        "Eines Tages findet der zehnjährige Elliott in seinem Schuppen einen Außerirdischen. Elliott freundet sich mit dem kleinen, schrumpeligen Alien an. Er nennt ihn 'E.T.' und versteckt ihn in seinem Zimmer. E.T. wird aber von großem Heimweh geplagt, und Elliott möchte seinem neuen Freund helfen, Kontakt mit seiner Familie aufzunehmen. Gleichzeitig versucht er aber, die Anwesenheit des Außerirdischen vor seinen Eltern, seiner kleinen Schwester und vor allem vor der Regierung geheim zu halten.",
        "John Williams",
        "Steven Spielberg",
        "Henry Thomas • Drew Barrymore • Robert MacNaughton",
        "Film → Sci-Fi → neue Welten → ruhige Atmosphäre → Nostalgie",
        "Ja"
)
} 

function scifi_action(){
filmSeite(
        "Oblivion",
        "",
        "2013",
        "2h 4min",
        "12",
       "Science-Fiction • Mystery • Abenteuer",
        "Die Erde im Jahr 2077: Die Menschheit hat zwar einen Atomkrieg gegen feindliche Aliens gewonnen, doch der Planet liegt in Schutt und Asche. Während die meisten Überlebenden ins All geflüchtet sind, repariert der Sicherheitstechniker Jack auf der zerstörten Erde Drohnen, die Aliens jagen sollen. Doch dann muss er einer Frau zu Hilfe kommen und eine Kette von Ereignissen bringt ihn auf die Spur einer längst vergessenen Vergangenheit, die alles infrage stellt.",
        "Anthony Gonzalez",
        "Joseph Kosinski",
        "Tom Cruise • Olga Kurylenko • Andrea Riseborough",
        "Film → Sci-Fi → neue Welten → ruhige Atmosphäre → Action",
        "Ja"
)
} 

function scifi_philosopie(){
showPage(`
<h3>Du hast Philosophie gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="scifi_science()">Wissenschaft</button>
<button onclick="scifi_time()">Zeit|Realität</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function scifi_science(){
showPage(`
<h3>Du hast Wissenschaft gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="scifi_action()">philosophisch</button>
<button onclick="scifi_emotion()">emotional</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function scifi_emotion(){
showPage(`
<h3>Du hast emotional gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="scifi_Emotionen()">traurigen Film</button>
<button onclick="scifi_Science2()">Wissenschaft</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function scifi_Emotionen(){
filmSeite(
        "Interstellar",
        "",
        "2014",
        "2h 49min",
        "12",
       "Science-Fiction • Action • Abenteuer",
        "Die Menschheit steht bereits kurz vor ihrer Auslöschung durch Klimawandel und Nahrungsmangel, als ein mysteriöser Riss im Raum-Zeit-Gewebe entdeckt wird, der eine Chance zum Überleben verheißt. Der ehemalige NASA-Pilot Cooper wird mit einem Forscherteam auf eine Mission durch das Wurmloch in ein anderes Sonnensystem geschickt, um nach neuen Lebensräumen zu suchen. Es ist eine Reise ins Ungewisse, denn Wurmlöcher sind noch kaum erforscht, und niemand weiß, was auf der anderen Seite wartet.",
        "Hans Zimmer",
        "Christopher Nolan",
        "Matthew McConaughey • Anne Hathaway • Jessica Chastain",
        "Film → Sci-Fi → Philosophie → Wissenschaft → emotional → trauriger Film",
        "Ja"
)
} 

function scifi_Science2(){
filmSeite(
        "Project Hail Mary",
        "Der Astronaut",
        "2026",
        "2h 36min",
        "12",
       "Wissenschaft • Action • Science-Fiction",
        "Ryland Grace, Professor für Naturwissenschaften, erwacht allein an Bord eines Raumschiffs. Lichtjahre von der Erde entfernt ist er ohne jegliche Erinnerung an seine Identität. Nach und nach kehrt sein Gedächtnis zurück, und er begreift, worum es bei seiner Mission geht: Er soll das Rätsel um eine mysteriöse Substanz lösen, die das Erlöschen der Sonne verursacht. Um die Menschheit zu retten, muss er sein wissenschaftliches Wissen und unkonventionelle Ideen einsetzen.",
        "Daniel Pemberton",
        "Phil Lord • Chris Miller",
        "Ryan Gosling • Sandra Hüller • James Ortiz",
        "Film → Sci-Fi → Philosophie → Wissenschaft → emotional → Wissenschaft",
        "Ja"
)
} 

function scifi_time(){
showPage(`
<h3>Du hast Zeit|Realität gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="scifi_mind()">taktischen Film</button>
<button onclick="scifi_chaos()">Chaos</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function scifi_mind(){
filmSeite(
        "Inception",
        "",
        "2010",
        "2h 28min",
        "12",
       "Drama • Action • Science-Fiction",
        "Dank modernster Technologie ist es in naher Zukunft möglich, in Träume und somit in das Unterbewusstsein von Menschen einzusteigen. Das Einsteigen bedeutet mithin auch die Möglichkeit des Diebstahls fremder und bisher ureigenster Ideen. Ein Meisterdieb auf dem neuesten Gebiet der Firmenspionage ist Dom Cobb, was ihn nicht nur im positiven Sinn zu einem besonders gefragten Mann macht. Um endlich wieder ein normales Leben führen zu können, muss er nur noch den einen letzten Job erledigen.",
        "Hans Zimmer",
        "Christopher Nolan",
        "Leonardo DiCaprio • Cillian Murphy • Marion Cotillard",
        "Film → Sci-Fi → Philosophie → Zeit → taktischer Film",
        "Ja"
)
} 

function scifi_chaos(){
filmSeite(
        "Zurück in die Zukunft",
        "",
        "1985",
        "1h 56min",
        "12",
       "Komödie • Action • Science-Fiction",
        "Der 17-jährige Marty McFly hat es nicht leicht: Die Schule stinkt ihm, seine Rockband verliert einen Wettbewerb und er hat Angst, als Loser wie sein Vater zu enden. Sein einziger Trost ist der exzentrische Wissenschaftler Doc Brown, der einen Sportwagen zu einer Zeitmaschine umgebaut hat. Ehe sich Marty versieht, rast er in die 50er Jahre zurück und stellt damit das komplette Zeitkontinuum seines Lebens auf den Kopf.",
        "Alan Silvestri",
        "Robert Zemeckis",
        "Michael J. Fox • Christopher Lloyd • Lea Thompson",
        "Film → Sci-Fi → Philosophie → Zeit → Chaos",
        "Ja"
)
} 

function fantasy(){
showPage(`
<h3>Du hast Fantasy gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="fantasie_Abenteuer()">Abenteuer</button>
<button onclick="fantasie_Welten()">neue Welten</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function fantasie_Abenteuer(){
showPage(`
<h3>Du hast Abenteuer gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="fantasie_Action()">Action</button>
<button onclick="fantasie_Vibes()">Atmosphäre</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function fantasie_Action(){
filmSeite(
        "Fluch der Karibik",
        "",
        "2003",
        "2h 23min",
        "12",
       "Komödie • Action • Abenteuer • Fantasy",
        "Die mit einem Fluch beladenen Piraten von Captain Barbossa bringen das Schiff des Piratenkapitäns Jack Sparrow in ihre Gewalt, überfallen damit die Hafenstadt Port Royal und entführen die schöne Elizabeth Swann, die Tochter des Gouverneurs. Der abenteuerlustige Schmied Will Turner, Elizabeths Freund seit Kindheitstagen, nimmt gemeinsam mit dem verwegenen Jack Sparrow die Verfolgung auf. Noch ahnen beide nicht, welcher Fluch auf den Piraten lastet.",
        "Klaus Badelt",
        "Gore Verbinski",
        "Johnny Depp • Keira Knightley • Orlando Bloom",
        "Film → Fantasy → Abenteuer → Action",
        "Ja"
)
} 

function fantasie_Vibes(){
filmSeite(
        "Flow",
        "",
        "2024",
        "1h 25min",
        "0",
       "Animationsfilm • Abenteuer • Fantasy",
        "Eine Katze erwacht in einem von Wasser überfluteten Universum, in dem jegliches menschliches Leben verschwunden zu sein scheint. Sie findet Zuflucht auf einem Boot mit einer Gruppe anderer Tiere. Doch die Verständigung mit ihnen erweist sich als eine noch größere Herausforderung als die Überwindung ihrer Angst vor dem Wasser. Alle müssen nun lernen, ihre Unterschiede zu überwinden und sich an die neue Welt anzupassen, die vor ihnen liegt.",
        "Gints Zilbalodis • Rihards Zalupe",
        "Gints Zilbalodis",
        "N/A",
        "Film → Fantasy → Abenteuer → Atmosphäre",
        "Nein"
)
} 

function fantasie_Welten(){
showPage(`
<h3>Du hast neue Welten gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="fantasie_leicht()">leichten Film</button>
<button onclick="fantasie_ernst()">ernsten Film</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function fantasie_ernst(){
showPage(`
<h3>Du hast ernsten Film gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="fantasie_epic2()">epische Welten</button>
<button onclick="fantasie_magic()">Magie</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function fantasie_epic2(){
filmSeite(
        "Der Herr der Ringe",
        "Die Gefährten",
        "2001",
        "3h 28min",
        "12",
       "Abenteuer • Action • Fantasy",
        "Am 111. Geburtstag seines Onkels Bilbo erbt der junge Hobbit Frodo einen magischen Ring. Doch mit dem Erbe bekommt er auch eine große Verantwortung. Der Ring entpuppt sich als der 'Eine Ring' des bösen Zauberers Sauron, der ganz Mittelerde ins Verderben stürzen will. Der einzige Weg, Mittelerde zu retten, ist es, den Ring ein für alle Mal zu zerstören. Doch dazu muss sich Frodo zum weit entfernten Schicksalsberg begeben und unterwegs lauern viele dunkle Gefahren.",
        "Howard Shore",
        "Peter Jackson",
        "Elijah Wood • Christopher Lee • Orlando Bloom • Viggo Mortensen",
        "Film → Fantasy → neue Welten → ernster Film  → epische Welten",
        "Ja"
)
} 

function fantasie_magic(){
filmSeite(
        "Harry Potter",
        "Der Stein der Weisen",
        "2001",
        "2h 32min",
        "6",
       "Abenteuer • Action • Fantasy",
        "Der junge Waise Harry Potter wächst bei seiner Tante und seinem Onkel auf, von denen er nur ausgenutzt wird. Kurz vor seinem elften Geburtstag ändert sich jedoch sein Leben, als er eine Einladung nach Hogwarts erhält, eine Schule für Hexerei und Zauberei. Dort erwarten ihn magische Geschöpfe, Zaubertrankunterricht und der Lehrer Snape, der ihn nicht zu mögen scheint. In seinen Mitschülern Ron und Hermine findet Harry Freunde. Und bald bekommt er es mit dem bösesten aller Zauberer zu tun.",
        "John Williams",
        "Chris Columbus",
        "Daniel Radcliffe • Emma Watson • Rupert Grint • Tom Felton",
        "Film → Fantasy → neue Welten → ernster Film  → Magie",
        "Nein"
)
} 

function fantasie_leicht(){
filmSeite(
        "Der Hobbit",
        "Eine unerwartete Reise",
        "2012",
        "2h 49min",
        "12",
       "Abenteuer • Action • Fantasy",
        "Der Hobbit Bilbo Beutlin wird vom Zauberer Gandalf auf ein großes Abenteuer geschickt, denn er soll den Zwergen helfen, ihren Schatz zurückzubekommen. Die Kostbarkeiten liegen auf einem Berg, bewacht von einem Drachen in einem Gebiet, das ursprünglich den Zwergen gehörte. Während ihrer Reise begegnen sie allerlei Gestalten, die sie auf ihrem Weg begleiten und ihnen bei ihrer Mission helfen. Eine besondere Anziehungskraft geht dabei von einem goldenen Ring aus, den Gollum bei sich trägt.",
        "Howard Shore",
        "Peter Jackson",
        "Martin Freeman • Ian McKellen • Elijah Wood",
        "Film → Fantasy → neue Welten → leichter Film",
        "Ja"
)
} 

function horror(){
showPage(`
<h3>Du hast Horror gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="horror_monster()">Monster</button>
<button onclick="horror_killer()">Serienmörder</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function horror_monster(){
filmSeite(
        "Das Ding aus einer anderen Welt",
        "",
        "1982",
        "1h 49min",
        "16",
       "Horror • Science-Fiction • Thriller",
        "Im Winter 1982 entdeckt ein zwölfköpfiges Wissenschaftlerteam in einer entlegenen Forschungsstation am Südpol einen Außerirdischen, der über 100.000 Jahre im Schnee begraben war. Als er aufgetaut ist, tritt der Alien in immer wieder neuer Gestalt auf, verbreitet Panik unter den Forschern und wird schließlich einer von ihnen.",
        "Ennio Morricone",
        "John Carpenter",
        "Kurt Russell • Keith David • Wilford Brimley",
        "Film → Horror → Monster",
        "Nein"
)
} 

function horror_killer(){
showPage(`
<h3>Du hast Serienmörder gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="horror_funny()">etwas Humor</button>
<button onclick="horror_ernst()">ernster Horror</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function horror_funny(){
filmSeite(
        "Scream",
        "Schrei!",
        "1996",
        "1h 43min",
        "18",
       "Horror • Action • Thriller",
        "In der Kleinstadt Woodsboro treibt ein maskierter Serienmörder sein Unwesen, dem immer mehr Teenager zum Opfer fallen. Die Highschool-Schülerin Sidney trifft es besonders schlimm: Sie muss sich nicht nur mit dem Tod ihrer Mitschüler und Freunde auseinandersetzen, sondern auch mit dem Jahrestag der Ermordung ihrer Mutter. Als Sidney plötzlich selbst ins Visier des Killers gerät, machen sich Paranoia und Misstrauen in der Stadt breit. Es könnte jeder der Mörder sein.",
        "Marco Beltrami",
        "Wes Craven",
        "Neve Campbell • David Arquette • Courteney Cox",
        "Film → Horror → Serienmörder → etwas Humor",
        "Nein"
)
} 

function horror_ernst(){
filmSeite(
        "Saw",
        "",
        "2004",
        "1h 43min",
        "18",
       "Horror • Krimi • Thriller",
        "Ohne Erinnerung daran, was geschehen ist, erwachen der Arzt Dr. Lawrence Gordon und der Fotograf Adam Stanheight in einem schmutzigen Badezimmer, an den Rohren gegenüberliegender Wände festgekettet. Zwischen ihnen liegt eine Leiche und ein Tonband, auf dem ihr Entführer Anweisungen gibt. Langsam realisieren die beiden, dass sie in die Hände des Serienkillers Jigsaw gefallen sind und sein perverses Spiel mitspielen müssen, um zu überleben.",
        "Charlie Clouser",
        "James Wan",
        "Tobin Bell • Cary Elwes • Leigh Whannell • Shawnee Smith",
        "Film → Horror → Serienmörder → ernster Horror",
        "Nein"
)
} 

function Dokumentation(){
showPage(`
<h3>Du hast Dokumentation gewählt!</h3>
<h2>Was willst du lieber?</h2>
<button onclick="doc_chess()">Schach</button>
<button onclick="doc_f1()">Formel 1</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function doc_chess(){
filmSeite(
        "Die Koenigin des Schachs",
        "",
        "2026",
        "1h 33min",
        "6",
       "Dokumentation • Biografie • Sportfilm",
        "Das ungarische Schachgenie Judit Polgár führte bereits im Alter von 12 Jahren die Weltrangliste ihres Sports an. Nur vier Jahre später brach sie Bobby Fischers Rekord und wurde zur jüngsten Schachgroßmeisterin der Welt. Allerdings wird die Welt des Schachs von Männern beherrscht, weshalb sich Judit nicht nur gegen ihre Gegner, sondern auch gegen Geschlechterbarrieren und Sexismus durchsetzen musste.",
        "Camilo Forero",
        "Rory Kennedy",
        "Judit Polgár • Garry Kasparov • Susan Polgar • Sofia Polgar",
        "Film → Dokumentation → Schach",
        "Nein"
)
} 

function doc_f1(){
filmSeite(
        "The Seat",
        "",
        "2025",
        "0h 40min",
        "6",
       "Dokumentation • Biografie • Sportfilm",
        "Der 18-jährige Italiener Andrea Kimi Antonelli tritt in die Fußstapfen des siebenfachen Weltmeisters Lewis Hamilton im Formel-1-Team Mercedes. Die Kurzdokumentation beschäftigt sich mit den Ideen von Team-Principal Toto Wolff und dem Druck auf Kimis Schultern.",
        "Giosuè Greco",
        "Kyle Thrash",
        "Andrea Kimi Antonelli • Toto Wolff • Peter 'Bono' Bonnington • Marco Antonelli • Maggie Antonelli",
        "Film → Dokumentation → Formel 1",
        "Nein"
)
} 

function actionserie(){
showPage(`
<h3>Du hast Action Serie gewählt!</h3>
<button	 onclick="actions_story()">Story</button>
<button onclick="action_action()">Kämpfe</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function actions_story(){
showPage(`
<h3>Du hast Story gewählt!</h3>
<button onclick="action_welten()">neue Welten</button>
<button onclick="action_time()">Zeitreisen</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_welten(){
serieSeite(
        "Arcane",
        "2021",
        "2 Staffeln",
        "16",
        "Animation • Action • Science-Fiction",
        "Vor dem Hintergrund der unterschiedlichen Städte Piltover und Zaun kämpfen zwei Schwestern auf entgegengesetzten Seiten in einem Krieg zwischen verschiedenen Technologien von Zauberern und konkurrierenden Glaubensrichtungen.",
        "Alex Seaver • Alexander Temple",
        "Ella Purnell • Hailee Steinfeld • Katie Leung • Harry Lloyd",
        "Serie → Action → Story → neue Welten",
        "Netflix"
)
}

function action_time(){
serieSeite(
        "Loki",
        "2021",
        "2 Staffeln",
        "12",
        "Drama • Action • Science-Fiction",
        "In der Marvel-Serie Loki versucht der Trickster-Gott Loki mit einer anderen Version von ihm - Sylvie - und dem TVA Mitarbeiter Mobius einen unbekannten Bösewicht ausfindig zu machen. Das alles ist dann doch komplizierter als sie alle am Anfang gedacht haben.",
        "Kate Herron",
        "Tom Hiddleston • Sophia Di Martino • Owen Wilson • Jonathan Majors",
        "Serie → Action → Story → Zeitreisen",
        "Disney +"
)
}

function action_action(){
showPage(`
<h3>Du hast Kämpfe gewählt!</h3>
<button onclick="action_düster()">Düster</button>
<button onclick="action_thriller()">Thriller</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function action_düster(){
serieSeite(
        "Marvel’s Daredevil",
        "2015",
        "3 Staffeln",
        "16",
        "Drama • Action • Thriller",
        "Der als Kind erblindete Matt Murdock kämpft im New Yorker Stadtteil Hell's Kitchen gegen Unrecht und Verbrechen – tagsüber als Anwalt, nachts als Superheld Daredevil. Seine Bemühungen sind Wilson Fisk – auch bekannt als Kingpin – und anderen Kriminellen ein Dorn im Auge. Obwohl Murdock als Anwalt an die Efiizienz des Justizsystems zu glauben scheint, nimmt sein anderes Ich die Dinge lieber selbst in die Hand, um die Nachbarschaft zu beschützen.",
        "Drew Goddard",
        "Charlie Cox • Deborah Ann Woll • Vincent D’Onofrio",
        "Serie → Action → Kämpfe → düster",
        "Disney +"
)
}

function action_thriller(){
serieSeite(
        "24",
        "2001",
        "9 Staffeln",
        "16",
        "Drama • Action • Thriller",
        "Kiefer Sutherland spielt die Hauptrolle des Jack Bauer in dieser einzigartigen Fernsehserie, in der die gesamte Staffel an einem Tag stattfindet, wobei jede der 24 Episoden eine Stunde in Echtzeit erzählt.",
        "Jon Cassar",
        "Kiefer Sutherland • Mary Lynn Rajskub • Elisha Cuthbert",
        "Serie → Action → Kämpfe → Thriller",
        "Disney +"
)
}

function comedyserie(){
showPage(`
<h3>Du hast Comedy Serie gewählt!</h3>
<button onclick="comedys_alltag()">Alltag</button>
<button onclick="comedys_action()">Action</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function comedys_alltag(){
showPage(`
<h3>Du hast Alltag gewählt!</h3>
<button onclick="comedys_Familie()">Familie</button>
<button onclick="comedys_Arbeit()">Arbeit</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function comedys_action(){
serieSeite(
        "Brooklyn Nine-Nine",
        "2013",
        "8 Staffeln",
        "12",
        "Sitcom • Komödie • Krimi",
        "Detective Jake Peralta arbeitet im Polizeirevier 99 in Brooklyn. Er ist aufgeweckt, manchmal kindisch, aber dennoch ein ausgezeichneter Polizist. Auf dem Revier geht es chaotisch und unorthodox zu - bis zu dem Zeitpunkt, an dem der neue Chef Ray Holt die Zügel in die Hand nimmt. Er nimmt Vorschriften und seinen Job sehr ernst und verkörpert das genaue Gegenteil von Jake Peralta. Sein Ziel ist, den 99. Bezirk New Yorks zu einem sicheren Ort und den Chaotentrupp des Police Departments zu einer seriösen Abteilung zu machen. Nach einem anfänglichen Kleinkrieg zwischen den Mitarbeitern und ihrem neuen Chef beginnt das Team zusammenzuarbeiten, wobei es die Polizisten nicht immer schaffen, private Angelegenheiten strikt von beruflichen zu trennen.",
        "Dan Goor • Michael Schur",
        "Andy Samberg • Melissa Fumero • Andre Braugher • Stephanie Beatriz",
        "Serie → Komödie → Action",
        "RTL + • Joyn • Prime • Netflix"
)
}

function comedys_Familie(){
serieSeite(
        "Modern Family",
        "2009",
        "11 Staffeln",
        "12",
        "Sitcom • Komödie • Drama",
        "Drei unkonventionelle und verrückte Familien erleben das tägliche Chaos des Zusammenlebens. Jay Pritchett und seine wesentlich jüngere Frau Gloria erziehen gemeinsam Glorias Sohn Manny. Jays Tochter, die überfürsorgliche Claire, lebt mit ihrem Mann Phil und drei Kindern ein klassisches Familienleben und kümmert sich um den Haushalt und die Erziehung. Jays Sohn Mitchell hat mit seinem Lebensgefährten Cameron ein vietnamesisches Mädchen namens Lily adoptiert. Zusammen bilden sie alle eine liebenswerte bunte Mischung aus Generationen, Ethnien, den verschiedensten Werten, sexuellen Interessen und Problemen.",
        "Gail Mancuso • Steven Levitan",
        "Julie Bowen • Ty Burrell • Sarah Hyland • Eric Stonestreet • Nolan Gould • Jesse Tyler Ferguson • Sofía Vergara • Ariel Winter • Ed O’Neill",
        "Serie → Komödie → Alltag → Familie",
        "Disney +"
)
}

function comedys_Arbeit(){
serieSeite(
        "The Office",
        "2005",
        "9 Staffeln",
        "12",
        "Sitcom • Komödie • Parodie",
        "Die Mitarbeiter einer Papierfirma kämpfen sich in einem Großraumbüro durch ihren Alltag. Der Abteilungsleiter versucht sich die Sympathien seiner Mitarbeiter mit dümmlichen Witzen, statt mit Kompetenz zu erschleichen.",
        "Greg Daniels",
        "Jenna Fischer • John Krasinski • Steve Carell",
        "Serie → Komödie → Alltag → Arbeit",
        "Disney + • Netflix"
)
}

function romantischeserie(){
showPage(`
<h3>Du hast Romantische Serie gewählt!</h3>
<button onclick="rom_cute()">romantisch</button>
<button onclick="rom_drama()">Drama</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function rom_cute(){
showPage(`
<h3>Du hast romantisch gewählt!</h3>
<button onclick="rom_fantasy()">Fantasy</button>
<button onclick="rom_history()">Drama</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function rom_fantasy(){
serieSeite(
        "My Demon",
        "2023",
        "1 Staffeln",
        "12",
        "Drama • Komödie • Action",
        "Der Dämon Jeong Gu-won ist Menschen in jeder Hinsicht überlegen, aber eines Tages beginnt er ganz plötzlich seine Kräfte zu verlieren. Um sie wieder zu bekommen, muss er mit der Konzern-Erbin Do Do-hee zusammenarbeiten. Je länger die beiden ungleichen Partner zusammenarbeiten, desto mehr verlieben sie sich ineinander.",
        "Kim Jang-Han",
        "Song Kang • Kim Yu-jeong • Jo Hye-joo",
        "Serie → Romantik → romantisch → Fantasy",
        "Netflix"
)
}

function rom_history(){
serieSeite(
        "Bridgerton",
        "2020",
        "4 Staffeln",
        "16",
        "Drama • historisch • Romantik",
        "Während der Ballsaison im Jahr 1813 in der Londoner High Society versuchen die acht Geschwister der Familie Bridgerton die Liebe zu finden. Als die älteste Tochter eine Romanze mit dem Duke von Hastings vorgibt, entstehen langsam echte Gefühle.",
        "Tom Verica",
        "Jonathan Bailey • Nicola Coughlan • Phoebe Dynevor",
        "Serie → Romantik → romantisch → Drama",
        "Netflix"
)
}

function rom_drama(){
showPage(`
<h3>Du hast Drama gewählt!</h3>
<button onclick="rom_teen()">Teenager</button>
<button onclick="rom_medi()">Medizin</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function rom_teen(){
serieSeite(
        "XO, Kitty",
        "2023",
        "3 Staffeln",
        "12",
        "Drama • Komödie • Romantik",
        "Kitty Song Covey ist die jüngste Tochter der Familie und reist zu ihrem vermeintlichen Schwarm ans andere Ende der Welt. Allerdings stellt sie schnell fest, dass die Beziehungen dort viel komplizierter sind, als es zunächst den Anschein hat.",
        "Katina Medina Mora",
        "Anna Cathcart • Sang Heon Lee • Gia Kim • Anthony Keyvan",
        "Serie → Romantik → Drama → Teenager",
        "Netflix"
)
}

function rom_medi(){
serieSeite(
        "In aller Freundschaft - Die jungen Ärzte",
        "2015",
        "10 Staffeln",
        "12",
        "Drama • Arztserie • Romantik",
        "Dennis Sturm versucht, Dr. Moreaus Portemonnaie zu klauen. Leider wird er auf der Flucht vor dem Oberarzt von einem Rettungswagen angefahren. Gut nur, dass die beiden schon im Klinikum sind. Dennis soll so schnell wie möglich operiert werden.",
        "Steffen Mahnert",
        "Sanam Afrashteh • Philipp Danne • Roy Peter Link • Stefan Ruppe",
        "Serie → Romantik → Drama → Medizin",
        "Disney + • ARD Mediathek"
)
}

function dramaserie(){
showPage(`
<h3>Du hast Drama Serie gewählt!</h3>
<button onclick="draama_plot()">Plot</button>
<button onclick="draama_action()">Action</button>
<button onclick="draama_sci_fi()">Sci-Fi</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function draama_plot(){
showPage(`
<h3>Du hast Plot gewählt!</h3>
<button onclick="draama_dark()">Düster</button>
<button onclick="draama_personen()">Fokus auf Personen</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function draama_dark(){
showPage(`
<h3>Du hast Düster gewählt!</h3>
<button onclick="draama_pys1()">psychologisch</button>
<button onclick="draama_emotional1()">emotional</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function draama_pys1(){
serieSeite(
        "Breaking Bad",
        "2008",
        "5 Staffeln",
        "16",
        "Drama • Krimi • Thriller",
        "Kurz nach seinem 50. Geburtstag erhält der unscheinbare Familienvater und Chemielehrer Walter White eine niederschmetternde Krebsdiagnose und ist verzweifelt. Sein geringes Gehalt reicht weder für die Behandlung noch für eine Absicherung der Familie nach seinem Tod. Als er seinen Schwager Hank, ein DEA-Agent, zu einem Drogen-Einsatz begleitet, hat Walter jedoch eine wahnwitzige Idee. In seiner Verzweiflung trifft er die folgenschwere Entscheidung, sein Wissen als Chemieexperte zu nutzen, um Crystal Meth von besonders guter Qualität herzustellen. Mit der Hilfe seines ehemaligen Schülers Jesse Pinkmann, jetzt ein Kleinkrimineller, will er die Droge verkaufen. In der Zeit, die ihm noch bleibt, will er auf diese Weise so viel Geld wie möglich verdienen und für seine Familie beiseitelegen. Also beginnen Walter und Jesse in einem alten Wohnmobil in der Wüste von New Mexiko, Meth zu kochen.",
        "Vince Gilligan",
        "Bryan Cranston • Aaron Paul • Anna Gunn • Dean Norris",
        "Serie → Drama → Plot → düster → psychologisch",
        "Netflix"
)
}

function draama_emotional1(){
serieSeite(
        "The Bear: King of the Kitchen",
        "2022",
        "5 Staffeln",
        "12",
        "Drama • Komödie",
        "Der erfolgreiche Koch Carmen 'Carmy' Berzatto übernimmt den heruntergekommen Sandwich-Shop seiner Familie, nachdem sich sein Bruder Michael das Leben genommen hat. Bei dem Versuch, das Geschäft zu modernisieren, stößt er immer wieder auf Hindernisse.",
        "Christopher Storer",
        "Jeremy Allen White • Ayo Edebiri • Molly Gordon",
        "Serie → Drama → Plot → düster → emotional",
        "Disney +"
)
}

function draama_personen(){
showPage(`
<h3>Du hast Fokus auf Personen gewählt!</h3>
<button onclick="draama_relationship()">Beziehungen</button>
<button onclick="draama_talent()">Genies</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function draama_relationship(){
serieSeite(
        "Grey’s Anatomy",
        "2005",
        "23 Staffeln",
        "12",
        "Drama • Romantik • Medizin",
        "Fünf angehende Ärzte und ihre Mentoren arbeiten, streiten und lieben sich im Seattle Grace Hospital. Als Assistenzärzte sind Meredith Grey, Cristina Yang, George O'Malley, Izzie Stevens und Alex Karev zwar auf viel Drama im OP-Saal vorbereitet, doch auch außerhalb der Arbeit beginnt für die jungen Praktikanten eine wilde Achterbahnfahrt. Freundschaftsdramen und die große Liebe sind vorprogrammiert, ebenso wie schmerzvolle Verluste und krankhafter Neid. Zwar sollten Emotionen die Arbeit nicht beeinflussen, doch nur allzu oft bringt ein Patient Turbulenzen in ihr Krankenhausleben.",
        "Debbie Allen",
        "Ellen Pompeo • Chandra Wilson • Patrick Dempsey",
        "Serie → Drama → Plot → Personen → Beziehungen",
        "Disney +"
)
}

function draama_talent(){
showPage(`
<h3>Du hast Genies gewählt!</h3>
<button onclick="draama_chess()">Schach</button>
<button onclick="draama_karriere()">Karriere</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function draama_chess(){
serieSeite(
        "Das Damengambit",
        "2020",
        "1 Staffeln",
        "16",
        "Drama • Sportdrama • Coming-of-Age",
        "Die junge Elizabeth wächst in den 1950er Jahren in einem Waisenhaus in Kentucky auf. Schon bald entdeckt sie ihr Talent zum Schachspielen und versucht, die von Männern dominierte Schachwelt zu erobern. Jedoch kämpft sie mit einem Suchtproblem.",
        "Scott Frank",
        "Anya Taylor-Joy • Thomas Brodie-Sangster • Harry Melling",
        "Serie → Drama → Plot → Personen → Genies → Schach",
        "Netflix"
)
}

function draama_karriere(){
serieSeite(
        "Suits",
        "2011",
        "9 Staffeln",
        "12",
        "Drama • Komödie • Crime",
        "Harvey Specter ist einer der gefragtesten Anwälte New Yorks, der bei der renommierten Kanzlei Person Hardman schnell Karriere gemacht hat. Als er zum Senior Partner befördert wird, ist er aufgrund der Unternehmenspolitik gezwungen, einen jungen Anwalt als Mitarbeiter einzustellen. Seine Wahl fällt auf den hochbegabten Mike Ross. Dieser verfügt über einen schnellen Verstand, beinahe enzyklopädisches juristisches Wissen und ein fotografisches Gedächtnis. Es gibt nur ein Problem: Mike hat keinen juristischen Hochschulabschluss, da er wegen einer Dummheit der Hochschule verwiesen wurde. Harvey stellt ihn dennoch ein und beschließt, diesen speziellen Umstand geheim zu halten.",
        "Aaron Korsh",
        "Gabriel Macht • Sarah Rafferty • Rick Hoffman",
        "Serie → Drama → Plot → Personen → Genies → Karriere",
        "ZDF Mediatek • Prime • Netflix"
)
}
 
function draama_action(){
showPage(`
<h3>Du hast Action Serie gewählt!</h3>
<button onclick="draama_brutal()">Brutal</button>
<button onclick="draama_konflikt()">Konflikte</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function draama_brutal(){
showPage(`
<h3>Du hast Düster gewählt!</h3>
<button onclick="draama_pys2()">psychologisch</button>
<button onclick="draama_horror1()">Horror</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function draama_pys2(){
serieSeite(
        "Squid Game",
        "2021",
        "3 Staffeln",
        "16",
        "Drama • Thriller • Horror",
        "Hunderte Menschen in finanziellen Schwierigkeiten werden zu einem mysteriösen Überlebenswettbewerb eingeladen. Sie nehmen an einer Reihe traditioneller Kinderspiele mit tödlichen Wendungen teil und riskieren für das große Preisgeld ihr Leben.",
        "Hwang Dong-hyuk",
        "Lee Jung-jae • Lee Byung-hun • Jung Ho-yeon • T.O.P",
        "Serie → Drama → Action → Brutal → psychologisch",
        "Netflix"
)
}

function draama_horror1(){
serieSeite(
        "The Last of Us",
        "2023",
        "2 Staffeln",
        "16",
        "Drama • Action • Horror",
        "Nachdem die Menschheit von einer Pilzinfektion heimgesucht worden ist, verwandeln sich die Infizierten in aggressive Zombies. Der abgehärtete Überlebende Joel soll die junge Ellie aus einer streng überwachten Quarantänezone schmuggeln.",
        "Neil Druckmann",
        "Bella Ramsey • Pedro Pascal • Kaitlyn Dever",
        "Serie → Drama → Action → Brutal → Horror",
        "RTL + • Prime • HBO MAX • WOW"
)
}

function draama_konflikt(){
showPage(`
<h3>Du hast Konflikte gewählt!</h3>
<button onclick="draama_thriller()">Thriller</button>
<button onclick="draama_fantasy()">Fantasy</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function draama_thriller(){
serieSeite(
        "The Mentalist",
        "2008",
        "7 Staffeln",
        "16",
        "Drama • Crime • Thriller",
        "Patrick Jane ist ein TV-Star und vermeintlicher Zauberer. Er gibt vor, mit Geistern kommunizieren zu können. Doch nachdem der Verbrecher Red John seine Frau und seine Tochter ermordert, hängt er die Karriere als Mentalist an den Nagel. Nach einigen Jahren in der geschlossenen Anstalt beschließt Jane, den Mörder seiner Familie zur Strecke zu bringen. Dafür arbeitet er als Berater des California Bureau of Investigation. Mit seiner bemerkenswerten Menschenkenntnis und Auffassungsgabe schafft er es, knifflige Fälle spielerisch zu lösen. Dabei helfen ihm Teresa Lisbon, Kimball Cho, Wayne Rigsby und Grace Van Pelt. Sein wahres Ziel, Red John zu finden, verliert er nie aus den Augen.",
        "Chris Long",
        "Simon Baker • Robin Tunney • Amanda Righetti",
        "Serie → Drama → Action → Konflikte → Thriller",
        "Joyn • Prime • HBO MAX • Netflix"
)
}

function draama_fantasy(){
showPage(`
<h3>Du hast Fantasy gewählt!</h3>
<button onclick="draama_politik1()">Politik</button>
<button onclick="draama_superpower()">Übernatürliches</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function draama_politik1(){
serieSeite(
        "Game of Thrones",
        "2011",
        "8 Staffeln",
        "16",
        "Drama • Fantasy • Action",
        "Sieben Königreiche bevölkern den Kontinent Westeros, in dem Kriege, Machtkämpfe der Königshäuser, Morde und Intrigen an der Tagesordnung stehen. Während im Norden ein gigantischer Eiswall das Land vor außenstehenden Gefahren beschützt, grenzen Meere den Rest des Kontinents von anderen Ländern und Kulturen ab. Im Zentrum der Machtverschiebungen stehen drei mächtige Adelshäuser: die Starks, die Lennisters und die Baratheons. Doch auch die vor Jahren abgesetzte und verbannte Königsfamilie Targaryen plant ihre Rückkehr an den Sitz der Macht. Die gefährlichen Ränkespiele führen schließlich zu einem Krieg, der den ganzen Kontinent destabilisiert. Darüber hinaus taucht eine unheimliche, Jahrhunderte alte Macht im Norden auf, deren Wirken fürchterliche Folgen für alle Einwohner von Westeros haben wird.",
        "David Nutter",
        "Emilia Clarke • Sophie Turner • Maisie Williams",
        "Serie → Drama → Action → Konflikte → Fantasy → Politik",
        "RTL + • HBO MAX"
)
}

function draama_superpower(){
serieSeite(
        "Supernatural",
        "2005",
        "15 Staffeln",
        "16",
        "Drama • Mystery • Horror",
        "Die Brüder Sam und Dean Winchester haben bereits als Kinder ihre Mutter verloren. Wie sich herausstellte, wurde sie von einem durch Dämonen verursachten Brand getötet. Ihr Vater begab sich seitdem auf die Mission, den Mörder zu finden und auszuschalten. Seine Kinder nahm er mit und lehrte sie den Kampf gegen das Übernatürliche. Sam wollte ein normales Leben führen und ging an die Stanford University studieren, während Dean bei seinem Vater blieb. Als allerdings der Vater der beiden auf mysteriöse Art und Weise verschwindet und Sams Freundin auf eine ähnliche Weise stirbt wie seine Mutter, beschließen die Brüder, sich gemeinsam auf die Suche nach ihrem Vater zu machen. Auf ihrer Reise bekämpfen sie jede übernatürliche Macht, die sich ihnen in den Weg stellt.",
        "Eric Kripke",
        "Jensen Ackles • Jared Padalecki • Misha Collins",
        "Serie → Drama → Action → Konflikte → Fantasy → Übernatürliches",
        "Prime • HBO MAX • Netflix"
)
}

function draama_sci_fi(){
showPage(`
<h3>Du hast Sci-Fi Serie gewählt!</h3>
<button onclick="draama_mystery()">Mystery</button>
<button onclick="draama_emotions()">Emotionen</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function draama_emotions(){
showPage(`
<h3>Du hast Emotionen gewählt!</h3>
<button onclick="draama_pys3()">psychologisch</button>
<button onclick="draama_crime()">Crime</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function draama_pys3(){
serieSeite(
        "Silo",
        "2023",
        "3 Staffeln",
        "16",
        "Drama • Mystery • Science-Fiction",
        "In einer völlig zerstörten, giftigen Zukunft klammert sich eine eingeschworene Gemeinschaft in einem riesigen, hunderte Stockwerke tiefen Untergrundbunker an das nackte Überleben. Strenge Regeln sollen die Menschen vor den Gefahren schützen.",
        "Morten Tyldum",
        "Rebecca Ferguson • Jessica Henwick • Tim Robbins",
        "Serie → Drama → Science-Fiction → Emotionen → psychologisch",
        "Netflix"
)
}

function draama_crime(){
serieSeite(
        "Lucifer",
        "2016",
        "6 Staffeln",
        "16",
        "Drama • Fantasy • Komödie",
        "Lucifer Morningstar ist der Herrscher der Hölle, allgemein auch bekannt als der Teufel. Seine Macht ist unbegrenzt, dennoch langweilt er sich so sehr, dass er beschließt, seinen Höllenort zu verlassen und sich unter die Menschheit zu mischen. Voller Abenteuerdrang macht er sich auf den Weg nach Los Angeles und lässt für die Schönheit der kalifornischen Metropole sein eigenes Königreich im Stich. Anstatt Chaos und Verwüstung unter den Erdlingen zu verbreiten, eröffnet Lucifer einen Nachtclub und verbündet sich mit dem Los Angeles Police Department, um den bösen und kriminellen Menschen in der Stadt das Handwerk zu legen. Es dauert nicht lange, bis er feststellt, dass er nicht der einzige auf der Welt ist, der übernatürliche Kräfte hat.",
        "Eagle Egilsson",
        "Tom Ellis • Lauren German • Kevin Alejandro",
        "Serie → Drama → Science-Fiction → Emotionen → Crime",
        "Prime • Apple TV"
)
}

function draama_mystery(){
showPage(`
<h3>Du hast Mystery gewählt!</h3>
<button onclick="draama_politik2()">politisch</button>
<button onclick="draama_spiritual()">spiritual</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function draama_politik2(){
serieSeite(
        "Yellowstone",
        "2018",
        "5 Staffeln",
        "16",
        "Drama • Western • Thriller",
        "John Dutton gibt alles, um seine Ranch zu beschützen, während sich ein Familiendrama abspielt. Sein Hof ist der größte in den ganzen Vereinigten Staaten von Amerika, liegt in einem Indianerreservat und wurde zum ersten Nationalpark der USA erklärt.",
        "Taylor Sheridan",
        "Kevin Costner • Kelly Reilly • Cole Hauser",
        "Serie → Drama → Science-Fiction → Mystery → Politik",
        "Paramount + • Netflix • WOW • Prime"
)
}

function draama_spiritual(){
showPage(`
<h3>Du hast spiritual gewählt!</h3>
<button onclick="draama_abenteuer()">Abenteuer</button>
<button onclick="draama_religion()">Religion</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function draama_abenteuer(){
serieSeite(
        "Doctor Who",
        "1963",
        "26 Staffeln",
        "12",
        "Drama • Science-Fiction • Mystery",
        "Doctor Who reist durch Raum und Zeit in seinem Raumschiff, das von außen einer Telefonzelle ähnelt, aber von innen ein sehr modernes Raumschiff ist. Immer wieder erlebt er mit seinen irdischen Gefährten Abenteuer und muss gegen das Böse kämpfen.",
        "Douglas Camfield",
        "Tom Baker • William Hartnell • Peter Davison",
        "Serie → Drama → Science-Fiction → Mystery → spiritual → Abenteuer",
        "Disney + • Prime"
)
}

function draama_religion(){
serieSeite(
        "Messiah",
        "2020",
        "1 Staffeln",
        "16",
        "Drama • Mystery • Thriller",
        "Eine CIA-Agentin ermittelt gegen einen charismatischen jungen Mann, dessen Anhänger glauben, er könne Wunder vollbringen. Sie muss herausfinden, ob er wirklich von Gott geleitet wird oder nur ein gefährlicher Betrüger ist.",
        "James McTeigue",
        "Mehdi Dehbi • Sayyid El Alami • Fares Landoulsi",
        "Serie → Drama → Science-Fiction → Mystery → spiritual → Religion",
        "Netflix"
)
}

function familienserie(){
showPage(`
<h3>Du hast Familien Serie gewählt!</h3>
<button onclick="fam_humans()">Menschen</button>
<button onclick="fam_animals()">Tiere</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function fam_humans(){
showPage(`
<h3>Du hast Menschen gewählt!</h3>
<button onclick="fam_realtiy()">Realität</button>
<button onclick="fam_superheros()">Superhelden</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function fam_animals(){
serieSeite(
        "Peppa Wutz",
        "2004",
        "11 Staffeln",
        "0",
        "Animation • Kinderserie • Comedy",
        "Peppa ist ein neugieriges kleines Schweinemädchen. Sie lebt zusammen mit ihren Eltern und ihrem kleinen Bruder Schorsch in einem Haus auf einem Hügel. Peppa erlebt zu Hause, bei Oma und Opa, in der Spielgruppe oder bei Ausflügen spannende Abenteuer.",
        "Mark Baker • Neville Astley",
        "Lily Snowden-Fine • Oliver May • Richard Ridings",
        "Serie → Familie → Tiere",
        "RTL + • Disney + • Paramount + • Prime"
)
}

function fam_superheros(){
serieSeite(
        "Miraculous – Geschichten von Ladybug und Cat Noir",
        "2015",
        "7 Staffeln",
        "6",
        "Animation • Superhelden • Comedy",
        "Marinette und Adrien sind fast so wie die anderen, doch bei der kleinsten Bedrohung von Paris verwandeln sich die beiden in Ladybug und Cat Noir. Sie müssen die Akumas des mysteriösen Hawk Moth fangen, der die Pariser in Super-Bösewichte verwandelt.",
        "Thomas Astruc",
        "Cristina Vee • Bryce Papenbrook • Keith Silverstein",
        "Serie → Familie → Menschen → Superhelden",
        "Disney +"
)
}

function fam_realtiy(){
serieSeite(
        "Barbie - Traumvilla-Abenteuer",
        "2018",
        "3 Staffeln",
        "6",
        "Animation • Kinderserie • Comedy",
        "Barbie und ihre Familie ziehen in ihre neue Traumvilla ein und haben jede Menge Hindernisse zu überwinden.",
        "Conrad Helten",
        "America Young • Cassidy Naber • Cassandra Morris",
        "Serie → Familie → Menschen → Realität",
        "Netflix"
)
}

function scifiserie(){
showPage(`
<h3>Du hast Sci-Fi Serie gewählt!</h3>
<button onclick="scifi_story3()">Story</button>
<button onclick="scifi_action3()">Action</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function scifi_story3(){
showPage(`
<h3>Du hast Story gewählt!</h3>
<button onclick="scifi_tech()">Technologie</button>
<button onclick="scifi_survival()">Survival</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function scifi_tech(){
serieSeite(
        "Black Mirror",
        "2011",
        "7 Staffeln",
        "16",
        "Science-Fiction • Thriller • Drama",
        "Die unabhängigen einzelnen Zukunftsvisionen erzählen von einem düsteren Leben der Menschheit im Technologiezeitalter. Die Abhängigkeit und die Prägung von moderner Technik - als auch die negativen Auswirkungen durch sie - stehen dabei im Fokus.",
        "Toby Haynes",
        "Bryce Dallas Howard • Hayley Atwell • Cristin Milioti",
        "Serie → Sci-Fi → Story → Technologie",
        "Netflix"
)
}

function scifi_survival(){
serieSeite(
        "The Rain",
        "2018",
        "3 Staffeln",
        "16",
        "Science-Fiction • Thriller • Drama",
        "Sechs Jahre, nachdem ein vom Regen verbreiteter Virus fast die gesamte Bevölkerung Skandinaviens ausgelöscht hat, verlassen zwei Geschwister ihren Bunker. Simone und Rasmus versuchen, mit Aufzeichnungen ihres Vaters einen sicheren Platz zu finden.",
        "Kenneth Kainz ",
        "Lucas Lynggaard Tønnesen • Alba August • Lukas Løkken",
        "Serie → Sci-Fi → Story → Survival",
        "Netflix"
)
}

function scifi_action3(){
showPage(`
<h3>Du hast action gewählt!</h3>
<button onclick="scifi_war()">Krieg</button>
<button onclick="scifi_spy1()">Spione</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function scifi_war(){
serieSeite(
        "The Clone Wars",
        "2008",
        "7 Staffeln",
        "12",
        "Science-Fiction • Action • Animation",
        "Die Galaxis wird bedroht. Separatisten kämpfen mit der Unterstützung der dunklen Sith Lords gegen die Galaktische Republik und wollen die Bevölkerung unterdrücken. Der Konflikt zwischen der sogenannten Konföderation unabhängiger Systeme und den Jedi-Rittern, die gemeinsam mit den Klon-Kriegern kämpfen, weitet sich schnell in alle Teile der Republik aus. Unter der Führung des Meisters Yoda müssen die Kämpfer beweisen, dass sie zusammenhalten können. Dazu zählen: Anakin Skywalker, der eine Ausbildung unter dem Meister Obi-Wan Kenobi genoss, Obi-Wan-Kenobi, der mit der Hitzköpfigkeit seines Schülers oftmals nicht zurechtkommt, Ahsoka Tano, eine 14-jährige Jedischülerin sowie Mace Windu und viele weitere Jedis.",
        "Dave Filoni",
        "Matt Lanter • Ashley Drane • Dee Bradley Baker • James Arnold Taylor",
        "Serie → Sci-Fi → Action → Krieg",
        "Disney +"
)
}

function scifi_spy1(){
serieSeite(
        "Andor",
        "2022",
        "2 Staffeln",
        "12",
        "Science-Fiction • Action • Spione",
        "Fast 15 Jahre sind vergangen, seit Imperator Palpatine die Galaktische Republik beendet und das Galaktische Imperium ausgerufen hat. Cassian Andor und die Senatorin Mon Mothma kämpfen mit anderen Widerständlern für ein Leben in Freiheit.",
        "Tony Gilroy",
        "Diego Luna • Adria Arjona • Faye Marsay • Stellan Skarsgård",
        "Serie → Sci-Fi → Action → Spione",
        "Disney +"
)
}

function horrorserie(){
showPage(`
<h3>Du hast Horror Serie gewählt!</h3>
<button onclick="horror_animation2()">Animation</button>
<button onclick="horror_real_life2()">Real Life</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function horror_animation2(){
showPage(`
<h3>Du hast Animation gewählt!</h3>
<button onclick="horror_Survival()">Survival</button>
<button onclick="horror_escape()">Escape</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function horror_real_life2(){
serieSeite(
        "Stranger Things",
        "2016",
        "5 Staffeln",
        "16",
        "Science-Fiction • Horror • Mystery",
        "In einer Kleinstadt in Indiana verschwindet der 12-jährige Will Byers. Vor allem seine alleinerziehende Mutter macht sich Sorgen. Wills Freunde machen sich unterdessen auf die Suche nach ihm und kommen dabei noch anderen Geheimnissen auf die Spur.",
        "Matt Duffer • Ross Duffer",
        "Millie Bobby Brown • Finn Wolfhard • Noah Schnapp • Sadie Sink • Caleb McLaughlin • Gaten Matarazzo",
        "Serie → Horror → Real Life",
        "Netflix"
)
}

function horror_Survival(){
serieSeite(
        "The Promised Neverland",
        "2019",
        "2 Staffeln",
        "12",
        "Drama • Horror • Animation",
        "Emma, Norman und Ray führen ein tolles Leben im Waisenhaus. Sie haben gutes Essen, frische Kleider und leben in einer perfekten Umgebung. Doch die heile Welt soll sich an einem Tag schlagartig ändern, als Emma und Norman die Außenwelt entdecken.",
        "Mamoru Kanbe",
        "Sumire Morohoshi • Mariya Ise • Maaya Uchida",
        "Serie → Horror → Animation → Survival",
        "Netflix • Crunchyroll"
)
}

function horror_escape(){
serieSeite(
        "Der Unglaubliche Digitale Zirkus",
        "2023",
        "1 Staffeln",
        "12",
        "Schwarze Komödie • Horror • Animation",
        "Eine Frau ist in einer verrückten, zirkusähnlichen virtuellen Welt gefangen. Mit fünf anderen Menschen, die sich in der gleichen Situation wie sie befinden, sind sie auf einmal den Launen einer verrückten künstlichen Intelligenz ausgesetzt.",
        "Gooseworx",
        "Lizzie Freeman • Michael Kovach • Marissa Lenti • Ashley Nichols • Amanda Hufford • Sean Chiplock • Arin Hanson",
        "Serie → Horror → Animation → Escape",
        "Netflix • Youtube"
)
}

function Dokumentationserie(){
showPage(`
<h3>Du hast Dokumentation gewählt!</h3>
<button	 onclick="doc_nature()">Natur</button>
<button onclick="doc_formula1()">Formel 1</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function doc_nature(){
serieSeite(
        "Planet Erde",
        "2006",
        "1 Staffeln",
        "0",
        "Naturdokumentation",
        "Die Reihe sprengt alle bisherigen Grenzen der Naturdokumentation. Sie zeigt die Welt, wie sie nie zuvor zu sehen war - von den großen Flüssen und beeindruckenden Schluchten, bis hin zu riesigen Wüsten und weiten Feuchtgebieten.",
        "Alastair Fothergil",
        "David Attenborough",
        "Serie → Dokumentation → Natur",
        "Discovery + • Prime"
)
}

function doc_formula1(){
serieSeite(
        "Formula 1: Drive to Survive",
        "2019",
        "8 Staffeln",
        "12",
        "Sportsdokumentation • Drama",
        "Fahrer, Manager und Teambesitzer erleben das Leben auf der Überholspur während der Formel 1 Saison. Die Dokumentation gewährt dem Zuschauer exklusive Einblicke in den größten Autorennwettbewerb der Welt und die Menschen dahinter.",
        "James Routh",
        "Max Verstappen • Charles Leclerc • Toto Wolff • Christian Horner • Günter Steiner • Oscar Piastri • George Russell",
        "Serie → Dokumentation → Formel 1",
        "Netflix"
)
}

function crimeserie(){
showPage(`
<h3>Du hast Crime Serie gewählt!</h3>
<button onclick="crime_detective()">Detektive</button>
<button onclick="crime_crime()">Verbrechen</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function crime_detective(){
showPage(`
<h3>Du hast Detektive gewählt!</h3>
<button onclick="crime_rätsel()">Rätsel</button>
<button onclick="crime_dark()">Düster</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function crime_rätsel(){
serieSeite(
        "High Potential",
        "2024",
        "2 Staffeln",
        "12",
        "Crime • Drama • Komödie",
        "Morgan ist eine alleinerziehende Mutter mit einer außergewöhnlichen Begabung. Als sie während ihrer Schicht als Reinigungskraft bei der Polizei Beweise neu ordnet und dadurch ein Verbrechen aufklärt, wird sie im Revier als Beraterin rekrutiert.",
        "James Roday Rodriguez",
        "Kaitlin Olson • Daniel Sunjata • Amirah J • Deniz Akdeniz • Judy Reyes • Javicia Leslie",
        "Serie → Crime → Dedektive → Rätsel",
        "Disney +"
)
}

function crime_dark(){
serieSeite(
        "Mr. Mercedes",
        "2017",
        "3 Staffeln",
        "18",
        "Crime • Krimi • Thriller",
        "Brady Hartsfield, der in der IT-Branche arbeitet und einen Eiscreme-Truck besitzt, hat schon zahlreiche Menschen ermordet. Eines Tages fordert er den pensionierten Ermittler Bill Hodges heraus, der daraufhin Jagd auf den Killer macht.",
        "Jack Bender",
        "Harry Treadaway • Brendan Gleeson • Holland Taylor",
        "Serie → Crime → Dedektive → Düster",
        "Disney +"
)
}

function crime_crime(){
showPage(`
<h3>Du hast Verbrechen gewählt!</h3>
<button onclick="crime_charakters()">Fokus auf Charaktere</button>
<button onclick="crime_action2()">Action</button>
<button onclick="back()">ZURÜCK</button> 
`)
}

function crime_charakters(){
serieSeite(
        "Peaky Blinders",
        "2013",
        "6 Staffeln",
        "16",
        "Crime • Krimi • Thriller",
        "England, 1919: Tommy Shelby und seine Brüder Arthur und John haben im Ersten Weltkrieg gekämpft. Zurück in den Slums von Birmingham, sind sie bereit, sich als gefürchtete und zugleich bewunderte Gang mit Gewalt durchzusetzen. Mit Pferderennen, illegalen Wetten und Schwarzmarkthandel wollen die Peaky Blinders ihren Familien Reichtum und Ansehen verschaffen.",
        "Otto Bathurst",
        "Cillian Murphy • Paul Anderson • Tom Hardy",
        "Serie → Crime → Verbrechen → Charaktere",
        "Prime • Netflix"
)
}

function crime_action2(){
serieSeite(
        "Haus des Geldes",
        "2017",
        "5 Staffeln",
        "16",
        "Crime • Krimi • Thriller",
        "Ein Professor bereitet akribisch einen spektakulären Überfall auf die Banknotendruckerei und Münzprägeanstalt Spaniens vor. Seine acht Kumpane sollen ihm dabei helfen, seinen Plan perfekt auszuführen und die Polizei in die Irre zu führen.",
        "Jesús Colmenar",
        "Álvaro Morte • Úrsula Corberó • Pedro Alonso",
        "Serie → Crime → Verbrechen → Action",
        "Netflix"
)
}

function back(){
history.pop();
let last = history[history.length - 1];

if (!last) {
location.reload();
} else {
document.body.innerHTML = last;
}
}

const listArea = document.getElementById('archive_movies');

let movies = Array.from(listArea.querySelectorAll('a'));

const btnAsc = document.getElementById('asc');
const btnDes = document.getElementById('des');



function sortAsc() {
  movies.sort((a, b) =>
    a.innerText.localeCompare(b.innerText)
  );
  populateList();
}

function sortDes() {
  movies.sort((a, b) =>
    b.innerText.localeCompare(a.innerText)
  );
  populateList();
}

function populateList() {
  listArea.innerHTML = '';

  movies.forEach(movie => {
    const list = document.createElement('li');
    list.appendChild(movie);
    listArea.appendChild(list);
  });
}

btnAsc.addEventListener('click', sortAsc);
btnDes.addEventListener('click', sortDes);

window.addEventListener('load', populateList);

function random_movie(){
        const randomIndex = Math.floor(Math.random() * movies.length);
        const randomFilm = movies[randomIndex];

        console.log(randomFilm.innerText);

        const wiki = document.getElementById("wikipedia_link");
        wiki.href = randomFilm.href;

        listArea.style.display = "none";
        document.getElementById("random_result").style.display = "block";
        document.getElementById("random_title").innerText = randomFilm.innerText;

        wiki.style.display = "block";
        everything_html.style.display = "none";
        filmh2.style.display = "block";
        buttonreload.style.display = "block";
}