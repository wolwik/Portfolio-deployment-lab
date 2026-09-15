import linkIcon from "../src/assets/link-icon.png";

const about = [
  <>
    Cześć! Jestem Junior Fullstack Developerem i studiuję Elektroniczne
    Przetwarzanie Informacji na Uniwersytecie Jagiellońskim – kierunek łączący
    informatykę z projektowaniem i programowaniem usług informacyjnych. Zawodowo
    zajmuję się projektowaniem i wdrażaniem aplikacji webowych, zarówno od
    strony interfejsu użytkownika jak i logiki biznesowej.
  </>,

  <>
    Swoją przygodę z web developmentem zaczęłam, gdy pisząc własnego bloga
    poczułam ograniczenia gotowych systemów zarządzania treścią. Chciałam mieć
    pełną kontrolę nad designem oraz strukturą strony. Z czasem jednak coraz
    bardziej zaczęło mnie ciekawić, jak to wszystko działa "pod spodem", dlatego
    obecnie rozwijam się w kierunku technologii związanych z infrastrukturą i
    DevOps oraz cyberbezpieczeństwa.
  </>,

  <>
    W czasie wakacji rozwijałam swoje umiejętności w{" "}
    <span className="font-black">Nokii</span>, gdzie pracowałam nad aplikacjami
    webowymi związanymi z monitoringiem CI/CD oraz zarządzaniem sprzętem
    laboratoryjnym. Należę też do sekcji IT{" "}
    <a
      href="https://sfi.pl/pl"
      className="font-black"
      target="_blank"
      rel="noopener noreferrer"
    >
      Studenckiego Festiwalu Informatycznego
      <img src={linkIcon} className="inline h-[1em] ml-1" />
    </a>
    . W czasie ostatniej, 21. edycji zajmowałam się rozwojem strony
    internetowej, implementacją nowego designu oraz tworzeniem interfejsu
    użytkownika do festiwalowej gry "Seek".
  </>,

  <>
    Poza technologią interesuję się kinem i literaturą, które wymykają się
    oczywistym interpretacjom. Lubię też pisać, biegać i chodzić na
    trzydziestokilometrowe spacery po Krakowie.
  </>,
];

export default about;
