const translations = {
  hu: {
    home:"Főoldal", gallery:"Galéria", about:"Rólam", contact:"Kapcsolat",
    heroEyebrow:"A világ az én objektívemen keresztül",
    heroText:"Természet, állatok és megörökített pillanatok.",
    viewGallery:"Galéria megtekintése", welcome:"Üdvözöllek",
    introTitle:"Egy pillanat, ami örökre megmarad.",
    introText:"A fotózás számomra lehetőség arra, hogy észrevegyem és megőrizzem a hétköznapok különleges pillanatait.",
    moreAbout:"Tudj meg többet rólam →", featured:"Válogatás",
    latestPhotos:"Néhány fotóm", allPhotos:"Összes fotó →",
    footerLine:"Minden fotó saját készítésű.",
    galleryEyebrow:"A kedvenc pillanataim", galleryTitle:"Fotógaléria",
    galleryLead:"Válogatás a saját fényképeimből.",
    aboutEyebrow:"A kamera mögött", aboutTitle:"Rólam",
    aboutText:"Szeretek fotózni, különösen a természetet és az állatokat. A fényképezés segítségével megőrizhetem azokat a pillanatokat, amelyek mellett máskor talán elsétálnánk.",
    equipmentTitle:"Felszerelés", equipmentText:"Jelenleg egy Sony Cyber-shot DSC-HX1 fényképezőgéppel készítem a fotóimat.",
    goalTitle:"A célom", goalText:"Folyamatosan tanulni, kísérletezni a beállításokkal, és egyre jobb képeket készíteni.",
    aboutCard:"Saját fotók • Természet • Állatok",
    contactEyebrow:"Lépj velem kapcsolatba", contactTitle:"Kapcsolat",
    contactLead:"Kérdésed vagy visszajelzésed van a fotóimmal kapcsolatban? Itt megtalálod az elérhetőségeimet.",
    emailTitle:"E-mail", emailPlaceholder:"Ide írd be a saját e-mail-címedet.",
    replaceEmail:"A weboldal közzététele előtt cseréld le a minta e-mail-címet a sajátodra.",
    socialPlaceholder:"Add hozzá a saját profilod linkjét.", addSocial:"Profil linkje"
  },
  ro: {
    home:"Acasă", gallery:"Galerie", about:"Despre mine",
    heroEyebrow:"Lumea prin obiectivul meu",
    heroText:"Natură, animale și momente surprinse în fotografii.",
    viewGallery:"Vezi galeria", welcome:"Bine ai venit",
    introTitle:"Un moment care rămâne pentru totdeauna.",
    introText:"Pentru mine, fotografia este o modalitate de a observa și păstra momentele speciale din viața de zi cu zi.",
    moreAbout:"Află mai multe despre mine →", featured:"Selecție",
    latestPhotos:"Câteva fotografii", allPhotos:"Toate fotografiile →",
    footerLine:"Toate fotografiile sunt realizate de mine.",
    galleryEyebrow:"Momentele mele preferate", galleryTitle:"Galerie foto",
    galleryLead:"O selecție din fotografiile mele.",
    aboutEyebrow:"În spatele camerei", aboutTitle:"Despre mine",
    aboutText:"Îmi place să fotografiez, în special natura și animalele. Fotografia mă ajută să păstrez momente pe lângă care poate am trece fără să le observăm.",
    equipmentTitle:"Echipament", equipmentText:"În prezent, realizez fotografiile cu un aparat Sony Cyber-shot DSC-HX1.",
    goalTitle:"Scopul meu", goalText:"Să învăț continuu, să experimentez setările și să realizez fotografii tot mai bune.",
    aboutCard:"Fotografii proprii • Natură • Animale",
    contactEyebrow:"Contactează-mă", contactTitle:"Contact",
    contactLead:"Ai o întrebare sau un comentariu despre fotografiile mele? Aici găsești datele mele de contact.",
    emailTitle:"E-mail", emailPlaceholder:"Adaugă aici adresa ta de e-mail.",
    replaceEmail:"Înainte de publicarea site-ului, înlocuiește adresa demonstrativă cu adresa ta.",
    socialPlaceholder:"Adaugă linkul profilului tău.", addSocial:"Link către profil"
  },
  en: {
    home:"Home", gallery:"Gallery", about:"About",
    heroEyebrow:"The world through my lens",
    heroText:"Nature, animals and moments captured in photographs.",
    viewGallery:"View gallery", welcome:"Welcome",
    introTitle:"A moment that lasts forever.",
    introText:"Photography gives me a way to notice and preserve the special moments hidden in everyday life.",
    moreAbout:"Learn more about me →", featured:"Selected work",
    latestPhotos:"A few of my photos", allPhotos:"All photos →",
    footerLine:"All photographs are taken by me.",
    galleryEyebrow:"My favourite moments", galleryTitle:"Photo gallery",
    galleryLead:"A selection of my own photographs.",
    aboutEyebrow:"Behind the camera", aboutTitle:"About me",
    aboutText:"I enjoy photography, especially nature and animals. It helps me preserve moments that might otherwise pass unnoticed.",
    equipmentTitle:"Equipment", equipmentText:"I currently take my photographs with a Sony Cyber-shot DSC-HX1 camera.",
    goalTitle:"My goal", goalText:"To keep learning, experiment with settings and take better photographs.",
    aboutCard:"My photographs • Nature • Animals",
    contactEyebrow:"Get in touch", contactTitle:"Contact",
    contactLead:"Have a question or feedback about my photographs? You can find my contact details here.",
    emailTitle:"Email", emailPlaceholder:"Add your email address here.",
    replaceEmail:"Before publishing the website, replace the sample email address with your own.",
    socialPlaceholder:"Add a link to your profile.", addSocial:"Profile link"
  }
};

function setLanguage(lang) {
  const dictionary = translations[lang] || translations.hu;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });
  const selector = document.getElementById("language");
  if (selector) selector.value = lang;
  try { localStorage.setItem("zs-language", lang); } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
  const selector = document.getElementById("language");
  let saved = "hu";
  try { saved = localStorage.getItem("zs-language") || "hu"; } catch (e) {}
  setLanguage(saved);
  if (selector) selector.addEventListener("change", () => setLanguage(selector.value));
});
