"use client";
import React from "react";

function MainComponent() {
  const [currentView, setCurrentView] = React.useState("books");
  const [selectedBook, setSelectedBook] = React.useState(null);
  const [selectedChapter, setSelectedChapter] = React.useState(null);
  const [currentLanguage, setCurrentLanguage] = React.useState("en");
  const [translations, setTranslations] = React.useState({});
  const [translating, setTranslating] = React.useState(false);

  const texts = {
    pt: {
      title: "📖 RSTNE ONLINE APP",
      subtitle: "Escrituras de Restauração Edição Verdadeiro Nome",
      description: "Escolha um livro para começar a leitura - HaleluYAHUA!",
      oldTestament: "Primeira Aliança",
      newTestament: " Nova Aliança",
      apocrypha: "Livros Restaurados dos Apócrifos",
      bonus: "Seções Bônus",
      dubious: "Livros Duvidosos",
      backToBooks: "← Voltar aos Livros",
      chooseChapter: "Escolha um capítulo",
      chapters: "cap.",
      language: "Idioma:",
      portuguese: "Português",
      english: "English",
      spanish: "Español",
      footerText: "RSTNE - Escrituras de Restauração Edição Verdadeiro Nome",
      footerSubtext: "Preservando os Nomes Sagrados HaleluYAHUA!",
      visitSite: "Visite o Site Oficial",
    },
    en: {
      title: "📖 RSTNE ONLINE APP",
      subtitle: "Restoration Scriptures True Name Edition",
      description: "Choose a book to start reading - HalleluYAHUA!",
      oldTestament: "First Covenant",
      newTestament: "New Covenant",
      apocrypha: "Restored Apocryphal Books",
      bonus: "Bonus Sections",
      dubious: "Dubious Books",
      backToBooks: "← Back to Books",
      chooseChapter: "Choose a chapter",
      chapters: "ch.",
      language: "Language:",
      portuguese: "Português",
      english: "English",
      spanish: "Español",
      footerText: "RSTNE - Restoration Scriptures True Name Edition",
      footerSubtext: "Preserving the Sacred Names HalleluYAHUA!",
      visitSite: "Visit Official Site",
    },
    es: {
      title: "📖 RSTNE ONLINE APP",
      subtitle: "Escrituras de Restauración Edición Nombre Verdadero",
      description: "Elige un libro para comenzar a leer - ¡HaleluYAHUA!",
      oldTestament: "Primer Pacto",
      newTestament: "Nuevo Pacto",
      apocrypha: "Libros Apócrifos Restaurados",
      bonus: "Secciones Bonus",
      dubious: "libros dudosos",
      backToBooks: "← Volver a los Libros",
      chooseChapter: "Elige un capítulo",
      chapters: "cap.",
      language: "Idioma:",
      portuguese: "Português",
      english: "English",
      spanish: "Español",
      footerText: "RSTNE - Escrituras de Restauración Edición Nombre Verdadero",
      footerSubtext: "Preservando los Nombres Sagrados ¡HaleluYAHUA!",
      visitSite: "Visitar Sitio Oficial",
    },
  };

  const bookNames = {
    pt: {
      genesis: "Gênesis",
      exodus: "Êxodo",
      leviticus: "Levítico",
      numbers: "Números",
      deuteronomy: "Deuteronômio",
      joshua: "Josué",
      judges: "Juízes",
      ruth: "Rute",
      "1samuel": "1 Samuel",
      "2samuel": "2 Samuel",
      "1kings": "1 Reis",
      "2kings": "2 Reis",
      "1chronicles": "1 Crônicas",
      "2chronicles": "2 Crônicas",
      ezra: "Esdras",
      nehemiah: "Neemias",
      esther: "Ester",
      job: "Jó",
      psalms: "Salmos",
      proverbs: "Provérbios",
      ecclesiastes: "Eclesiastes",
      song: "Cantares",
      isaiah: "Isaías",
      jeremiah: "Jeremias",
      lamentations: "Lamentações",
      ezekiel: "Ezequiel",
      daniel: "Daniel",
      hosea: "Oséias",
      joel: "Joel",
      amos: "Amós",
      obadiah: "Obadias",
      jonah: "Jonas",
      micah: "Miquéias",
      nahum: "Naum",
      habakkuk: "Habacuque",
      zephaniah: "Sofonias",
      haggai: "Ageu",
      zechariah: "Zacarias",
      malachi: "Malaquias",
      matthew: "Mateus",
      mark: "Marcos",
      luke: "Lucas",
      john: "João",
      acts: "Atos",
      romans: "Romanos",
      "1corinthians": "1 Coríntios",
      "2corinthians": "2 Coríntios",
      galatians: "Gálatas",
      ephesians: "Efésios",
      philippians: "Filipenses",
      colossians: "Colossenses",
      "1thessalonians": "1 Tessalonicenses",
      "2thessalonians": "2 Tessalonicenses",
      "1timothy": "1 Timóteo",
      "2timothy": "2 Timóteo",
      titus: "Tito",
      philemon: "Filemom",
      hebrews: "Hebreus",
      james: "Tiago",
      "1peter": "1 Pedro",
      "2peter": "2 Pedro",
      "1john": "1 João",
      "2john": "2 João",
      "3john": "3 João",
      jude: "Judas",
      revelation: "Apocalipse",
      baruch: "Baruch",
      threeguards: "Os Três Guardas",
      beldragon: "Bel e o Dragão",
      prayerazariah: "Oração de Azarias",
      susanna: "Susana",
      ecclesiasticus: "Eclesiástico",
      tobit: "Tobias",
      wisdom: "Sabedoria",
      prayermanasseh: "Oração de Manassés",
      didache: "Didaquê",
      barnabas: "Epístola de Barnabé",
      clement: "1 Clemente",
      enoch: "Enoque",
      jubilees: "Jubileus",
      "3corinthians": "3 Coríntios",
      testament12: "Testamento dos 12 Patriarcas",
      torahparashot: "Torah Parashot Semanais",
      annualfeasts: "Festas Anuais Moadeem",
      glossary: "Glossário da RSTNE",
      natsarim: "O Livro dos Natsarim",
      septuagint: "Septuaginta-LXX Edição Verdadeiro Nome",
      concordance: "A Concordância dos Campeões",
      jasher1: "Jasher  (Parte 1 )",
      jasher2: "Jasher  (Parte 2 )",
      jasher3: "Jasher  (Parte 3 )",
      jasher4: "Jasher  (Parte 4 )",
      maccabees1: "1 Macabeus",
      maccabees2: "2 Macabeus",
      judith: "Judite",
    },
    en: {
      genesis: "Genesis",
      exodus: "Exodus",
      leviticus: "Leviticus",
      numbers: "Numbers",
      deuteronomy: "Deuteronomy",
      joshua: "Joshua",
      judges: "Judges",
      ruth: "Ruth",
      "1samuel": "1 Samuel",
      "2samuel": "2 Samuel",
      "1kings": "1 Kings",
      "2kings": "2 Kings",
      "1chronicles": "1 Chronicles",
      "2chronicles": "2 Chronicles",
      ezra: "Ezra",
      nehemiah: "Nehemiah",
      esther: "Esther",
      job: "Job",
      psalms: "Psalms",
      proverbs: "Proverbs",
      ecclesiastes: "Ecclesiastes",
      song: "Song of Songs",
      isaiah: "Isaiah",
      jeremiah: "Jeremiah",
      lamentations: "Lamentations",
      ezekiel: "Ezekiel",
      daniel: "Daniel",
      hosea: "Hosea",
      joel: "Joel",
      amos: "Amos",
      obadiah: "Obadiah",
      jonah: "Jonah",
      micah: "Micah",
      nahum: "Nahum",
      habakkuk: "Habakkuk",
      zephaniah: "Zephaniah",
      haggai: "Haggai",
      zechariah: "Zechariah",
      malachi: "Malachi",
      matthew: "Matthew",
      mark: "Mark",
      luke: "Luke",
      john: "John",
      acts: "Acts",
      romans: "Romans",
      "1corinthians": "1 Corinthians",
      "2corinthians": "2 Corinthians",
      galatians: "Galatians",
      ephesians: "Ephesians",
      philippians: "Philippians",
      colossians: "Colossians",
      "1thessalonians": "1 Thessalonians",
      "2thessalonians": "2 Thessalonians",
      "1timothy": "1 Timothy",
      "2timothy": "2 Timothy",
      titus: "Titus",
      philemon: "Philemon",
      hebrews: "Hebrews",
      james: "James",
      "1peter": "1 Peter",
      "2peter": "2 Peter",
      "1john": "1 John",
      "2john": "2 John",
      "3john": "3 John",
      jude: "Jude",
      revelation: "Revelation",
      baruch: "Baruch",
      threeguards: "The Three Guards",
      beldragon: "Bel and the Dragon",
      prayerazariah: "Prayer of Azariah",
      susanna: "Susanna",
      ecclesiasticus: "Ecclesiasticus",
      tobit: "Tobit",
      wisdom: "Wisdom",
      prayermanasseh: "Prayer of Manasseh",
      didache: "Didache",
      barnabas: "Epistle of Barnabé",
      clement: "1 Clement",
      enoch: "Enoch",
      jubilees: "Jubilees",
      "3corinthians": "3 Corinthians",
      testament12: "Testament of the 12 Patriarchs",
      torahparashot: "Weekly Torah Parashot",
      annualfeasts: "Annual Moadeem Feasts",
      glossary: "RSTNE Glossary",
      natsarim: "The Book of the Natsarim",
      septuagint: "Septuagint-LXX True Name Edition",
      concordance: "The Champions Concordance",
      jasher1: "Jasher  (Parte 1 )",
      jasher2: "Jasher  (Parte 2 )",
      jasher3: "Jasher  (Parte 3 )",
      jasher4: "Jasher  (Parte 4 )",
      maccabees1: "1 Maccabees",
      maccabees2: "2 Maccabees",
      judith: "Judith",
    },
    es: {
      genesis: "Génesis",
      exodus: "Éxodo",
      leviticus: "Levítico",
      numbers: "Números",
      deuteronomy: "Deuteronomio",
      joshua: "Josué",
      judges: "Jueces",
      ruth: "Rut",
      "1samuel": "1 Reyes",
      "2samuel": "2 Reyes",
      "1kings": "1 Reyes",
      "2kings": "2 Reyes",
      "1chronicles": "1 Crónicas",
      "2chronicles": "2 Crónicas",
      ezra: "Esdras",
      nehemiah: "Nehemías",
      esther: "Ester",
      job: "Job",
      psalms: "Salmos",
      proverbs: "Proverbios",
      ecclesiastes: "Eclesiastés",
      song: "Cantares",
      isaiah: "Isaías",
      jeremiah: "Jeremías",
      lamentations: "Lamentaciones",
      ezekiel: "Ezequiel",
      daniel: "Daniel",
      hosea: "Oseas",
      joel: "Joel",
      amos: "Amós",
      obadiah: "Abdías",
      jonah: "Jonás",
      micah: "Miqueas",
      nahum: "Nahúm",
      habakkuk: "Habacuc",
      zephaniah: "Sofonías",
      haggai: "Hageo",
      zechariah: "Zacarías",
      malachi: "Malaquías",
      matthew: "Mateo",
      mark: "Marcos",
      luke: "Lucas",
      john: "Juan",
      acts: "Hechos",
      romans: "Romanos",
      "1corinthians": "1 Corintios",
      "2corinthians": "2 Corintios",
      galatians: "Gálatas",
      ephesians: "Efesios",
      philippians: "Filipenses",
      colossians: "Colosenses",
      "1thessalonians": "1 Tesalonicenses",
      "2thessalonians": "2 Tesalonicenses",
      "1timothy": "1 Timoteo",
      "2timothy": "2 Timoteo",
      titus: "Tito",
      philemon: "Filemón",
      hebrews: "Hebreos",
      james: "Santiago",
      "1peter": "1 Pedro",
      "2peter": "2 Pedro",
      "1john": "1 Juan",
      "2john": "2 Juan",
      "3john": "3 Juan",
      jude: "Judas",
      revelation: "Apocalipsis",
      baruch: "Baruc",
      threeguards: "Los Tres Guardias",
      beldragon: "Bel y el Dragón",
      prayerazariah: "Oración de Azarías",
      susanna: "Susana",
      ecclesiasticus: "Eclesiástico",
      tobit: "Tobías",
      wisdom: "Sabiduría",
      prayermanasseh: "Oración de Manasés",
      didache: "Didaché",
      barnabas: "Epístola de Bernabé",
      clement: "1 Clemente",
      enoch: "Enoc",
      jubilees: "Jubileos",
      "3corinthians": "3 Corintios",
      testament12: "Testamento de los 12 Patriarcas",
      torahparashot: "Parashás de la Torá Semanalmente",
      annualfeasts: "Fiestas Anuales Moadeem",
      glossary: "Glosario RSTNE",
      natsarim: "El Libro de los Natsarim",
      septuagint: "Septuaginta-LXX Edición Nombre Verdadero",
      concordance: "La Concordancia de los Campeones",
      jasher1: "Jasher  (Parte 1 )",
      jasher2: "Jasher  (Parte 2 )",
      jasher3: "Jasher  (Parte 3 )",
      jasher4: "Jasher  (Parte 4 )",
      maccabees1: "1 Macabeos",
      maccabees2: "2 Macabeos",
      judith: "Judith",
    },
  };

  const getText = (key) => {
    return texts[currentLanguage][key] || texts.pt[key];
  };

  const getBookName = (bookId) => {
    return bookNames[currentLanguage][bookId] || bookNames.pt[bookId];
  };

  const translateText = async (text, targetLang) => {
    if (targetLang === "pt") return text;

    const cacheKey = `${text}_${targetLang}`;
    if (translations[cacheKey]) {
      return translations[cacheKey];
    }

    try {
      const response = await fetch(
        "/integrations/google-translate/language/translate/v2",
        {
          method: "POST",
          body: new URLSearchParams({
            q: text,
            target: targetLang,
            source: "pt",
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Translation failed: ${response.status}`);
      }

      const data = await response.json();
      const translatedText = data.data.translations[0].translatedText;

      setTranslations((prev) => ({
        ...prev,
        [cacheKey]: translatedText,
      }));

      return translatedText;
    } catch (error) {
      console.error("Translation error:", error);
      return text;
    }
  };

  const handleLanguageChange = async (newLang) => {
    if (newLang === currentLanguage) return;

    setTranslating(true);
    setCurrentLanguage(newLang);

    if (newLang !== "pt") {
      const textsToTranslate = Object.entries(texts.pt);
      for (const [key, text] of textsToTranslate) {
        await translateText(text, newLang);
      }
    }

    setTranslating(false);
  };

  const books = [
    {
      id: "genesis",
      name: "Gênesis",
      chapters: 50,
      testament: "old",
      urlName: "the-keys-genesis-beresheeth",
    },
    {
      id: "exodus",
      name: "Êxodo",
      chapters: 40,
      testament: "old",
      urlName: "exodus-shemoth",
    },
    {
      id: "leviticus",
      name: "Levítico",
      chapters: 27,
      testament: "old",
      urlName: "leviticus-wayiqra",
    },
    {
      id: "numbers",
      name: "Números",
      chapters: 36,
      testament: "old",
      urlName: "numbers-bamidbar",
    },
    {
      id: "deuteronomy",
      name: "Deuteronômio",
      chapters: 34,
      testament: "old",
      urlName: "deuteronomy-devarim-rstne-online",
    },
    {
      id: "joshua",
      name: "Josué",
      chapters: 24,
      testament: "old",
      urlName: "joshua-yahoshua",
    },
    {
      id: "judges",
      name: "Juízes",
      chapters: 21,
      testament: "old",
      urlName: "judges-shophtim",
    },
    {
      id: "ruth",
      name: "Rute",
      chapters: 4,
      testament: "old",
      urlName: "ruth-root",
    },
    {
      id: "1samuel",
      name: "1 Samuel",
      chapters: 31,
      testament: "old",
      urlName: "first-samuel-shmuel-alef",
    },
    {
      id: "2samuel",
      name: "2 Samuel",
      chapters: 24,
      testament: "old",
      urlName: "second-samuel-shmuel-bet",
    },
    {
      id: "1kings",
      name: "1 Reis",
      chapters: 22,
      testament: "old",
      urlName: "first-kings-melechim-alef",
    },
    {
      id: "2kings",
      name: "2 Reis",
      chapters: 25,
      testament: "old",
      urlName: "second-kings-melechim-bet",
    },
    {
      id: "isaiah",
      name: "Isaías",
      chapters: 66,
      testament: "old",
      urlName: "isaiah-yeshayahu",
    },
    {
      id: "jeremiah",
      name: "Jeremias",
      chapters: 52,
      testament: "old",
      urlName: "jeremiah-yirmeyahu",
    },
    {
      id: "ezekiel",
      name: "Ezequiel",
      chapters: 48,
      testament: "old",
      urlName: "ezekiel-yechezkel",
    },
    {
      id: "daniel",
      name: "Daniel",
      chapters: 12,
      testament: "old",
      urlName: "daniel-daniyel",
    },
    {
      id: "hosea",
      name: "Oséias",
      chapters: 14,
      testament: "old",
      urlName: "hosea-husha",
    },
    {
      id: "joel",
      name: "Joel",
      chapters: 3,
      testament: "old",
      urlName: "joel-yoel",
    },
    {
      id: "amos",
      name: "Amós",
      chapters: 9,
      testament: "old",
      urlName: "amos-ahmos",
    },
    {
      id: "obadiah",
      name: "Obadias",
      chapters: 1,
      testament: "old",
      urlName: "obadiah-ovadyah",
    },
    {
      id: "jonah",
      name: "Jonas",
      chapters: 4,
      testament: "old",
      urlName: "jonah-yonah",
    },
    {
      id: "micah",
      name: "Miquéias",
      chapters: 7,
      testament: "old",
      urlName: "michah-mikah",
    },
    {
      id: "nahum",
      name: "Naum",
      chapters: 3,
      testament: "old",
      urlName: "naham-nachum",
    },
    {
      id: "zephaniah",
      name: "Sofonias",
      chapters: 3,
      testament: "old",
      urlName: "zephaniah-tzephanyah",
    },
    {
      id: "habakkuk",
      name: "Habacuque",
      chapters: 3,
      testament: "old",
      urlName: "habakkuk-chabakook",
    },

    {
      id: "haggai",
      name: "Ageu",
      chapters: 2,
      testament: "old",
      urlName: "haggai-chaggai",
    },
    {
      id: "zechariah",
      name: "Zacarias",
      chapters: 14,
      testament: "old",
      urlName: "zechariah-zecharyah",
    },
    {
      id: "malachi",
      name: "Malaquias",
      chapters: 4,
      testament: "old",
      urlName: "malachi-malaki",
    },
    {
      id: "psalms",
      name: "Salmos",
      chapters: 151,
      testament: "old",
      urlName: "psalms-tehillim",
    },
    {
      id: "proverbs",
      name: "Provérbios",
      chapters: 31,
      testament: "old",
      urlName: "proverbs-mishle",
    },
    {
      id: "job",
      name: "Jó",
      chapters: 42,
      testament: "old",
      urlName: "job-iyov",
    },
    {
      id: "song",
      name: "Cantares",
      chapters: 8,
      testament: "old",
      urlName: "song-of-songs-shir-hashirim",
    },
    {
      id: "lamentations",
      name: "Lamentações",
      chapters: 5,
      testament: "old",
      urlName: "lamentations-echah",
    },
    {
      id: "ecclesiastes",
      name: "Eclesiastes",
      chapters: 12,
      testament: "old",
      urlName: "ecclesiastes-koheleth",
    },

    {
      id: "esther",
      name: "Ester",
      chapters: 10,
      testament: "old",
      urlName: "esther-hadasah",
    },
    {
      id: "ezra",
      name: "Esdras",
      chapters: 10,
      testament: "old",
      urlName: "ezra-ezrah",
    },
    {
      id: "nehemiah",
      name: "Neemias",
      chapters: 13,
      testament: "old",
      urlName: "nehemiah-nechemyah",
    },
    {
      id: "1chronicles",
      name: "1 Crônicas",
      chapters: 29,
      testament: "old",
      urlName: "first-chronicles-divre-hayamim-alef",
    },
    {
      id: "2chronicles",
      name: "2 Crônicas",
      chapters: 36,
      testament: "old",
      urlName: "second-chronicles-divre-hayamim-bet",
    },
    {
      id: "matthew",
      name: "Mateus",
      chapters: 28,
      testament: "new",
      urlName: "matthew-mattityahu",
    },
    {
      id: "mark",
      name: "Marcos",
      chapters: 16,
      testament: "new",
      urlName: "mark-yochanan-moshe",
    },
    {
      id: "luke",
      name: "Lucas",
      chapters: 24,
      testament: "new",
      urlName: "matthew-mattityahu-luke-luka-rstne-online",
    },
    {
      id: "john",
      name: "João",
      chapters: 21,
      testament: "new",
      urlName: "john-yochanan-acts-maaseh-shlichim-rstne-online",
    },
    {
      id: "acts",
      name: "Atos",
      chapters: 28,
      testament: "new",
      urlName: "acts-maaseh-shlichim",
    },
    {
      id: "james",
      name: "Tiago",
      chapters: 5,
      testament: "new",
      urlName: "james-yaakov",
    },
    {
      id: "hebrews",
      name: "Hebreus",
      chapters: 13,
      testament: "new",
      urlName: "hebrews-ivrim",
    },
    {
      id: "1peter",
      name: "1 Pedro",
      chapters: 5,
      testament: "new",
      urlName: "first-peter-kefa-alef",
    },
    {
      id: "2peter",
      name: "2 Pedro",
      chapters: 3,
      testament: "new",
      urlName: "second-peter-kefa-bet",
    },
    {
      id: "1john",
      name: "1 João",
      chapters: 5,
      testament: "new",
      urlName: "first-second-third-john-yochanan-alef-bet-gimel",
    },
    {
      id: "2john",
      name: "2 João",
      chapters: 1,
      testament: "new",
      urlName: "second-john-yochanan-bet",
    },
    {
      id: "3john",
      name: "3 João",
      chapters: 1,
      testament: "new",
      urlName: "third-john-yochanan-gimel",
    },
    {
      id: "jude",
      name: "Judas",
      chapters: 1,
      testament: "new",
      urlName: "jude-yahudah",
    },
    {
      id: "romans",
      name: "Romanos",
      chapters: 16,
      testament: "new",
      urlName: "romans-romiyah",
    },
    {
      id: "1corinthians",
      name: "1 Coríntios",
      chapters: 16,
      testament: "new",
      urlName: "first-corinthians-qorintyah-alef",
    },
    {
      id: "2corinthians",
      name: "2 Coríntios",
      chapters: 13,
      testament: "new",
      urlName: "second-corinthians-qorintyah-bet",
    },
    {
      id: "galatians",
      name: "Gálatas",
      chapters: 6,
      testament: "new",
      urlName: "galatians-galutyah",
    },
    {
      id: "ephesians",
      name: "Efésios",
      chapters: 6,
      testament: "new",
      urlName: "ephesians-ephsiyah",
    },
    {
      id: "philippians",
      name: "Filipenses",
      chapters: 4,
      testament: "new",
      urlName: "philippians-phylypsiyah",
    },
    {
      id: "colossians",
      name: "Colossenses",
      chapters: 4,
      testament: "new",
      urlName: "colossians-qolesayah",
    },
    {
      id: "1thessalonians",
      name: "1 Tessalonicenses",
      chapters: 5,
      testament: "new",
      urlName: "first-thessalonians",
    },
    {
      id: "2thessalonians",
      name: "2 Tessalonicenses",
      chapters: 3,
      testament: "new",
      urlName: "second-thessalonians-tesloniqyah-bet",
    },
    {
      id: "philemon",
      name: "Filemom",
      chapters: 1,
      testament: "new",
      urlName: "philemon-phileymon",
    },
    {
      id: "1timothy",
      name: "1 Timóteo",
      chapters: 6,
      testament: "new",
      urlName: "first-timothy-timtheous-alef",
    },
    {
      id: "2timothy",
      name: "2 Timóteo",
      chapters: 4,
      testament: "new",
      urlName: "second-timothy-timtheous-bet",
    },
    {
      id: "titus",
      name: "Tito",
      chapters: 3,
      testament: "new",
      urlName: "titus-teitus",
    },
    {
      id: "revelation",
      name: "Apocalipse",
      chapters: 22,
      testament: "new",
      urlName: "revelation-chazon",
    },

    {
      id: "baruch",
      name: "Baruch",
      chapters: 6,
      testament: "apocrypha",
      urlName: "baruch-baruk",
    },
    {
      id: "threeguards",
      name: "Os Três Guardas",
      chapters: 2,
      testament: "apocrypha",
      urlName: "the-three-guards-shalosh-shomrim-third-ezra-chapters-3-4-only",
      specialChapters: [3, 4],
    },
    {
      id: "beldragon",
      name: "Bel e o Dragão",
      chapters: 1,
      testament: "apocrypha",
      urlName: "bel-the-dragon-bel-ve-hatanin",
    },
    {
      id: "prayerazariah",
      name: "Oração de Azarias",
      chapters: 1,
      testament: "apocrypha",
      urlName: "the-prayer-of-azariah-tefillat-azaryah",
    },
    {
      id: "susanna",
      name: "Susana",
      chapters: 1,
      testament: "apocrypha",
      urlName: "baruch-baruk-susanna-shoshanna",
    },
    {
      id: "ecclesiasticus",
      name: "Eclesiástico",
      chapters: 51,
      testament: "apocrypha",
      urlName: "ecclesiasticus-sirach",
    },
    {
      id: "tobit",
      name: "Tobias",
      chapters: 14,
      testament: "apocrypha",
      urlName: "tobias-toviyah",
    },
    {
      id: "judith",
      name: "Judite",
      chapters: 16,

      testament: "apocrypha",
      urlName: "judith-yahudite",
    },
    {
      id: "wisdom",
      name: "Sabedoria",
      chapters: 19,
      testament: "apocrypha",
      urlName: "book-of-wisdom-sefer-chochmah",
    },
    {
      id: "prayermanasseh",
      name: "Oração de Manassés",
      chapters: 1,
      testament: "apocrypha",
      urlName: "the-prayer-of-melech-menasheh-tefillat-menasheh",
    },
    {
      id: "didache",
      name: "Didaquê",
      chapters: 16,
      testament: "apocrypha",
      urlName: "apocrypha-baruch-baruk-didache-apocrypha-book-one-rstne-online",
    },
    {
      id: "barnabas",
      name: "Epístola de Barnabé",
      chapters: 21,
      testament: "apocrypha",
      urlName: "the-epistle-of-barnabas-bar-nava",
    },
    {
      id: "clement",
      name: "1 Clemente",
      chapters: 65,
      testament: "apocrypha",
      urlName: "barnabas-barnava-1st-clement-qlemes-alef-rstne-online",
    },
    {
      id: "enoch",
      name: "Enoque",
      chapters: 109,
      testament: "apocrypha",
      urlName: "enoch-chanok-rstne-online",
    },
    {
      id: "jubilees",
      name: "Jubileus",
      chapters: 50,
      testament: "apocrypha",
      urlName: "jubilees-yovleem-rstne-online",
    },
    {
      id: "3corinthians",
      name: "3 Coríntios",
      chapters: 8,
      testament: "apocrypha",
      urlName: "third-corinthians-qorinthyah-gimel",
    },
    {
      id: "testament12",
      name: "Testamento dos 12 Patriarcas",
      chapters: 142,
      testament: "apocrypha",
      urlName: "testament-of-the-12-patriarchs-true-name-version",
    },
    {
      id: "torahparashot",
      name: "Torah Parashot Semanais",
      chapters: 52,
      testament: "apocrypha",
      urlName: "the-keys-genesis-beresheeth",
    },
    {
      id: "annualfeasts",
      name: "Festas Anuais Moadeem",
      chapters: 1,
      testament: "apocrypha",
      urlName: "annual-feasts-moadeem-portions",
      directLink: "https://rstne.com/pages/annual-feasts-moadeem-portions",
    },
    {
      id: "glossary",
      name: "Glossário da RSTNE",
      chapters: 1,
      testament: "apocrypha",
      urlName: "glossary",
      directLink: "https://rstne.com/pages/glossary-used-for-the-rstne",
    },
    {
      id: "natsarim",
      name: "O Livro dos Natsarim",
      chapters: 1,
      testament: "bonus",
      urlName: "sefer-book-of-the-natsarim",
      directLink: "https://rstne.com/pages/sefer-book-of-the-natsarim",
    },
    {
      id: "septuagint",
      name: "Septuaginta-LXX Edição Verdadeiro Nome",
      chapters: 1,
      testament: "bonus",
      urlName: "brenton-septuagint",
      directLink: "http://qbible.com/brenton-septuagint/",
    },
    {
      id: "concordance",
      name: "A Concordância dos Campeões",
      chapters: 1,
      testament: "bonus",
      urlName: "blueletterbible",
      directLink: "https://www.blueletterbible.org/",
    },
    {
      id: "jasher1",
      name: "Jasher  (Parte 1 )",
      chapters: 25,
      testament: "dubious",
      urlName:
        "book-of-jasher-sefer-yahshar-part-one-with-study-notes-rstne-online",
    },
    {
      id: "jasher2",
      name: "Jasher  (Parte 2 )",
      chapters: 24,
      chapterStart: 26,
      testament: "dubious",
      urlName: "jasher-sefer-yahshar-chapters-26-49",
    },
    {
      id: "jasher3",
      name: "Jasher  (Parte 3 )",
      chapters: 25,
      chapterStart: 50,
      testament: "dubious",
      urlName:
        "book-of-jasher-sefer-yahshar-part-two-with-study-notes-rstne-online",
    },
    {
      id: "jasher4",
      name: "Jasher  (Parte 4 )",
      chapters: 17,
      chapterStart: 75,
      testament: "dubious",
      urlName:
        "book-of-jasher-sefer-yahshar-part-two-with-study-notes-rstne-online",
    },
    {
      id: "maccabees1",
      name: "1 Macabeus",
      chapters: 16,

      testament: "dubious",
      urlName: "first-maccabees-macabeem-alef",
    },
    {
      id: "maccabees2",
      name: "1 Macabeus",
      chapters: 15,

      testament: "dubious",
      urlName:
        "1st-2nd-maccabees-macabeem-alef-bet-3rd-corinthians-rstne-online",
    },
  ];

  const handleBookClick = (book) => {
    // Se o livro tem link direto, abre diretamente
    if (book.directLink) {
      window.open(book.directLink, "_blank");
      return;
    }

    setSelectedBook(book);
    setCurrentView("chapters");
  };

  const handleChapterClick = (chapterNumber) => {
    const url = getChapterUrl(selectedBook.id, chapterNumber);
    window.open(url, "_blank");
  };

  const handleBackToBooks = () => {
    setCurrentView("books");
    setSelectedBook(null);
    setSelectedChapter(null);
  };

  const handleBackToChapters = () => {
    setCurrentView("chapters");
    setSelectedChapter(null);
  };

  const getChapterUrl = (bookId, chapterNumber) => {
    const book = books.find((b) => b.id === bookId);

    // Determinar o código do idioma para Google Translate
    let languageCode = "pt"; // português por padrão
    if (currentLanguage === "en") {
      languageCode = "en";
    } else if (currentLanguage === "es") {
      languageCode = "es";
    }

    // Link especial para o Salmo 151
    if (bookId === "psalms" && chapterNumber === 151) {
      return `https://rstne.com/pages/psalms-tehellim`;
    }

    // Mapeamento específico para Torah Parashot
    if (bookId === "torahparashot") {
      const torahParashotMap = {
        // Parashot 1-13: Genesis
        1: `https://rstne.com/pages/the-keys-genesis-beresheeth#Torah_Parsha_1`,
        2: `https://rstne.com/pages/the-keys-genesis-beresheeth#Torah_Parsha_2`,
        3: `https://rstne.com/pages/the-keys-genesis-beresheeth#Torah_Parsha_3`,
        4: `https://rstne.com/pages/the-keys-genesis-beresheeth#Torah_Parsha_4`,
        5: `https://rstne.com/pages/the-keys-genesis-beresheeth#Torah_Parsha_5`,
        6: `https://rstne.com/pages/the-keys-genesis-beresheeth#Torah_Parsha_6`,
        7: `https://rstne.com/pages/the-keys-genesis-beresheeth#Torah_Parsha_7`,
        8: `https://rstne.com/pages/the-keys-genesis-beresheeth#Torah_Parsha_8`,
        9: `https://rstne.com/pages/the-keys-genesis-beresheeth#Torah_Parsha_9`,
        10: `https://rstne.com/pages/the-keys-genesis-beresheeth#Torah_Parsha_10`,
        11: `https://rstne.com/pages/the-keys-genesis-beresheeth#Torah_Parsha_11`,
        12: `https://rstne.com/pages/the-keys-genesis-beresheeth#Torah_Parsha_12`,
        13: `https://rstne.com/pages/the-keys-genesis-beresheeth#Torah_Parsha_13`,

        // Parashot 14-23: Exodus
        14: `https://rstne.com/pages/exodus-shemoth#Torah_Parsha_14`,
        15: `https://rstne.com/pages/exodus-shemoth#Torah_Parsha_15`,
        16: `https://rstne.com/pages/exodus-shemoth#Torah_Parsha_16`,
        17: `https://rstne.com/pages/exodus-shemoth#Torah_Parsha_17`,
        18: `https://rstne.com/pages/exodus-shemoth#Torah_Parsha_18`,
        19: `https://rstne.com/pages/exodus-shemoth#Torah_Parsha_19`,
        20: `https://rstne.com/pages/exodus-shemoth#Torah_Parsha_20`,
        21: `https://rstne.com/pages/exodus-shemoth#Torah_Parsha_21`,
        22: `https://rstne.com/pages/exodus-shemoth#Torah_Parsha_22`,
        23: `https://rstne.com/pages/exodus-shemoth#Torah_Parsha_23`,

        // Parashot 24-30: Leviticus
        24: `https://rstne.com/pages/leviticus-wayiqra#Torah_Parsha_24`,
        25: `https://rstne.com/pages/leviticus-wayiqra#Torah_Parsha_25`,
        26: `https://rstne.com/pages/leviticus-wayiqra#Torah_Parsha_26`,
        27: `https://rstne.com/pages/leviticus-wayiqra#Torah_Parsha_27`,
        28: `https://rstne.com/pages/leviticus-wayiqra#Torah_Parsha_28`,
        29: `https://rstne.com/pages/leviticus-wayiqra#Torah_Parsha_29`,
        30: `https://rstne.com/pages/leviticus-wayiqra#Torah_Parsha_30`,

        // Parashot 31-39: Numbers
        31: `https://rstne.com/pages/numbers-bamidbar#Torah_Parsha_31`,
        32: `https://rstne.com/pages/numbers-bamidbar#Torah_Parsha_32`,
        33: `https://rstne.com/pages/numbers-bamidbar#Torah_Parsha_33`,
        34: `https://rstne.com/pages/numbers-bamidbar#Torah_Parsha_34`,
        35: `https://rstne.com/pages/numbers-bamidbar#Torah_Parsha_35`,
        36: `https://rstne.com/pages/numbers-bamidbar#Torah_Parsha_36`,
        37: `https://rstne.com/pages/numbers-bamidbar#Torah_Parsha_37`,
        38: `https://rstne.com/pages/numbers-bamidbar#Torah_Parsha_38`,
        39: `https://rstne.com/pages/numbers-bamidbar#Torah_Parsha_39`,

        // Parashot 40-52: Deuteronomy
        40: `https://rstne.com/pages/deuteronomy-devarim-rstne-online#Torah_Parsha_40`,
        41: `https://rstne.com/pages/deuteronomy-devarim-rstne-online#Torah_Parsha_41`,
        42: `https://rstne.com/pages/deuteronomy-devarim-rstne-online#Torah_Parsha_42`,
        43: `https://rstne.com/pages/deuteronomy-devarim-rstne-online#Torah_Parsha_43`,
        44: `https://rstne.com/pages/deuteronomy-devarim-rstne-online#Torah_Parsha_44`,
        45: `https://rstne.com/pages/deuteronomy-devarim-rstne-online#Torah_Parsha_45`,
        46: `https://rstne.com/pages/deuteronomy-devarim-rstne-online#Torah_Parsha_46`,
        47: `https://rstne.com/pages/deuteronomy-devarim-rstne-online#Torah_Parsha_47`,
        48: `https://rstne.com/pages/deuteronomy-devarim-rstne-online#Torah_Parsha_48`,
        49: `https://rstne.com/pages/deuteronomy-devarim-rstne-online#Torah_Parsha_49`,
        50: `https://rstne.com/pages/deuteronomy-devarim-rstne-online#Torah_Parsha_50`,
        51: `https://rstne.com/pages/deuteronomy-devarim-rstne-online#Torah_Parsha_51`,
        52: `https://rstne.com/pages/deuteronomy-devarim-rstne-online#Torah_Parsha_52`,
      };

      return (
        torahParashotMap[chapterNumber] ||
        `https://rstne.com/pages/weekly-torah-parashot#Torah_Parsha_${chapterNumber}`
      );
    }

    return `https://rstne.com/pages/${book.urlName}#chapter-${chapterNumber}`;
  };

  const FooterBanner = () => (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="bg-gradient-to-r from-amber-600 via-purple-600 to-blue-600 p-4 shadow-2xl border-t-4 border-amber-300">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left">
            <div className="text-white font-bold text-sm mb-1 flex items-center gap-2">
              <span className="text-lg">📖</span>
              {getText("footerText")}
            </div>
            <div className="text-amber-200 text-xs">
              {getText("footerSubtext")}
            </div>
          </div>
          <button
            onClick={() => window.open("https://rstne.com", "_blank")}
            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-xs font-bold transition-all duration-300 hover:scale-105 shadow-lg border border-white/30 flex items-center gap-2"
          >
            <span>🌐</span>
            {getText("visitSite")}
          </button>
        </div>
      </div>
      <style jsx global>{`
        @keyframes shimmer {
          0% { background-position: -200px 0; }
          100% { background-position: 200px 0; }
        }
        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          background-size: 200px 100%;
          animation: shimmer 3s infinite;
        }
      `}</style>
    </div>
  );

  if (currentView === "books") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-blue-50 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-amber-600 to-purple-600 rounded-lg shadow-xl p-0.5 border border-amber-400">
              <div className="bg-gray-900 rounded-md p-3 flex flex-col sm:flex-row items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="text-lg">🌍</div>
                  <span className="font-bold text-amber-300 text-sm">
                    {getText("language")}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleLanguageChange("pt")}
                    className={`px-3 py-2 rounded-md text-xs font-bold transition-all duration-300 hover:scale-105 shadow-md border transform ${
                      currentLanguage === "pt"
                        ? "bg-gradient-to-r from-amber-400 to-amber-500 text-gray-900 border-amber-300 shadow-amber-400/50"
                        : "bg-gray-800 text-gray-200 border-gray-600 hover:bg-gray-700 hover:border-amber-400"
                    }`}
                    disabled={translating}
                  >
                    🇧🇷 {getText("portuguese")}
                  </button>
                  <button
                    onClick={() => handleLanguageChange("en")}
                    className={`px-3 py-2 rounded-md text-xs font-bold transition-all duration-300 hover:scale-105 shadow-md border transform ${
                      currentLanguage === "en"
                        ? "bg-gradient-to-r from-blue-400 to-blue-500 text-gray-900 border-blue-300 shadow-blue-400/50"
                        : "bg-gray-800 text-gray-200 border-gray-600 hover:bg-gray-700 hover:border-blue-400"
                    }`}
                    disabled={translating}
                  >
                    🇺🇸 {getText("english")}
                  </button>
                  <button
                    onClick={() => handleLanguageChange("es")}
                    className={`px-3 py-2 rounded-md text-xs font-bold transition-all duration-300 hover:scale-105 shadow-md border transform ${
                      currentLanguage === "es"
                        ? "bg-gradient-to-r from-purple-400 to-purple-500 text-gray-900 border-purple-300 shadow-purple-400/50"
                        : "bg-gray-800 text-gray-200 border-gray-600 hover:bg-gray-700 hover:border-purple-400"
                    }`}
                    disabled={translating}
                  >
                    🇪🇸 {getText("spanish")}
                  </button>
                </div>
                {translating && (
                  <div className="flex items-center gap-1">
                    <div className="animate-spin text-sm">⚡</div>
                    <div className="text-xs text-amber-300 font-bold animate-pulse">
                      Traduzindo...
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              {getText("title")}
            </h1>
            <p className="text-gray-600">{getText("subtitle")}</p>
            <p className="text-gray-500 text-sm mt-2">
              {getText("description")}
            </p>
          </header>

          <div className="mb-8">
            {/* Button above First Covenant section */}
            <div className="flex justify-center mb-6">
              <button
                onClick={() =>
                  window.open(
                    "https://rstne.com/pt/pages/rstne-index#MainContent",
                    "_blank"
                  )
                }
                className="bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 text-white rounded-lg px-6 py-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 border-amber-500 max-w-4xl"
              >
                <div className="text-center space-y-1">
                  <div className="text-2xl font-extrabold text-amber-100 uppercase tracking-wide leading-tight">
                    INTRODUCTION
                  </div>
                  <div className="text-1xl font-bold text-amber-100 uppercase tracking-wide leading-tight">
                    THE RESTORATION SCRIPTURES TRUE NAME EIGHTH EDITIONS
                  </div>
                  <div className="text-1x1 font-bold text-yellow-300 bg-amber-800/30 rounded px-3 py-1 inline-block">
                    <span>{getText("servingText")} </span>
                    <span
                      className="text-lg"
                      style={{ fontFamily: "serif", direction: "rtl" }}
                    >
                      SERVING 𐤉𐤄𐤅𐤄 AND
                    </span>
                    <span> {getText("andText")} </span>
                    <span
                      className="text-lg"
                      style={{ fontFamily: "serif", direction: "rtl" }}
                    >
                      𐤉𐤄𐤅𐤔𐤏 SINCE 2004
                    </span>
                    <span> {getText("sinceText")}</span>
                  </div>
                  <div className="text-1x1 font-semibold text-amber-200">
                    Twenty Four Years Of Restoring The Scriptures! Mining Hidden
                    New Gold Regularly!
                  </div>
                </div>
              </button>
            </div>
            {/*ab nathan */}
            <div className="flex justify-center mt-4 mb-10">
              <button
                onClick={() =>
                  window.open("https://rstne-app.created.app/", "_blank")
                }
                className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all duration-300 hover:scale-105"
              >
                〚 〛Enter Fullscreen
              </button>
            </div>
            {/*fx nathan */}
            <h2 className="text-2xl font-bold text-amber-800 mb-4 text-center">
              {getText("oldTestament")}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
              {books
                .filter((book) => book.testament === "old")
                .map((book) => (
                  <button
                    key={book.id}
                    onClick={() => handleBookClick(book)}
                    className="bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 rounded-lg p-4 text-center transition-all duration-200 hover:scale-105 shadow-md"
                  >
                    <div className="font-bold text-amber-800 text-sm mb-1">
                      {getBookName(book.id)}
                    </div>
                    <div className="text-xs text-amber-600">
                      {book.id === "psalms" ? "155" : book.chapters}{" "}
                      {getText("chapters")}
                    </div>
                  </button>
                ))}
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-blue-800 mb-4 text-center">
              {getText("newTestament")}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
              {books
                .filter((book) => book.testament === "new")
                .map((book) => (
                  <button
                    key={book.id}
                    onClick={() => handleBookClick(book)}
                    className="bg-blue-100 hover:bg-blue-200 border-2 border-blue-300 rounded-lg p-4 text-center transition-all duration-200 hover:scale-105 shadow-md"
                  >
                    <div className="font-bold text-blue-800 text-sm mb-1">
                      {getBookName(book.id)}
                    </div>
                    <div className="text-xs text-blue-600">
                      {book.chapters} {getText("chapters")}
                    </div>
                  </button>
                ))}
            </div>
          </div>

          <div className="mb-4">
            <h2 className="text-2xl font-bold text-purple-800 mb-4 text-center">
              {getText("apocrypha")}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {books
                .filter((book) => book.testament === "apocrypha")
                .map((book) => {
                  const isLastThree = [
                    "torahparashot",
                    "annualfeasts",
                    "glossary",
                  ].includes(book.id);
                  return (
                    <button
                      key={book.id}
                      onClick={() => handleBookClick(book)}
                      className="bg-purple-100 hover:bg-purple-200 border-2 border-purple-300 rounded-lg p-4 text-center transition-all duration-200 hover:scale-105 shadow-md"
                    >
                      <div className="font-bold text-purple-800 text-sm mb-1">
                        {getBookName(book.id)}
                      </div>
                      {!isLastThree && (
                        <div className="text-xs text-purple-600">
                          {book.specialChapters
                            ? `${getText(
                                "chapters"
                              )} ${book.specialChapters.join(", ")}`
                            : `${book.chapters} ${getText("chapters")}`}
                        </div>
                      )}
                    </button>
                  );
                })}
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold text-green-800 mb-4 text-center">
              {getText("bonus")}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {books
                .filter((book) => book.testament === "bonus")
                .map((book) => (
                  <button
                    key={book.id}
                    onClick={() => handleBookClick(book)}
                    className="bg-green-100 hover:bg-green-200 border-2 border-green-300 rounded-lg p-4 text-center transition-all duration-200 hover:scale-105 shadow-md"
                  >
                    <div className="font-bold text-green-800 text-sm mb-1">
                      {getBookName(book.id)}
                    </div>
                  </button>
                ))}
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold text-red-800 mb-4 text-center">
              {getText("dubious")}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {books
                .filter((book) => book.testament === "dubious")
                .map((book) => (
                  <button
                    key={book.id}
                    onClick={() => handleBookClick(book)}
                    className="bg-red-100 hover:bg-red-200 border-2 border-red-300 rounded-lg p-4 text-center transition-all duration-200 hover:scale-105 shadow-md"
                  >
                    <div className="font-bold text-red-800 text-sm mb-1">
                      {getBookName(book.id)}
                    </div>
                    <div className="text-xs text-red-600">
                      {book.chapters} {getText("chapters")}
                    </div>
                  </button>
                ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === "chapters") {
    let chapterNumbers;

    if (selectedBook.specialChapters) {
      chapterNumbers = selectedBook.specialChapters;
    } else {
      const start = selectedBook.chapterStart || 1;
      chapterNumbers = Array.from(
        { length: selectedBook.chapters },
        (_, i) => start + i
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-blue-50 p-4">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-8">
            <button
              onClick={handleBackToBooks}
              className="mb-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-700 transition-colors"
            >
              {getText("backToBooks")}
            </button>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {getBookName(selectedBook.id)}
            </h1>
            <p className="text-gray-600">{getText("chooseChapter")}</p>
          </header>

          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 mb-16">
            {chapterNumbers.map((chapterNumber) => {
              let buttonClass =
                "border-2 rounded-lg p-4 text-center transition-all duration-200 hover:scale-105 shadow-md ";

              if (selectedBook.testament === "old") {
                buttonClass +=
                  "bg-amber-100 hover:bg-amber-200 border-amber-300 text-amber-800";
              } else if (selectedBook.testament === "new") {
                buttonClass +=
                  "bg-blue-100 hover:bg-blue-200 border-blue-300 text-blue-800";
              } else if (selectedBook.testament === "dubious") {
                buttonClass +=
                  "bg-red-100 hover:bg-red-200 border-red-300 text-red-800";
              } else {
                buttonClass +=
                  "bg-purple-100 hover:bg-purple-200 border-purple-300 text-purple-800";
              }

              // Tratamento especial para o último capítulo dos Salmos
              const displayNumber =
                selectedBook.id === "psalms" && chapterNumber === 151
                  ? "151-155"
                  : chapterNumber;

              return (
                <button
                  key={chapterNumber}
                  onClick={() => handleChapterClick(chapterNumber)}
                  className={buttonClass}
                >
                  <div className="font-bold text-lg">{displayNumber}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default MainComponent;