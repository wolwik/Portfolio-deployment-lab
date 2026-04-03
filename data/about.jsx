import linkIcon from "../src/assets/link-icon.png";

const about = [
  <>
    Cześć! Jestem frontend developerem i rozwijam się w kierunku fullstacku.
    Studiuję Elektroniczne Przetwarzanie Informacji na Uniwersytecie
    Jagiellońskim – kierunek z pogranicza informatyki i nauk humanistycznych, na
    którym uczę się projektować i wdrażać usługi informacyjne myśląc zarówno o
    technologii, jak i użytkowniku.
  </>,

  <>
    Swoją przygodę z web developmentem zaczęłam, gdy tworząc własnego bloga
    poczułam ograniczenia gotowych systemów zarządzania treścią. Chciałam mieć
    pełną kontrolę nad strukturą strony, projektując ścieżki interakcji
    użytkowników i dopracowując szczegóły interfejsu.
  </>,

  <>
    Należę do sekcji IT{" "}
    <a
      href="https://sfi.pl/pl"
      className="font-black"
      target="_blank"
      rel="noopener noreferrer"
    >
      Studenckiego Festiwalu Informatycznego
      <img src={linkIcon} className="inline h-[1em] ml-1" />
    </a>
    . W tegorocznej 21. edycji zajmowałam się rozwojem strony internetowej,
    implementacją nowego designu oraz tworzeniem interfejsu użytkownika do
    festiwalowej gry "Seek". Dzięki temu zyskałam doświadczenie w pracy z
    zespołem programistów i z istniejącą infrastrukturą.
  </>,

  <>
    Poza frontendem interesuję się także cyberbezpieczeństwem oraz UX designem.
    Choć brzmi to jak dwa inne światy, wiele podatności na stronach
    internetowych wynika ze złego zaprojektowania doświadczeń użytkownika. W
    wolnym czasie czytam, piszę i chodzę na długie spacery.
  </>,
];

export default about;
