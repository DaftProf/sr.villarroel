/* =====================================================================
   📝 CONTENU DU SITE — c'est le SEUL fichier à modifier pour ajouter
   une séquence, une étapa, un document ou une vidéo.
   Règles : garder les guillemets "…", une virgule après chaque bloc,
   et les crochets [ ] / accolades { } bien fermés.
   ===================================================================== */

var SITE = {
  titre: "Clases de español",
  sousTitre: "del señor Villarroel",
  // Laisser "" pour cacher un bouton
  liens: {
    ecoledirecte: "https://www.ecoledirecte.com",
    youtube: "https://www.youtube.com/@Señor_Villarroel",          // lien de votre chaîne YouTube
    drive: "",            // lien d'un dossier Google Drive partagé
    kahoot: "https://kahoot.it/challenge/04953258"   // Kahoot de Noël en activité attribuée (élèves sans compte, pseudo seulement ; ouvert jusqu'au 17 janv. 2027, 40 joueurs max) (« ¡Feliz Navidad! La Navidad hispana »)
  },
  // Empreinte du code professeur (ouvre tous les niveaux).
  // Pour la changer : ouvrir changer-code.html.
  codeProf: "4607024a29e3ebe6983e1c4171285064b12a41912cdfc8203a77d563a3be3365",
  // Sel du chiffrement des fiches prof (outils/chiffrer_prof.py). Ne pas modifier.
  selProf: "jh45R21ULVSc69xKrTqgmw=="
};

/* ---------------------------------------------------------------------
   🧩 ESPACE PUBLIC — vidéos de grammaire (ouvert à tous, sans code)
   youtube : l'adresse de la vidéo (ex. "https://youtu.be/abc123") ou "" si pas encore prête
   niveaux : "5", "4", "1", "0" (Terminale), "B" (Bachelor)
   fiche : lien d'un PDF de résumé (facultatif)
   --------------------------------------------------------------------- */
var GRAMMAIRE = [
  { id: "presente", emoji: "⏰", titre: "El presente de indicativo", sousTitre: "Le présent", niveaux: ["5", "4", "1", "0"],
    videos: [{ titre: "Le présent des verbes réguliers (-AR, -ER, -IR)", fichier: "docs/videos-grammaire/El_presente.mp4?v=3", image: "docs/videos-grammaire/El_presente.jpg?v=3" }], fiche: "" },
  { id: "ser-estar", emoji: "⚖️", titre: "Ser y Estar", sousTitre: "Les deux verbes « être »", niveaux: ["5", "4"],
    videos: [{ titre: "Ser ou Estar ?", fichier: "docs/videos-grammaire/Ser_y_estar.mp4?v=3", image: "docs/videos-grammaire/Ser_y_estar.jpg?v=3" }], fiche: "" },
  { id: "gustar", emoji: "❤️", titre: "Me gusta / Me gustan", sousTitre: "Exprimer ses goûts", niveaux: ["5", "4"],
    videos: [{ titre: "Me gusta · Me encanta", fichier: "docs/videos-grammaire/Me_gusta.mp4?v=5", image: "docs/videos-grammaire/Me_gusta.jpg?v=5" }], fiche: "" },
  { id: "posesivos", emoji: "🎒", titre: "Los posesivos", sousTitre: "Mi, tu, su…", niveaux: ["5", "0"],
    videos: [{ titre: "Los posesivos", fichier: "docs/videos-grammaire/Los_posesivos.mp4?v=3", image: "docs/videos-grammaire/Los_posesivos.jpg?v=3" }], fiche: "" },
  { id: "diptongos", emoji: "🔀", titre: "Los verbos con diptongo", sousTitre: "e → ie, o → ue", niveaux: ["5", "4", "1"],
    videos: [{ titre: "Los verbos con diptongo", fichier: "docs/videos-grammaire/Los_verbos_con_diptongo.mp4?v=5", image: "docs/videos-grammaire/Los_verbos_con_diptongo.jpg?v=5" }], fiche: "" },
  { id: "preterito", emoji: "⏪", titre: "El pretérito indefinido", sousTitre: "Le passé simple", niveaux: ["4", "1", "0"],
    videos: [{ titre: "El pretérito indefinido", fichier: "docs/videos-grammaire/El_preterito_indefinido.mp4?v=4", image: "docs/videos-grammaire/El_preterito_indefinido.jpg?v=3" }], fiche: "" },
  { id: "imperfecto", emoji: "🕰️", titre: "El pretérito imperfecto", sousTitre: "L'imparfait", niveaux: ["4", "1", "0"],
    videos: [{ titre: "El pretérito imperfecto", fichier: "docs/videos-grammaire/El_preterito_imperfecto.mp4?v=4", image: "docs/videos-grammaire/El_preterito_imperfecto.jpg?v=3" }], fiche: "" },
  { id: "imperativo", emoji: "📣", titre: "El imperativo", sousTitre: "Donner un ordre", niveaux: ["4", "1"],
    videos: [{ titre: "El imperativo", fichier: "docs/videos-grammaire/El_imperativo.mp4?v=5", image: "docs/videos-grammaire/El_imperativo.jpg?v=5" }], fiche: "" },
  { id: "futuro", emoji: "🚀", titre: "El futuro", sousTitre: "Le futur", niveaux: ["4", "1", "0"],
    videos: [{ titre: "El futuro", fichier: "docs/videos-grammaire/El_futuro.mp4?v=5", image: "docs/videos-grammaire/El_futuro.jpg?v=5" }], fiche: "" },
  { id: "subjuntivo", emoji: "🌈", titre: "El presente de subjuntivo", sousTitre: "Le subjonctif présent", niveaux: ["1", "0", "B"],
    videos: [{ titre: "El presente de subjuntivo", fichier: "docs/videos-grammaire/El_presente_de_subjuntivo.mp4?v=5", image: "docs/videos-grammaire/El_presente_de_subjuntivo.jpg?v=5" }], fiche: "" },
  { id: "negacion", emoji: "🚫", titre: "La negación", sousTitre: "No, nunca, tampoco, ni… ni", niveaux: ["5"],
    videos: [{ titre: "La negación", fichier: "docs/videos-grammaire/La_negacion.mp4?v=3", image: "docs/videos-grammaire/La_negacion.jpg?v=3" }], fiche: "" },
  { id: "diminutivos", emoji: "🐱", titre: "Los diminutivos", sousTitre: "-ito, -ita, -cito", niveaux: ["5"],
    videos: [{ titre: "Los diminutivos", fichier: "docs/videos-grammaire/Los_diminutivos.mp4?v=5", image: "docs/videos-grammaire/Los_diminutivos.jpg?v=5" }], fiche: "" },
  { id: "gerundio", emoji: "💃", titre: "El gerundio · estar + gerundio", sousTitre: "Être en train de…", niveaux: ["4", "1"],
    videos: [{ titre: "Estar + gerundio", fichier: "docs/videos-grammaire/El_gerundio.mp4?v=5", image: "docs/videos-grammaire/El_gerundio.jpg?v=5" }], fiche: "" },
  { id: "tambien-tampoco", emoji: "💬", titre: "También, tampoco, a mí sí, a mí no", sousTitre: "Réagir : moi aussi, moi non plus", niveaux: ["5", "4"],
    videos: [{ titre: "También, tampoco", fichier: "docs/videos-grammaire/Tambien_tampoco.mp4?v=5", image: "docs/videos-grammaire/Tambien_tampoco.jpg?v=5" }], fiche: "" },
  { id: "on", emoji: "👥", titre: "Traducir « on »", sousTitre: "Se, nosotros, dicen, uno", niveaux: ["5", "4", "1", "0"],
    videos: [{ titre: "Traducir « on »", fichier: "docs/videos-grammaire/Traducir_on.mp4?v=3", image: "docs/videos-grammaire/Traducir_on.jpg?v=3" }], fiche: "" },
  { id: "condicional", emoji: "🔮", titre: "El condicional", sousTitre: "Le conditionnel", niveaux: ["1", "0"],
    videos: [{ titre: "El condicional", fichier: "docs/videos-grammaire/El_condicional.mp4?v=5", image: "docs/videos-grammaire/El_condicional.jpg?v=5" }], fiche: "" },
  { id: "perifrasis", emoji: "🔁", titre: "Las perífrasis con gerundio", sousTitre: "Seguir, llevar, ir + gérondif", niveaux: ["1", "0"],
    videos: [{ titre: "Las perífrasis con gerundio", fichier: "docs/videos-grammaire/Las_perifrasis.mp4?v=5", image: "docs/videos-grammaire/Las_perifrasis.jpg?v=5" }], fiche: "" },
  { id: "preterito-perfecto", emoji: "⏳", titre: "El pretérito perfecto", sousTitre: "Le passé composé", niveaux: ["1", "0"],
    videos: [{ titre: "El pretérito perfecto", fichier: "docs/videos-grammaire/El_preterito_perfecto.mp4?v=3", image: "docs/videos-grammaire/El_preterito_perfecto.jpg?v=3" }], fiche: "" },
  { id: "indefinidos", emoji: "❔", titre: "Los indefinidos", sousTitre: "Algo, nada, alguien, nadie…", niveaux: ["0"],
    videos: [{ titre: "Los indefinidos", fichier: "docs/videos-grammaire/Los_indefinidos.mp4", image: "docs/videos-grammaire/Los_indefinidos.jpg" }], fiche: "" },
  { id: "encantar", emoji: "😍", titre: "Me encanta / Me encantan", sousTitre: "Dire que l'on adore", niveaux: ["5", "4"],
    videos: [{ titre: "Me gusta · Me encanta", fichier: "docs/videos-grammaire/Me_gusta.mp4?v=5", image: "docs/videos-grammaire/Me_gusta.jpg?v=5" }], fiche: "" },
  { id: "tiempos-pasado", emoji: "🕰️", titre: "¿Indefinido, imperfecto o perfecto?", sousTitre: "Choisir le temps du passé", niveaux: ["1", "0"],
    videos: [{ titre: "¿Indefinido, imperfecto o perfecto?", fichier: "docs/videos-grammaire/Los_tiempos_del_pasado.mp4", image: "docs/videos-grammaire/Los_tiempos_del_pasado.jpg" }], fiche: "" },
  { id: "hay-estar", emoji: "📍", titre: "Hay y estar", sousTitre: "Dire ce qu'il y a et situer", niveaux: ["5", "4"],
    videos: [{ titre: "Hay y estar", fichier: "docs/videos-grammaire/Hay_y_estar.mp4", image: "docs/videos-grammaire/Hay_y_estar.jpg" }], fiche: "" },
  { id: "se-verbo", emoji: "👥", titre: "Se + verbo", sousTitre: "Dire « on » : se habla, se comen", niveaux: ["5", "4", "1"],
    videos: [{ titre: "Se + verbo", fichier: "docs/videos-grammaire/Se_verbo.mp4", image: "docs/videos-grammaire/Se_verbo.jpg" }], fiche: "" },
  { id: "numeros-precios", emoji: "💰", titre: "Los números y los precios", sousTitre: "Les centaines, ¿Cuánto cuesta?", niveaux: ["5"],
    videos: [{ titre: "Los números y los precios", fichier: "docs/videos-grammaire/Los_numeros_y_los_precios.mp4", image: "docs/videos-grammaire/Los_numeros_y_los_precios.jpg" }], fiche: "" },
  { id: "antes-hoy", emoji: "⏳", titre: "Antes y hoy", sousTitre: "Imparfait et présent", niveaux: ["4", "1"],
    videos: [{ titre: "Antes y hoy", fichier: "docs/videos-grammaire/Antes_y_hoy.mp4", image: "docs/videos-grammaire/Antes_y_hoy.jpg" }], fiche: "" },
  { id: "relativos", emoji: "🔗", titre: "Los relativos", sousTitre: "Que, quien, donde, lo que", niveaux: ["1", "0"],
    videos: [{ titre: "Los relativos", fichier: "docs/videos-grammaire/Los_relativos.mp4", image: "docs/videos-grammaire/Los_relativos.jpg" }], fiche: "" },
  { id: "voz-pasiva", emoji: "🔁", titre: "La voz pasiva", sousTitre: "Ser + participe passé", niveaux: ["4", "1", "0"],
    videos: [{ titre: "La voz pasiva", fichier: "docs/videos-grammaire/La_voz_pasiva.mp4?v=5", image: "docs/videos-grammaire/La_voz_pasiva.jpg?v=5" }], fiche: "" },
  { id: "pluscuamperfecto", emoji: "⏪", titre: "El pluscuamperfecto", sousTitre: "Había + participe", niveaux: ["1", "0"],
    videos: [{ titre: "El pluscuamperfecto", fichier: "docs/videos-grammaire/El_pluscuamperfecto.mp4", image: "docs/videos-grammaire/El_pluscuamperfecto.jpg" }], fiche: "" },
  { id: "subjuntivo-imperfecto", emoji: "📝", titre: "El imperfecto de subjuntivo", sousTitre: "Que buscara, que tuviera…", niveaux: ["1", "0"],
    videos: [{ titre: "El imperfecto de subjuntivo", fichier: "docs/videos-grammaire/El_imperfecto_de_subjuntivo.mp4", image: "docs/videos-grammaire/El_imperfecto_de_subjuntivo.jpg" }], fiche: "" },
  { id: "concordancia", emoji: "⚖️", titre: "La concordancia de tiempos", sousTitre: "Piden que… / pidieron que…", niveaux: ["0"],
    videos: [{ titre: "La concordancia de los tiempos", fichier: "docs/videos-grammaire/La_concordancia_de_los_tiempos.mp4?v=5", image: "docs/videos-grammaire/La_concordancia_de_los_tiempos.jpg?v=5" }], fiche: "" },
  { id: "obligacion", emoji: "💪", titre: "Tener que, deber, poder", sousTitre: "Obligation, conseil, possibilité", niveaux: ["5", "4", "0"],
    videos: [{ titre: "Tener que, hay que, deber, poder", fichier: "docs/videos-grammaire/Tener_que_hay_que_deber_poder.mp4", image: "docs/videos-grammaire/Tener_que_hay_que_deber_poder.jpg" }], fiche: "" },
  { id: "conectores", emoji: "🧩", titre: "Los conectores lógicos", sousTitre: "Cause, conséquence, opposition…", niveaux: ["5", "4", "1", "0"],
    videos: [{ titre: "Los conectores lógicos", fichier: "docs/videos-grammaire/Los_conectores_logicos.mp4?v=5", image: "docs/videos-grammaire/Los_conectores_logicos.jpg?v=5" }], fiche: "" },
  { id: "presentarse", emoji: "👋", titre: "Presentarse", sousTitre: "Me llamo, soy, tengo, vivo", niveaux: ["5"],
    videos: [{ titre: "¡Me presento!", fichier: "docs/videos-grammaire/Presentarse.mp4", image: "docs/videos-grammaire/Presentarse.jpg" }], fiche: "" },
  { id: "preguntas", emoji: "❓", titre: "Las preguntas", sousTitre: "¿Cómo? ¿Dónde? ¿Cuántos?", niveaux: ["5", "4", "0"],
    videos: [{ titre: "Las preguntas", fichier: "docs/videos-grammaire/Las_preguntas.mp4", image: "docs/videos-grammaire/Las_preguntas.jpg" }], fiche: "" },
  { id: "numeros-20", emoji: "🔢", titre: "Los números de 0 a 20", sousTitre: "Compter jusqu'à vingt", niveaux: ["5"],
    videos: [{ titre: "Los números de 0 a 20", fichier: "docs/videos-grammaire/Los_numeros_de_0_a_20.mp4", image: "docs/videos-grammaire/Los_numeros_de_0_a_20.jpg" }], fiche: "" },
  { id: "irregulares-presente", emoji: "⚡", titre: "Los irregulares del presente", sousTitre: "Soy, estoy, tengo, voy, hago…", niveaux: ["5", "4", "1"],
    videos: [{ titre: "Los irregulares del presente", fichier: "docs/videos-grammaire/Los_irregulares_del_presente.mp4", image: "docs/videos-grammaire/Los_irregulares_del_presente.jpg" }], fiche: "" },
  { id: "comparativos", emoji: "📈", titre: "Los comparativos", sousTitre: "Más que, menos que, tan como", niveaux: ["5", "1"],
    videos: [{ titre: "Los comparativos", fichier: "docs/videos-grammaire/Los_comparativos.mp4?v=5", image: "docs/videos-grammaire/Los_comparativos.jpg?v=5" }], fiche: "" },
  { id: "me-gustaria", emoji: "🙏", titre: "Me gustaría + infinitivo", sousTitre: "J'aimerais…", niveaux: ["4"],
    videos: [{ titre: "Me gustaría + infinitivo", fichier: "docs/videos-grammaire/Me_gustaria.mp4", image: "docs/videos-grammaire/Me_gustaria.jpg" }], fiche: "" },
  { id: "adjetivos", emoji: "🧍", titre: "Ser + adjetivo y el plural", sousTitre: "Décrire : l'accord et le pluriel", niveaux: ["5"],
    videos: [{ titre: "Ser + adjetivo y el plural", fichier: "docs/videos-grammaire/Ser_adjetivo_plural.mp4?v=5", image: "docs/videos-grammaire/Ser_adjetivo_plural.jpg?v=5" }], fiche: "" },
  { id: "el-tiempo", emoji: "🌦️", titre: "El tiempo", sousTitre: "La météo : hace calor, llueve…", niveaux: ["5"],
    videos: [{ titre: "¿Qué tiempo hace?", fichier: "docs/videos-grammaire/El_tiempo.mp4", image: "docs/videos-grammaire/El_tiempo.jpg" }], fiche: "" },
  { id: "ir-a", emoji: "🚀", titre: "Ir a + infinitivo", sousTitre: "Le futur proche", niveaux: ["5"],
    videos: [{ titre: "Ir a + infinitivo", fichier: "docs/videos-grammaire/Ir_a_infinitivo.mp4", image: "docs/videos-grammaire/Ir_a_infinitivo.jpg" }], fiche: "" },
  { id: "oposicion-concesion", emoji: "↔️", titre: "Oponer y conceder", sousTitre: "Pero, sino, sin embargo, aunque", niveaux: ["0"],
    videos: [{ titre: "Oponer y conceder", fichier: "docs/videos-grammaire/Oponer_y_conceder.mp4?v=5", image: "docs/videos-grammaire/Oponer_y_conceder.jpg?v=5" }], fiche: "" },
  { id: "preposiciones-tiempo", emoji: "⏱️", titre: "Desde, desde hace, hace, durante", sousTitre: "Depuis, il y a, pendant", niveaux: ["0"],
    videos: [{ titre: "Desde, desde hace, hace, durante", fichier: "docs/videos-grammaire/Desde_desde_hace_hace_durante.mp4", image: "docs/videos-grammaire/Desde_desde_hace_hace_durante.jpg" }], fiche: "" }
];

/* ---------------------------------------------------------------------
   🔒 ESPACES PAR NIVEAU (protégés par un code)
   Types de ressources possibles :
     "fiche" 📄  "vocabulaire" 📚  "grammaire" 🧩  "video" 🎬 (YouTube, s'affiche dans la page)
     "co" 🎧 (compréhension orale, YouTube)  "projet" 🏆  "flashcards" 🃏  "jeu" 🎮
     "kahoot" 🟣  "evaluation" 📝  "lien" 🔗
   lien : chemin du fichier dans le site (ex. "docs/4-Quatrieme/4-S1/E1-fiche.pdf")
          ou adresse internet complète. "" = « Bientôt disponible ».
   notions : identifiants de vidéos de grammaire (voir plus haut) liées à la séquence.
   --------------------------------------------------------------------- */
var NIVEAUX = [
  {
    id: "5", dossier: "5-Cinquieme", nom: "5ème", emoji: "🌱", couleur: "#FF8A00",
    code: "761b6f9abfc68d5fba2894b0ee4ba67842f9ed241240edbf16a271875cd1ed26",
    sequences: [
      { id: "5-S1", emoji: "👋", titre: "Séquence 1", sousTitre: "Mis primeros pasos en español", notions: ["presente", "presentarse", "preguntas", "numeros-20", "obligacion"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/5-S1_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/5-S1G_26-27.pdf" },
            { type: "grammaire", emoji: "👋", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/5-Cinquieme/5-S1/5e_S1G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "Saludar", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S1/5_S1_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "Las expresiones de clase", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S1/5_S1_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "Pasar lista (audio)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S1/5_S1_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación: en clase", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S1/5_S1_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – Diálogo del primer día (révision)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S1/5_S1_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "Mafalda y Matías", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S1/5_S1_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "Elaia y Álvaro", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S1/5_S1_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Proyecto: Mi primer día en el cole", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S1/5_S1_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "5-S2", emoji: "🙋", titre: "Séquence 2", sousTitre: "¡Así soy yo, así eres tú!", notions: ["adjetivos", "presente", "gustar", "posesivos", "numeros-precios", "conectores", "presentarse", "preguntas", "irregulares-presente"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/5-S2_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/5-S2G_26-27.pdf" }
          ]},
          { titre: "🎮 Escape game", sousTitre: "La habitación de Penélope · en classe ou à la maison", ressources: [
            { type: "jeu", emoji: "🔑", titre: "Escape game — La habitación de Penélope (en classe avec le code du prof, ou à la maison seul / entre amis)", lien: "docs/5-Cinquieme/5-S2/Escape_game_Penelope_5e.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "CE-EE · ¿Quién soy?", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S2/5_S2_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "CE-EO · Personajes del mundo hispano", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S2/5_S2_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "CO · El videoblog de Laura", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S2/5_S2_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S2/5_S2_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – EO individual", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S2/5_S2_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "EE · La habitación de Penélope", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S2/5_S2_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "EO · La familia Rodríguez", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S2/5_S2_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto · Mi mundo, mi vida", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S2/5_S2_Etapa8_eleve.html" },
            { type: "jeu", emoji: "🏠", titre: "Repaso — vocabulario y gramática para el proyecto", lien: "docs/5-Cinquieme/5-S2/5e_Etapa8_Repaso(révision).html" },
            { type: "flashcards", titre: "Flashcards sonores — vocabulaire de toute la séquence", lien: "docs/5-Cinquieme/5-S2/5e_S2_Vocabulario_Flashcards.html" }
          ]}
        ]},
      { id: "5-S3", emoji: "🎄", titre: "Séquence 3", sousTitre: "¡Felices fiestas! (Navidad)", notions: ["negacion", "diptongos", "diminutivos", "presente", "tambien-tampoco", "hay-estar"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/5-S3_Navidad_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/5-S3G_Navidad_26-27.pdf" },
            { type: "kahoot", titre: "Kahoot — La gramática loca de Navidad (jusqu'au 19/12)", lien: "https://kahoot.it/challenge/03109534?challenge-id=9d16cdf7-6170-47f4-863f-ed9e6700d129_1795979932479" }
          ]},
          { titre: "🧩 Grammaire", sousTitre: "Fiche d'entraînement interactive", ressources: [
            { type: "grammaire", emoji: "🎄", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/5-Cinquieme/5-S3/5e_S3G_Navidad_entrenamiento_interactivo.html" }
          ]},
          { titre: "👾 Jeu : Los invasores de la gramática", sousTitre: "Space Invaders · une question tous les 10 invasores", ressources: [
            { type: "jeu", emoji: "👾", titre: "Los invasores de la gramática — joue seul(e), en classe ou à la maison", lien: "docs/Jeux/Invasores.html?seq=5-S3" }
          ]},
          { titre: "🎮 Jeux de Noël", sousTitre: "Calendario de Adviento", ressources: [
            { type: "jeu", emoji: "🎄", titre: "Calendario de Adviento — jeu solo (chez toi)", lien: "docs/5-Cinquieme/5-S3/5e_Juego_Calendario_Adviento_solo.html" },
            { type: "jeu", emoji: "🎁", titre: "Calendario de Adviento — jeu en classe", lien: "docs/5-Cinquieme/5-S3/5e_Juego_Calendario_Adviento_CLASE.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "CE-EE · ¿Quién trae los regalos?", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S3/5_S3_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "CE-EO · Adri y los Reyes Magos", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S3/5_S3_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "CE-EE · La carta de Joaquín", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S3/5_S3_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S3/5_S3_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – EE · «Verbena de Pascua»", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S3/5_S3_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "CO · Navidad venezolana en España", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S3/5_S3_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "CE-EO · El Día de las Velitas", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S3/5_S3_Etapa7_eleve.html" },
            { type: "video", emoji: "🎬", titre: "Fabriquer le comecocos (la cocotte en papier)", lien: "docs/5-Cinquieme/5-S3/El_comecocos.mp4?v=5" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto · «El burrito sabanero»", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S3/5_S3_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "5-S4", emoji: "🌮", titre: "Séquence 4", sousTitre: "¡Qué rico es México!", notions: ["gustar", "encantar", "hay-estar", "se-verbo", "numeros-precios", "presente", "ser-estar", "on", "preguntas"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/5-S4_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/5-S4G_26-27.pdf" },
            { type: "grammaire", emoji: "🌮", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/5-Cinquieme/5-S4/5e_S4G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "México en cifras", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S4/5_S4_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "La carta de la taquería", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S4/5_S4_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "Las mariposas monarca (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S4/5_S4_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación en la taquería", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S4/5_S4_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – Diálogo en el mercado (révision)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S4/5_S4_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "La historia del chocolate", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S4/5_S4_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "El guacamole (vídeo, médiation)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S4/5_S4_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Proyecto: Nuestro puesto en el mercado", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S4/5_S4_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "5-S5", emoji: "🕐", titre: "Séquence 5", sousTitre: "Oye, ¿qué hora es?", notions: ["el-tiempo", "se-verbo", "preguntas", "irregulares-presente", "comparativos"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/5-S5_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/5-S5G_26-27.pdf" },
            { type: "grammaire", emoji: "🕐", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/5-Cinquieme/5-S5/5e_S5G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "Un día normal: Lucía (Madrid) y Léa (Lyon)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S5/5_S5_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "«¿Por qué los españoles cenan tan tarde?» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S5/5_S5_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "«Mis mañanas», el blog de Lucía", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S5/5_S5_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S5/5_S5_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – EE", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S5/5_S5_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "«Mi rutina diaria en Estados Unidos» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S5/5_S5_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "«¡En enero, vacaciones de verano!» (Tomás, 12 años, Buenos Aires)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S5/5_S5_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S5/5_S5_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "5-S6", emoji: "🌍", titre: "Séquence 6", sousTitre: "¿Por qué tantas personas hablan español?", notions: ["ir-a", "hay-estar", "se-verbo", "numeros-precios", "obligacion"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/5-S6_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/5-S6G_26-27.pdf" },
            { type: "grammaire", emoji: "🌍", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/5-Cinquieme/5-S6/5e_S6G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "El español en cifras (2025)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S6/5_S6_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "«El español supera los 635 millones de hablantes» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S6/5_S6_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "«En mi país se hablan cuatro lenguas» (Iker, 12 años, San Sebastián)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S6/5_S6_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S6/5_S6_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – Escape game en binôme", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S6/5_S6_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "«¡En Estados Unidos también se habla español!»", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S6/5_S6_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "Las palabras viajeras", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S6/5_S6_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/5-Cinquieme/5-S6/5_S6_Etapa8_eleve.html" }
          ]}
        ]}
    ]
  },
  {
    id: "4", dossier: "4-Quatrieme", nom: "4ème", emoji: "🚀", couleur: "#E63946",
    code: "23c97f3cbbddadf84b693fd87eaa8b9cc9fcb611c4f7907b65165aa0d8ae5081",
    sequences: [
      { id: "4-S1", emoji: "🌎", titre: "Séquence 1", sousTitre: "¡Hola, mundo hispano!", notions: ["presente", "irregulares-presente", "diptongos", "ser-estar", "preguntas"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/4-S1_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/4-S1G_26-27.pdf" },
            { type: "grammaire", emoji: "🌎", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/4-Quatrieme/4-S1/4e_S1G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "La cédula de identidad", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S1/4e_S1_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "«50 cosas sobre mí» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S1/4e_S1_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "«Las dos caras de Sofía»", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S1/4e_S1_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación: la entrevista", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S1/4e_S1_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – Me presento (révision)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S1/4e_S1_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "Ser y estar", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S1/4e_S1_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "Lucas", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S1/4e_S1_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Proyecto: ¿Quién es?", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S1/4e_S1_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "4-S2", emoji: "⏰", titre: "Séquence 2", sousTitre: "¿Tú puedes o tú debes?", notions: ["diptongos", "obligacion", "presente", "imperativo", "conectores", "preguntas", "irregulares-presente"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/4-S2_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/4-S2G_26-27.pdf" },
            { type: "grammaire", emoji: "⏰", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/4-Quatrieme/4-S2/4e_S2G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "CE-EE · El horario en España y en Francia", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S2/4e_S2_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "CO · Vídeo «Mi rutina diaria»", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S2/4e_S2_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "EE · Rafael Nadal y Mireia Belmonte", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S2/4e_S2_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S2/4e_S2_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – EE (révision)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S2/4e_S2_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "EE · La técnica Pomodoro", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S2/4e_S2_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "CO · Audio «La tortilla de patatas»", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S2/4e_S2_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto · Los secretos de un campeón", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S2/4e_S2_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "4-S3", emoji: "🏃", titre: "Séquence 3", sousTitre: "¡Moviéndonos!", notions: ["gerundio", "gustar", "encantar", "tambien-tampoco", "presente", "conectores", "preguntas"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/4-S3_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/4-S3G_26-27.pdf" }
          ]},
          { titre: "🧩 Grammaire", sousTitre: "Fiche d'entraînement interactive", ressources: [
            { type: "grammaire", emoji: "🏃", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/4-Quatrieme/4-S3/4e_S3G_entrenamiento_interactivo.html" }
          ]},
          { titre: "👾 Jeu : Los invasores de la gramática", sousTitre: "Space Invaders · une question tous les 10 invasores", ressources: [
            { type: "jeu", emoji: "👾", titre: "Los invasores de la gramática — joue seul(e), en classe ou à la maison", lien: "docs/Jeux/Invasores.html?seq=4-S3" }
          ]},
          { titre: "🏁 Jeu : La carrera", sousTitre: "En classe avec le professeur, ou à la maison seul(e) / avec des amis", ressources: [
            { type: "jeu", emoji: "🏠", titre: "¡Moviéndonos! — La carrera à la maison (seul(e) ou avec des amis)", lien: "docs/4-Quatrieme/4-S3/La_carrera_maison_4e_S3.html" },
            { type: "jeu", emoji: "🏁", titre: "¡Moviéndonos! — La carrera en classe (le professeur crée la course, les élèves la rejoignent avec le code)", lien: "docs/4-Quatrieme/4-S3/La_carrera_Moviendonos_4e_S3.html" }
          ]},
          { titre: "🌙 Jeu : El día de Enriqueta (révision de l'évaluation 1)", sousTitre: "En classe avec le professeur, ou seul(e) à la maison", ressources: [
            { type: "jeu", emoji: "📚", titre: "¡Moviéndonos! — El día de Enriqueta : 30 défis du matin à la nuit (seul(e) à la maison, ou en classe avec le code du professeur)", lien: "docs/4-Quatrieme/4-S3/El_dia_de_Enriqueta_4e_S3.html" }
          ]},
          { titre: "💬 Jeu : Los mundos de las conversaciones (3D)", sousTitre: "Seul(e) avec des robots, entre amis avec un code, ou en classe avec le professeur", ressources: [
            { type: "jeu", emoji: "💬", titre: "¡Moviéndonos! — Les 8 mondes en 3D : promène-toi, trouve des joueurs et converse en espagnol", lien: "docs/4-Quatrieme/4-S3/Moviendonos_mundos_3D_4e_S3.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "Le tableau de Laura Vidra", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S3/4e_S3_Etapa1_eleve.html" },
            { type: "flashcards", titre: "Flashcards sonores — vocabulaire", lien: "docs/4-Quatrieme/4-S3/E1-flashcards-vocabulaire.html" },
            { type: "flashcards", titre: "Flashcards sonores — grammaire (estar + gérondif)", lien: "docs/4-Quatrieme/4-S3/E1-flashcards-grammaire.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "La vidéo « Estar + gerundio »", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S3/4e_S3_Etapa2_eleve.html" },
            { type: "co", titre: "Vidéo — Estar + gerundio (regulares)", lien: "docs/4-Quatrieme/4-S3/videos/4e_S3_Etapa2.mp4" },
            { type: "flashcards", titre: "Flashcards sonores — vocabulaire", lien: "docs/4-Quatrieme/4-S3/E2-flashcards-vocabulaire.html" },
            { type: "flashcards", titre: "Flashcards sonores — grammaire (está / están + gérondif)", lien: "docs/4-Quatrieme/4-S3/E2-flashcards-grammaire.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "L'agenda de Rosita", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S3/4e_S3_Etapa3_eleve.html" },
            { type: "flashcards", titre: "Flashcards sonores — vocabulaire", lien: "docs/4-Quatrieme/4-S3/4-S3-E3_Flashcards_vocabulaire.html" },
            { type: "flashcards", titre: "Flashcards sonores — grammaire", lien: "docs/4-Quatrieme/4-S3/4-S3-E3_Flashcards_grammaire.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S3/4e_S3_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – EE (fiche de révision)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S3/4e_S3_Etapa5_eleve.html" },
            { type: "kahoot", titre: "Kahoot — Révision de l'Evaluación 1 (jusqu'au 19/12)", lien: "https://kahoot.it/challenge/07205322?challenge-id=9d16cdf7-6170-47f4-863f-ed9e6700d129_1796909749109" }
          ]},
          { titre: "Etapa 6", sousTitre: "Los gustos (gustar / encantar)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S3/4e_S3_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "Los mundos de Nico", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S3/4e_S3_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Proyecto – El vlog de mi día (fiche de révision)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S3/4e_S3_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "4-S4", emoji: "🕌", titre: "Séquence 4", sousTitre: "¿Qué historias nos cuentan las piedras de Andalucía?", notions: ["hay-estar", "imperfecto", "antes-hoy", "se-verbo", "me-gustaria", "presente", "imperativo", "on"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/4-S4_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/4-S4G_26-27.pdf" },
            { type: "grammaire", emoji: "🕌", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/4-Quatrieme/4-S4/4e_S4G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "Andalucía en cifras", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S4/4e_S4_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "La Alhambra (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S4/4e_S4_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "Así era al-Ándalus", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S4/4e_S4_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación: vivía en Córdoba", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S4/4e_S4_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – Mi vida en la Córdoba del siglo X (révision)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S4/4e_S4_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "El flamenco (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S4/4e_S4_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "La Feria de Abril (médiation)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S4/4e_S4_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Proyecto: Andalucía en un minuto", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S4/4e_S4_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "4-S5", emoji: "💡", titre: "Séquence 5", sousTitre: "¿Quién lo inventó?", notions: ["preterito", "voz-pasiva", "preguntas", "irregulares-presente"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/4-S5_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/4-S5G_26-27.pdf" },
            { type: "grammaire", emoji: "💡", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/4-Quatrieme/4-S5/4e_S5G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "Inventos con acento hispano", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S5/4e_S5_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "«Íconos de la industria nacional: Birome» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S5/4e_S5_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "La increíble historia del Chupa Chups", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S5/4e_S5_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S5/4e_S5_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – Voz en off en binôme", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S5/4e_S5_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "«La historia desconocida de la fregona» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S5/4e_S5_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "Juego «¿Quién soy?»: los inventores", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S5/4e_S5_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S5/4e_S5_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "4-S6", emoji: "🏝️", titre: "Séquence 6", sousTitre: "¡Nos vamos a Mallorca!", notions: ["presente", "ser-estar", "preterito", "imperativo", "futuro", "hay-estar", "se-verbo", "obligacion"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/4-S6_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/4-S6G_26-27.pdf" },
            { type: "grammaire", emoji: "🏝️", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/4-Quatrieme/4-S6/4e_S6G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "Ficha: Mallorca, la isla más grande de las Baleares", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S6/4e_S6_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "«Un viaje de ensueño por la isla de Mallorca» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S6/4e_S6_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "El programa del viaje a Mallorca (14-18 de junio de 2027)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S6/4e_S6_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S6/4e_S6_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – EE", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S6/4e_S6_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "Perdidos en Palma", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S6/4e_S6_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "«Un viaje de ensueño por la isla de Mallorca» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S6/4e_S6_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/4-Quatrieme/4-S6/4e_S6_Etapa8_eleve.html" }
          ]}
        ]}
    ]
  },
  {
    id: "1", dossier: "1-Premiere", nom: "1ère", emoji: "🎓", couleur: "#2A9D8F",
    code: "0ef7e5043d737499ff9ea8e0075a44784f53ff438cda37a24256c3457d8a5318",
    sequences: [
      { id: "1-S1", emoji: "🏖️", titre: "Séquence 1", sousTitre: "¿Masificación del turismo o turismofobia?", notions: ["imperfecto", "comparativos", "irregulares-presente", "presente", "antes-hoy"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/1-S1_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/1-S1G_26-27.pdf" },
            { type: "grammaire", emoji: "🏖️", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/1-Premiere/1-S1/1_S1G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "Los carteles de los años 60", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S1/1_S1_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "La viñeta de Forges", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S1/1_S1_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "Dos campañas (vídeos)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S1/1_S1_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación: ¿antes o hoy?", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S1/1_S1_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – El turismo de antes y de hoy (révision)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S1/1_S1_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "Masificación turística", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S1/1_S1_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "Madrid (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S1/1_S1_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Proyecto: Turismo sostenible", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S1/1_S1_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "1-S2", emoji: "🖼️", titre: "Séquence 2", sousTitre: "El arte, ¿instrumento de poder o contrapoder?", notions: ["preterito", "preterito-perfecto", "tiempos-pasado", "conectores"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/1-S2_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/1-S2G_26-27.pdf" }
          ]},
          { titre: "🧩 Grammaire", sousTitre: "Ficha de entrenamiento gramatical", ressources: [
            { type: "grammaire", emoji: "🧩", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/1-Premiere/1-S2/1_S2_G_eleve.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "CE-EE", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S2/1_S2_Etapa1_eleve.html" }, ]},
          { titre: "Etapa 2", sousTitre: "CE-EE", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S2/1_S2_Etapa2_eleve.html" }, ]},
          { titre: "Etapa 3", sousTitre: "CO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S2/1_S2_Etapa3_eleve.html" }, ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S2/1_S2_Etapa4_eleve.html" }, ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – EE", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S2/1_S2_Etapa5_eleve.html" }, ]},
          { titre: "Etapa 6", sousTitre: "CE", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S2/1_S2_Etapa6_eleve.html" }, ]},
          { titre: "Etapa 7", sousTitre: "CE-EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S2/1_S2_Etapa7_eleve.html" },
            { type: "kahoot", titre: "Kahoot — Víctor Jara, la voz que no pudieron callar (jusqu'au 19/12)", lien: "https://kahoot.it/challenge/03210287?challenge-id=9d16cdf7-6170-47f4-863f-ed9e6700d129_1795800192170" },
            { type: "kahoot", titre: "Kahoot — Vocabulario y gramática (Víctor Jara) (jusqu'au 19/12)", lien: "https://kahoot.it/challenge/07820426?challenge-id=9d16cdf7-6170-47f4-863f-ed9e6700d129_1795800225138" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S2/1_S2_Etapa8_eleve.html" },
            { type: "grammaire", emoji: "🏠", titre: "Entrenamiento de gramática — indefinido, perfecto y conectores", lien: "docs/1-Premiere/1-S2/1e_S2_Entrenamiento_gramatica.html" },
            { type: "flashcards", titre: "Flashcards sonores — vocabulaire de toute la séquence", lien: "docs/1-Premiere/1-S2/1e_S2_Flashcards_Vocabulario.html" }
          ]}
        ]},
      { id: "1-S3", emoji: "🤖", titre: "Séquence 3", sousTitre: "El trabajo en tiempos de algoritmos", notions: ["on", "condicional", "gerundio", "perifrasis", "preterito", "imperfecto", "futuro", "tiempos-pasado", "se-verbo", "subjuntivo-imperfecto", "conectores"],
        etapas: [
          { titre: "🎄 Kahoot de Noël", sousTitre: "¡Feliz Navidad! La Navidad hispana", ressources: [
            { type: "kahoot", titre: "Kahoot — ¡Feliz Navidad! La Navidad hispana 🎄 (tradiciones y gastronomía de España y América Latina)", lien: "https://kahoot.it/challenge/04953258" }
          ]},
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/1-S3_IA_trabajo_26_27.2.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/1-S3G_IA_trabajo_26-27.pdf" }
          ]},
          { titre: "🧩 Grammaire", sousTitre: "«on», el condicional y el gerundio", ressources: [
            { type: "grammaire", emoji: "🧩", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/1-Premiere/1-S3/1_S3_G_eleve.html" },
            { type: "kahoot", titre: "Kahoot — Gramática: los robots torpes 🤖 («on», condicional, gerundio) (jusqu'au 19/12)", lien: "https://kahoot.it/challenge/01739860?challenge-id=9d16cdf7-6170-47f4-863f-ed9e6700d129_1795979846043" }
          ]},
          { titre: "👾 Jeu : Los invasores de la gramática", sousTitre: "Space Invaders · une question tous les 10 invasores", ressources: [
            { type: "jeu", emoji: "👾", titre: "Los invasores de la gramática — joue seul(e), en classe ou à la maison", lien: "docs/Jeux/Invasores.html?seq=1-S3" }
          ]},
          { titre: "Etapa 1", sousTitre: "CE-EE", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S3/1_S3_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "CO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S3/1_S3_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "EE-EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S3/1_S3_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S3/1_S3_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – CO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S3/1_S3_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "CE-EE", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S3/1_S3_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "CE-EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S3/1_S3_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S3/1_S3_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "1-S4", emoji: "🏀", titre: "Séquence 4", sousTitre: "¿Cómo dar visibilidad a la diferencia?", notions: ["subjuntivo", "diptongos", "relativos", "presente", "preterito", "conectores"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/1-S4_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/1-S4G_26-27.pdf" },
            { type: "grammaire", emoji: "🏀", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/1-Premiere/1-S4/1_S4G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "«Campeones»", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S4/1_S4_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "El tráiler de «Campeones» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S4/1_S4_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "El discurso de Jesús Vidal", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S4/1_S4_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Debate: el cine y la diferencia", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S4/1_S4_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – Documento desconocido (révision)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S4/1_S4_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "Las lenguas cooficiales en el Congreso", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S4/1_S4_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "600 años del pueblo gitano", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S4/1_S4_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Proyecto: #NadieSeQuedaFuera", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S4/1_S4_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "1-S5", emoji: "🌿", titre: "Séquence 5", sousTitre: "¿Puede la naturaleza tener derechos?", notions: ["presente", "preterito", "imperativo", "futuro", "subjuntivo", "on", "se-verbo", "voz-pasiva", "conectores"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/1-S5_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/1-S5G_26-27.pdf" },
            { type: "grammaire", emoji: "🌿", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/1-Premiere/1-S5/1_S5G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "Mar Menor: cronología de una crisis", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S5/1_S5_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "«Mar Menor: hablan los científicos» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S5/1_S5_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "Ley 19/2022: el Mar Menor, persona jurídica", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S5/1_S5_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S5/1_S5_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – EE · Entraînement : la Constitución de Ecuador (art. 71)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S5/1_S5_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "El río Atrato, sujeto de derechos (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S5/1_S5_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "Doñana: la laguna que se seca", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S5/1_S5_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S5/1_S5_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "1-S6", emoji: "🏔️", titre: "Séquence 6", sousTitre: "Los Andes: ¿una herencia en peligro?", notions: ["imperfecto", "subjuntivo", "gerundio", "on", "perifrasis", "se-verbo", "relativos", "pluscuamperfecto", "subjuntivo-imperfecto"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/1-S6_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/1-S6G_26-27.pdf" },
            { type: "grammaire", emoji: "🏔️", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/1-Premiere/1-S6/1_S6G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "Ficha: los Andes, la columna vertebral de América del Sur", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S6/1_S6_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "«Inti Raymi: Cusco celebra a lo grande la Fiesta del Sol» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S6/1_S6_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "Renata Flores, la reina del rap en quechua", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S6/1_S6_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S6/1_S6_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – CO-EE · Entraînement : la pista de esquí de Chacaltaya (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S6/1_S6_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "Un campesino de los Andes contra un gigante alemán", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S6/1_S6_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "«El litio deja sin agua a Atacama» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S6/1_S6_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/1-Premiere/1-S6/1_S6_Etapa8_eleve.html" }
          ]}
        ]}
    ]
  },
  {
    id: "0", dossier: "0-Terminale", nom: "Terminale", emoji: "🏅", couleur: "#6A4C93",
    code: "b56241358f9b0470942bff4a226a9d84f958f458302f8f7f2c2277d5dcfbddbf",
    sequences: [
      { id: "T-S1", emoji: "🇪🇸", titre: "Séquence 1", sousTitre: "España, ¿más allá de los clichés?", notions: ["preterito", "oposicion-concesion", "preposiciones-tiempo", "presente", "preguntas"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/T-S1_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/T-S1G_26-27.pdf" },
            { type: "grammaire", emoji: "🇪🇸", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/0-Terminale/T-S1/T_S1G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "Los clichés", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S1/T_S1_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "«Eres España global» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S1/T_S1_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "El pabellón de 1964", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S1/T_S1_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación: la marca España", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S1/T_S1_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – ¿España es todavía diferente? (révision)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S1/T_S1_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "«El país más rico del mundo» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S1/T_S1_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "James Rhodes", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S1/T_S1_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Proyecto: «Querida España»", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S1/T_S1_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "T-S2", emoji: "🇪🇺", titre: "Séquence 2", sousTitre: "Europa, la escuela y la IA", notions: ["futuro", "subjuntivo", "obligacion", "conectores"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/T-S2_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/T-S2G_26-27.pdf" },
            { type: "grammaire", emoji: "🇪🇺", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/0-Terminale/T-S2/T_S2G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "CE-EE", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S2/T_S2_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "CO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S2/T_S2_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "CE", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S2/T_S2_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S2/T_S2_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – EE individual", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S2/T_S2_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "CE", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S2/T_S2_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "CO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S2/T_S2_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S2/T_S2_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "T-S3", emoji: "🎨", titre: "Séquence 3", sousTitre: "El arte, ¿poder o contrapoder?", notions: ["preterito-perfecto", "imperfecto", "preterito", "tiempos-pasado", "posesivos", "indefinidos"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/T-S3_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/T-S3G_26-27.pdf" }
          ]},
          { titre: "🧩 Grammaire", sousTitre: "Fiche d'entraînement interactive", ressources: [
            { type: "grammaire", emoji: "🎨", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/0-Terminale/T-S3/T-S3G_entrenamiento_interactivo_alumno.html" }
          ]},
          { titre: "👾 Jeu : Los invasores de la gramática", sousTitre: "Space Invaders · une question tous les 10 invasores", ressources: [
            { type: "jeu", emoji: "👾", titre: "Los invasores de la gramática — joue seul(e), en classe ou à la maison", lien: "docs/Jeux/Invasores.html?seq=T-S3" }
          ]},
          { titre: "🎄 Jeu", sousTitre: "El laberinto · seul, entre amis ou en classe", ressources: [
            { type: "jeu", emoji: "🌀", titre: "El laberinto de Navidad — joue seul(e), crée une partie avec tes amis, ou rejoins la partie de la classe avec le code", lien: "docs/0-Terminale/T-S3/El_laberinto_Navidad_T_S3.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "Las Meninas y Equipo Crónica", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S3/T_S3_Etapa1_eleve.html" },
            { type: "flashcards", titre: "Flashcards sonores — vocabulaire", lien: "docs/0-Terminale/T-S3/Flashcards_T-S3_Etapa1_vocabulario.html" },
            { type: "jeu", emoji: "🏠", titre: "Entrenamiento en casa — grammaire, vocabulaire et phrases", lien: "docs/0-Terminale/T-S3/T_Etapa1_Entrenamiento_casa.html" },
            { type: "kahoot", titre: "Kahoot — Las Meninas y Equipo Crónica (jusqu'au 19/12)", lien: "https://kahoot.it/challenge/09490586?challenge-id=9d16cdf7-6170-47f4-863f-ed9e6700d129_1795799858890" },
            { type: "kahoot", titre: "Kahoot — Arte y poder: gramática (jusqu'au 19/12)", lien: "https://kahoot.it/challenge/09740849?challenge-id=9d16cdf7-6170-47f4-863f-ed9e6700d129_1795800147351" }
          ]},
          { titre: "Etapa 2", sousTitre: "El muralismo mexicano", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S3/T_S3_Etapa2_eleve.html" },
            { type: "co", titre: "Vidéo — El muralismo mexicano", lien: "docs/0-Terminale/T-S3/videos/T_S3_Etapa2.mp4" },
            { type: "flashcards", titre: "Flashcards sonores — vocabulaire", lien: "docs/0-Terminale/T-S3/Flashcards_T-S3_Etapa2_vocabulario.html" },
            { type: "flashcards", titre: "Flashcards sonores — grammaire", lien: "docs/0-Terminale/T-S3/Flashcards_T-S3_gramatica.html" },
            { type: "kahoot", titre: "Kahoot — El muralismo mexicano (jusqu'au 19/12)", lien: "https://kahoot.it/challenge/06892810?challenge-id=9d16cdf7-6170-47f4-863f-ed9e6700d129_1795867696881" }
          ]},
          { titre: "Etapa 3", sousTitre: "El mural feminista de Ciudad Lineal", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S3/T_S3_Etapa3_eleve.html" },
            { type: "kahoot", titre: "Kahoot — El mural feminista de Ciudad Lineal (jusqu'au 19/12)", lien: "https://kahoot.it/challenge/02799213?challenge-id=9d16cdf7-6170-47f4-863f-ed9e6700d129_1795871605590" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S3/T_S3_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – CO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S3/T_S3_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "Nuevas voces, nuevas denuncias", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S3/T_S3_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "El barrio de Palmitas", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S3/T_S3_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Proyecto – Nuestro mural comprometido", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S3/T_S3_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "T-S4", emoji: "🕊️", titre: "Séquence 4", sousTitre: "¿Por qué es necesario recordar?", notions: ["voz-pasiva", "pluscuamperfecto", "subjuntivo-imperfecto", "concordancia", "preterito", "imperfecto", "subjuntivo", "tiempos-pasado", "conectores"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/T-S4_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/T-S4G_26-27.pdf" },
            { type: "grammaire", emoji: "🕊️", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/0-Terminale/T-S4/T_S4G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "El pañuelo de las Madres de Plaza de Mayo", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S4/T_S4_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "El nieto 140 (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S4/T_S4_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "La Ley de Memoria Democrática", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S4/T_S4_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Debate: ¿recordar o pasar página?", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S4/T_S4_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – Documento desconocido (révision)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S4/T_S4_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "La exhumación de Franco (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S4/T_S4_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "Juan Gelman y Macarena", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S4/T_S4_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Proyecto: Un lugar para no olvidar", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S4/T_S4_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "T-S5", emoji: "🦋", titre: "Séquence 5", sousTitre: "Macondo y otros mundos", notions: ["preterito", "imperfecto", "subjuntivo", "condicional", "tiempos-pasado", "voz-pasiva", "subjuntivo-imperfecto", "concordancia"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/T-S5_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/T-S5G_26-27.pdf" },
            { type: "grammaire", emoji: "🦋", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/0-Terminale/T-S5/T_S5G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "Ficha: «Cien años de soledad», la novela de Macondo", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S5/T_S5_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "«¿Macondo existe?» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S5/T_S5_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "Horacio Quiroga, «El almohadón de plumas»", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S5/T_S5_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S5/T_S5_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – Doblaje en binôme · Entraînement : «¿Macondo existe?» sin sonido (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S5/T_S5_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "«Masacre de las bananeras» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S5/T_S5_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "Dos opiniones sobre la serie (documento de clase)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S5/T_S5_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S5/T_S5_Etapa8_eleve.html" }
          ]}
        ]},
      { id: "T-S6", emoji: "🧬", titre: "Séquence 6", sousTitre: "Somos mezcla", notions: ["subjuntivo", "relativos", "voz-pasiva", "subjuntivo-imperfecto"],
        etapas: [
          { titre: "📥 Fiches à télécharger", sousTitre: "Les fiches de la séquence en PDF", ressources: [
            { type: "fiche", emoji: "📥", titre: "Fiche de la séquence (PDF à télécharger)", lien: "docs/PDF/T-S6_26-27.pdf?v=20261221d" },
            { type: "fiche", emoji: "📥", titre: "Fiche de grammaire (PDF à télécharger)", lien: "docs/PDF/T-S6G_26-27.pdf" },
            { type: "grammaire", emoji: "🧬", titre: "Ficha de entrenamiento gramatical (interactive)", lien: "docs/0-Terminale/T-S6/T_S6G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Etapa 1", sousTitre: "Ficha: una historia de encuentros… y de heridas", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 1 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S6/T_S6_Etapa1_eleve.html" }
          ]},
          { titre: "Etapa 2", sousTitre: "«América y el 12 de octubre» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 2 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S6/T_S6_Etapa2_eleve.html" }
          ]},
          { titre: "Etapa 3", sousTitre: "Guadalupe y Tonantzin: dos nombres para una madre", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 3 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S6/T_S6_Etapa3_eleve.html" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación – EO", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 4 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S6/T_S6_Etapa4_eleve.html" }
          ]},
          { titre: "Etapa 5", sousTitre: "Evaluación 1 – CO-EE · Entraînement : el spanglish en Texas (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 5 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S6/T_S6_Etapa5_eleve.html" }
          ]},
          { titre: "Etapa 6", sousTitre: "«Mestizaje culinario» (vídeo)", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 6 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S6/T_S6_Etapa6_eleve.html" }
          ]},
          { titre: "Etapa 7", sousTitre: "La tercera raíz: los afromexicanos salen del olvido", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 7 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S6/T_S6_Etapa7_eleve.html" }
          ]},
          { titre: "Etapa 8", sousTitre: "Evaluación 2 – Proyecto", ressources: [
            { type: "fiche", emoji: "🧠", titre: "Etapa 8 – Fiche pédagogique d'apprentissage", lien: "docs/0-Terminale/T-S6/T_S6_Etapa8_eleve.html" }
          ]}
        ]}
    ]
  },
  {
    id: "B", dossier: "Bachelor", nom: "Bachelor", emoji: "💼", couleur: "#1D3557",
    code: "b77de3c8f3aa60df68747cbba94ab1854019a33f1577eaf326b051705116c1af",
    sequences: [
      { id: "B-S1", emoji: "🤝", titre: "Module 1", sousTitre: "Négociation commerciale", notions: [],
        etapas: [ { titre: "La negociación en español", sousTitre: "Etapas 1 à 7 · de la préparation au projet final", ressources: [
          { type: "jeu", emoji: "🖥️", titre: "Fiche interactive — textes, vocabulaire, cartes et brouillons (code donné en cours)", lien: "docs/Bachelor/B-S1/Negociacion_ficha_estudiantes.html" }
        ] },
        { titre: "🎄 Jeu de Noël", sousTitre: "La gran negociación de Navidad · 77 cases sur les 7 étapes", ressources: [
          { type: "jeu", emoji: "🎄", titre: "La gran negociación de Navidad — jeu solo ou entre amis (chez toi)", lien: "docs/Bachelor/B-S1/B_Negociacion_Navidad_solo.html" },
          { type: "jeu", emoji: "🎁", titre: "La gran negociación de Navidad — jeu en classe (code donné par le professeur)", lien: "docs/Bachelor/B-S1/B_Negociacion_Navidad_CLASE.html" }
        ] } ] },
      { id: "B-S2", emoji: "2️⃣", titre: "Module 2", sousTitre: "Titre à compléter", notions: [],
        etapas: [
          { titre: "Etapa 1", sousTitre: "Découverte du vocabulaire", ressources: [
            { type: "fiche", titre: "Fiche de l'étapa 1", lien: "" },
            { type: "vocabulaire", titre: "Tableau de vocabulaire", lien: "" },
            { type: "flashcards", titre: "Flashcards sonores — vocabulaire", lien: "" }
          ]},
          { titre: "Etapa 2", sousTitre: "Compréhension orale", ressources: [
            { type: "co", titre: "Vidéo à regarder à la maison", lien: "" },
            { type: "fiche", titre: "Fiche de compréhension", lien: "" }
          ]},
          { titre: "Etapa 3", sousTitre: "Grammaire", ressources: [
            { type: "grammaire", titre: "Fiche de grammaire", lien: "" },
            { type: "flashcards", titre: "Flashcards sonores — conjugaison", lien: "" },
            { type: "jeu", titre: "Jeu en ligne", lien: "" },
            { type: "kahoot", titre: "Kahoot de révision", lien: "" }
          ]},
          { titre: "Etapa 4", sousTitre: "Conversación", ressources: [
            { type: "fiche", titre: "Fiche de la conversación", lien: "" }
          ]},
          { titre: "Proyecto final", emoji: "🏆", sousTitre: "Évaluation de fin de séquence", ressources: [
            { type: "projet", titre: "Consigne du projet", lien: "" },
            { type: "evaluation", titre: "Grille d'évaluation", lien: "" }
          ]}
        ]},
      { id: "B-S3", emoji: "3️⃣", titre: "Module 3", sousTitre: "Titre à compléter", notions: [], etapas: [] },
      { id: "B-S4", emoji: "4️⃣", titre: "Module 4", sousTitre: "Titre à compléter", notions: [], etapas: [] },
      { id: "B-S5", emoji: "5️⃣", titre: "Module 5", sousTitre: "Titre à compléter", notions: [], etapas: [] },
      { id: "B-S6", emoji: "6️⃣", titre: "Module 6", sousTitre: "Titre à compléter", notions: [], etapas: [] }
    ]
  },
  {
    id: "O", horsEspagnol: true, dossier: "Orientation", nom: "Orientation", emoji: "🧭", couleur: "#E76F51",
    code: "b861576d96cad2bd61d2ec5b84b96ef3aea9da4109c0211a7b08dde0bddc406f",
    sequences: [
      { id: "O-1", emoji: "🧭", titre: "Me connaître", sousTitre: "Qui suis-je ? Mes goûts, mes forces", notions: [],
        etapas: [
          { titre: "Découvre qui tu es", sousTitre: "Activité interactive et test RIASEC", ressources: [
            { type: "jeu", emoji: "🧭", titre: "Ma Boussole — découvre qui tu es", lien: "docs/Orientation/Ma_Boussole_Orientation_4e.html" },
            { type: "fiche", emoji: "🚀", titre: "Orientation 4ème — les 3 critères et le test RIASEC (PDF)", lien: "docs/Orientation/guide_orientation_4eme.pdf" }
          ]}
        ]},
      { id: "O-2", emoji: "✍️", titre: "CV et lettre de motivation", sousTitre: "Pour trouver ton stage", notions: [],
        etapas: [
          { titre: "Ateliers", sousTitre: "Remplis, puis télécharge ou imprime", ressources: [
            { type: "jeu", emoji: "📄", titre: "Atelier CV", lien: "docs/Orientation/Atelier_CV_4e.html" },
            { type: "jeu", emoji: "✉️", titre: "Atelier lettre de motivation", lien: "docs/Orientation/Atelier_Lettre_Motivation_4e.html" }
          ]}
        ]},
      { id: "O-4", emoji: "🎓", titre: "De la 4e à l'après 3e", sousTitre: "Stages, 3e prépa-métiers, lycée", notions: [],
        etapas: [
          { titre: "Mon parcours d'orientation", sousTitre: "Un dossier interactif à parcourir sur l'ordinateur", ressources: [
            { type: "jeu", emoji: "🧭", titre: "Mon parcours : mes 2 stages de 4e, quelle 3e, l'année de 3e, après la 3e (+ carnet de stage et quiz)", lien: "docs/Orientation/Mon_parcours_orientation_4e.html" },
            { type: "jeu", emoji: "🏆", titre: "Le jeu : L'Odyssée de l'orientation (5 mondes à parcourir pour tester ce que tu as compris)", lien: "docs/Orientation/Jeu_Odyssee_orientation.html" }
          ]}
        ]},
      { id: "O-5", emoji: "🛠️", titre: "Choisir ma 3e", sousTitre: "3e classique ou 3e prépa-métiers", notions: [],
        etapas: [
          { titre: "3e prépa-métiers", sousTitre: "Les lycées de Bourgogne, le dossier, les dates, les conseils, le quiz", ressources: [
            { type: "jeu", emoji: "🛠️", titre: "La 3e prépa-métiers en Bourgogne : où, comment, quand ? (+ quiz)", lien: "docs/Orientation/Prepa_metiers_3e.html" }
          ]}
        ]},
      { id: "O-3", emoji: "🔗", titre: "Liens utiles", sousTitre: "Sites officiels", notions: [],
        etapas: [
          { titre: "Sites officiels", sousTitre: "Pour se renseigner", ressources: [
            { type: "lien", emoji: "🧭", titre: "Onisep — l'information officielle sur les métiers et les formations", lien: "https://www.onisep.fr" }
          ]}
        ]}
    ]
  },
  {
    id: "V", horsEspagnol: true, rubrique: "vie", dossier: "VieDeClasse", nom: "Livret de vie de classe 4e", sousTitre: "Mon livret à remplir en vie de classe", emoji: "🌿", couleur: "#2B5797",
    // code d'accès de la rubrique : « viedeclasse » (pour le changer : changer-code.html)
    code: "b0e3976e3a662b7bf1eafddb78659e465925be50a7552409e034501d84645ddd",
    lien: "docs/VieDeClasse/Livret_vie_de_classe_4e.html",
    sequences: [
      { id: "V-4", emoji: "📘", titre: "Livret de vie de classe 4e", sousTitre: "Développement personnel, travail scolaire, orientation", notions: [],
        etapas: [
          { titre: "Mon livret", sousTitre: "13 activités à remplir en salle informatique", ressources: [
            { type: "jeu", emoji: "📘", titre: "Ouvrir mon livret de vie de classe", lien: "docs/VieDeClasse/Livret_vie_de_classe_4e.html" },
            { type: "lien", emoji: "👨‍🏫", titre: "Espace des professeurs principaux (suivi des livrets)", lien: "docs/VieDeClasse/Suivi_professeurs_principaux.html" }
          ]}
        ]}
    ]
  },
  {
    id: "P", prof: true, dossier: "Prof", nom: "Espace prof", sousTitre: "", emoji: "🧑‍🏫", couleur: "#6D597A",
    code: "",
    sequences: [
      { id: "P-O", emoji: "🧰", titre: "Outils de classe", sousTitre: "Groupes, minuteur, notes", notions: [], etapas: [
          { titre: "Outils", sousTitre: "À projeter en classe", ressources: [
            { type: "jeu", emoji: "👥", titre: "Grupos de clase (binômes et groupes avec rôles)", lien: "outils/Grupos_de_clase.html" },
            { type: "jeu", emoji: "⏱️", titre: "Minuteur (compte à rebours plein écran)", lien: "outils/minuteur.html" },
            { type: "lien", emoji: "📊", titre: "Tableau des notes Notas_2026_2027 (Google Drive, compte du professeur)", lien: "https://docs.google.com/spreadsheets/d/1hbCB7WBH_cyJ4bJ57Uy-GJ8CRdYK7nOS1OJfKVZiDK8/edit" }
          ]}
        ]},
      { id: "P-L", emoji: "🎓", titre: "Séance en direct", sousTitre: "Les écrans de tous les élèves", notions: [], etapas: [
          { titre: "Séance en direct", sousTitre: "Voir les écrans de tous les élèves pendant le cours (code de séance)", ressources: [
            { type: "jeu", emoji: "🎓", titre: "Ouvrir une séance en direct (5e, 4e, 1re, Terminale)", lien: "docs/Prof/seance.html" },
            { type: "jeu", emoji: "💼", titre: "Séance Bachelor : tableau de bord + mosaïque des écrans", lien: "docs/Prof/B_Negociacion_tableau_de_bord_prof.html" },
            { type: "jeu", emoji: "🏠", titre: "Séance à la maison : code pour un élève absent + fiches reçues + traces écrites de rattrapage (qui les a ouvertes)", lien: "classe/maison-prof.html" },
            { type: "jeu", emoji: "🧭", titre: "Séance orientation : les écrans des 13 élèves de la classe orientation (code de séance)", lien: "docs/Prof/seance_orientation.html" }
          ]}
        ] },
      { id: "P-V", emoji: "🌿", titre: "Vie de classe", sousTitre: "Livret 4e : suivi des élèves", notions: [], etapas: [
          { titre: "Livret de vie de classe 4e", sousTitre: "Suivi des livrets (code professeur des Contrôles) et livret des élèves", ressources: [
            { type: "jeu", emoji: "📊", titre: "Suivi des livrets : par classe, débloquer, code oublié (code des Contrôles = toutes les classes)", lien: "docs/VieDeClasse/Suivi_professeurs_principaux.html" },
            { type: "lien", emoji: "📘", titre: "Ouvrir le livret (page des élèves)", lien: "docs/VieDeClasse/Livret_vie_de_classe_4e.html" }
          ]}
        ] },
      { id: "P-C", emoji: "📝", titre: "Contrôles en ligne", sousTitre: "", notions: [], etapas: [
          { titre: "Contrôle d'espagnol", sousTitre: "Page des élèves (code de séance) et espace professeur", ressources: [
            { type: "lien", emoji: "📝", titre: "Ouvrir le contrôle (page des élèves)", lien: "controle/" },
            { type: "lien", emoji: "🧑‍🏫", titre: "Espace professeur du contrôle", lien: "controle/#prof" }
          ]}
        ] },
      { id: "P-5", emoji: "🌱", titre: "5ème", sousTitre: "", notions: [], etapas: [
          { titre: "Séquence 1", sousTitre: "Mis primeros pasos en español", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — EO · Saludar", lien: "docs/Prof/5_S1_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CE-EE · Las expresiones de clase", lien: "docs/Prof/5_S1_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CO · Pasar lista (audio)", lien: "docs/Prof/5_S1_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO · Conversación: en clase", lien: "docs/Prof/5_S1_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EE · Diálogo del primer día (révision)", lien: "docs/Prof/5_S1_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CE · Mafalda y Matías", lien: "docs/Prof/5_S1_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE – Médiation · Elaia y Álvaro", lien: "docs/Prof/5_S1_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto · Mi primer día en el cole", lien: "docs/Prof/5_S1_Etapa8_prof.html" },
            { type: "jeu", emoji: "🧩", titre: "Fiche de grammaire interactive (à projeter)", lien: "docs/5-Cinquieme/5-S1/5e_S1G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Séquence 2", sousTitre: "¡Así soy yo, así eres tú!", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EE – Médiation · ¿Quién soy?", lien: "docs/Prof/5_S2_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CE-EO · Personajes del mundo hispano", lien: "docs/Prof/5_S2_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CO · El videoblog de Laura", lien: "docs/Prof/5_S2_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/5_S2_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EO individual", lien: "docs/Prof/5_S2_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — EE · La habitación de Penélope", lien: "docs/Prof/5_S2_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — EO · La familia Rodríguez", lien: "docs/Prof/5_S2_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto · Mi mundo, mi vida", lien: "docs/Prof/5_S2_Etapa8_prof.html" }
          ]},
          { titre: "Séquence 3", sousTitre: "¡Felices fiestas! (Navidad)", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EE · ¿Quién trae los regalos?", lien: "docs/Prof/5_S3_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CE-EO – Médiation · Adri y los Reyes Magos", lien: "docs/Prof/5_S3_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE-EE · La carta de Joaquín", lien: "docs/Prof/5_S3_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/5_S3_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EE · «Verbena de Pascua»", lien: "docs/Prof/5_S3_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CO · Navidad venezolana en España", lien: "docs/Prof/5_S3_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE-EO · El Día de las Velitas", lien: "docs/Prof/5_S3_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto · «El burrito sabanero»", lien: "docs/Prof/5_S3_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Fiche de grammaire Navidad", lien: "docs/Prof/5e_S3G_Navidad_clase.html" },
            { type: "kahoot", titre: "Kahoot — La gramática loca de Navidad (négation, diphtongues, diminutifs)", lien: "https://create.kahoot.it/details/93ffec20-95f1-4810-8679-1f482a94b696" }
          ]},
          { titre: "Séquence 4", sousTitre: "¡Qué rico es México!", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EO · México en cifras", lien: "docs/Prof/5_S4_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CE-EE · La carta de la taquería", lien: "docs/Prof/5_S4_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CO · Las mariposas monarca (vídeo)", lien: "docs/Prof/5_S4_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO · Conversación en la taquería", lien: "docs/Prof/5_S4_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EO en binôme · Diálogo en el mercado (révision)", lien: "docs/Prof/5_S4_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CE · La historia del chocolate", lien: "docs/Prof/5_S4_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CO – Médiation · El guacamole (vídeo, médiation)", lien: "docs/Prof/5_S4_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto · Nuestro puesto en el mercado", lien: "docs/Prof/5_S4_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/5e_S4G_clase.html" }
          ]},
          { titre: "Séquence 5", sousTitre: "Oye, ¿qué hora es?", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EO · Un día normal: Lucía (Madrid) y Léa (Lyon)", lien: "docs/Prof/5_S5_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO-EO – Médiation · «¿Por qué los españoles cenan tan tarde?» (vídeo)", lien: "docs/Prof/5_S5_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE-EE · «Mis mañanas», el blog de Lucía", lien: "docs/Prof/5_S5_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/5_S5_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EE", lien: "docs/Prof/5_S5_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CO-EE · «Mi rutina diaria en Estados Unidos» (vídeo)", lien: "docs/Prof/5_S5_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE-EO · «¡En enero, vacaciones de verano!» (Tomás, 12 años, Buenos Aires)", lien: "docs/Prof/5_S5_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto", lien: "docs/Prof/5_S5_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/5e_S5G_clase.html" }
          ]},
          { titre: "Séquence 6", sousTitre: "¿Por qué tantas personas hablan español?", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EO · El español en cifras (2025)", lien: "docs/Prof/5_S6_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO-EO · «El español supera los 635 millones de hablantes» (vídeo)", lien: "docs/Prof/5_S6_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE-EE · «En mi país se hablan cuatro lenguas» (Iker, 12 años, San Sebastián)", lien: "docs/Prof/5_S6_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/5_S6_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – Escape game en binôme", lien: "docs/Prof/5_S6_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CE-EO · «¡En Estados Unidos también se habla español!»", lien: "docs/Prof/5_S6_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE-EO – Médiation · Las palabras viajeras", lien: "docs/Prof/5_S6_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto", lien: "docs/Prof/5_S6_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/5e_S6G_clase.html" }
          ]}
        ] },
      { id: "P-4", emoji: "🚀", titre: "4ème", sousTitre: "", notions: [], etapas: [
          { titre: "Séquence 1", sousTitre: "¡Hola, mundo hispano!", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EO · La cédula de identidad", lien: "docs/Prof/4e_S1_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO · «50 cosas sobre mí» (vídeo)", lien: "docs/Prof/4e_S1_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE · «Las dos caras de Sofía»", lien: "docs/Prof/4e_S1_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO · Conversación: la entrevista", lien: "docs/Prof/4e_S1_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EE · Me presento (révision)", lien: "docs/Prof/4e_S1_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — EE · Ser y estar", lien: "docs/Prof/4e_S1_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE – Médiation · Lucas", lien: "docs/Prof/4e_S1_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto · ¿Quién es?", lien: "docs/Prof/4e_S1_Etapa8_prof.html" },
            { type: "jeu", emoji: "🧩", titre: "Fiche de grammaire interactive (à projeter)", lien: "docs/4-Quatrieme/4-S1/4e_S1G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Séquence 2", sousTitre: "¿Tú puedes o tú debes?", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EE · El horario en España y en Francia", lien: "docs/Prof/4e_S2_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO · Vídeo «Mi rutina diaria»", lien: "docs/Prof/4e_S2_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — EE · Rafael Nadal y Mireia Belmonte", lien: "docs/Prof/4e_S2_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/4e_S2_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EE (révision)", lien: "docs/Prof/4e_S2_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — EE · La técnica Pomodoro", lien: "docs/Prof/4e_S2_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CO – Médiation · Audio «La tortilla de patatas»", lien: "docs/Prof/4e_S2_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto · Los secretos de un campeón", lien: "docs/Prof/4e_S2_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/4e_S2G_clase.html" }
          ]},
          { titre: "Séquence 3", sousTitre: "¡Moviéndonos!", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EE – Médiation · Laura Vidra", lien: "docs/Prof/4e_S3_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO · Estar + gerundio", lien: "docs/Prof/4e_S3_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — EE · La agenda de Rosita", lien: "docs/Prof/4e_S3_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/4e_S3_Etapa4_prof.html" },
            { type: "kahoot", titre: "Kahoot — Révision de l'Evaluación 1 (estar + gérondif, Enriqueta)", lien: "https://create.kahoot.it/details/13cffde2-7998-45d6-a6d8-e52e8f5ec031" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 · Enriqueta (Macanudo)", lien: "docs/Prof/4e_S3_Etapa5_prof.html" },
            { type: "jeu", emoji: "🌙", titre: "Jeu de révision El día de Enriqueta — créer la partie de la classe", lien: "docs/4-Quatrieme/4-S3/El_dia_de_Enriqueta_4e_S3.html?prof" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — EE · Los gustos", lien: "docs/Prof/4e_S3_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE-EO · Los mundos de Nico", lien: "docs/Prof/4e_S3_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Proyecto · El vlog de mi día", lien: "docs/Prof/4e_S3_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/4e_S3G_clase.html" }
          ]},
          { titre: "Séquence 4", sousTitre: "¿Qué historias nos cuentan las piedras de Andalucía?", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EO · Andalucía en cifras", lien: "docs/Prof/4e_S4_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO · La Alhambra (vídeo)", lien: "docs/Prof/4e_S4_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE · Así era al-Ándalus", lien: "docs/Prof/4e_S4_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO · Conversación: vivía en Córdoba", lien: "docs/Prof/4e_S4_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EE individual · Mi vida en la Córdoba del siglo X (révision)", lien: "docs/Prof/4e_S4_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CO · El flamenco (vídeo)", lien: "docs/Prof/4e_S4_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE – Médiation · La Feria de Abril (médiation)", lien: "docs/Prof/4e_S4_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto · Andalucía en un minuto", lien: "docs/Prof/4e_S4_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/4e_S4G_clase.html" }
          ]},
          { titre: "Séquence 5", sousTitre: "¿Quién lo inventó?", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EO · Inventos con acento hispano", lien: "docs/Prof/4e_S5_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO-EO · «Íconos de la industria nacional: Birome» (vídeo)", lien: "docs/Prof/4e_S5_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE-EE · La increíble historia del Chupa Chups", lien: "docs/Prof/4e_S5_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/4e_S5_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – Voz en off en binôme", lien: "docs/Prof/4e_S5_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CO-EE – Médiation · «La historia desconocida de la fregona» (vídeo)", lien: "docs/Prof/4e_S5_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — EO · Juego «¿Quién soy?»: los inventores", lien: "docs/Prof/4e_S5_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto", lien: "docs/Prof/4e_S5_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/4e_S5G_clase.html" }
          ]},
          { titre: "Séquence 6", sousTitre: "¡Nos vamos a Mallorca!", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EO · Ficha: Mallorca, la isla más grande de las Baleares", lien: "docs/Prof/4e_S6_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO-EO – Médiation · «Un viaje de ensueño por la isla de Mallorca» (vídeo)", lien: "docs/Prof/4e_S6_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE-EE · El programa del viaje a Mallorca (14-18 de junio de 2027)", lien: "docs/Prof/4e_S6_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/4e_S6_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EE", lien: "docs/Prof/4e_S6_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CE-EO · Perdidos en Palma", lien: "docs/Prof/4e_S6_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CO-EE · «Un viaje de ensueño por la isla de Mallorca» (vídeo)", lien: "docs/Prof/4e_S6_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto", lien: "docs/Prof/4e_S6_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/4e_S6G_clase.html" }
          ]}
        ] },
      { id: "P-1", emoji: "🎓", titre: "1ère", sousTitre: "", notions: [], etapas: [
          { titre: "Séquence 1", sousTitre: "¿Masificación del turismo o turismofobia?", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EE · Los carteles de los años 60", lien: "docs/Prof/1_S1_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CE-EE · La viñeta de Forges", lien: "docs/Prof/1_S1_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CO · Dos campañas (vídeos)", lien: "docs/Prof/1_S1_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO · Conversación: ¿antes o hoy?", lien: "docs/Prof/1_S1_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EE · El turismo de antes y de hoy (révision)", lien: "docs/Prof/1_S1_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CE – Médiation · Masificación turística", lien: "docs/Prof/1_S1_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CO-EO · Madrid (vídeo)", lien: "docs/Prof/1_S1_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto · Turismo sostenible", lien: "docs/Prof/1_S1_Etapa8_prof.html" },
            { type: "jeu", emoji: "🧩", titre: "Fiche de grammaire interactive (à projeter)", lien: "docs/1-Premiere/1-S1/1_S1G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Séquence 2", sousTitre: "El arte, ¿instrumento de poder o contrapoder?", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EE", lien: "docs/1-Premiere/1_S2_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CE-EE", lien: "docs/1-Premiere/1_S2_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CO – Médiation", lien: "docs/1-Premiere/1_S2_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/1-Premiere/1_S2_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EE", lien: "docs/1-Premiere/1_S2_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CE", lien: "docs/1-Premiere/1_S2_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE-EO", lien: "docs/1-Premiere/1_S2_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto", lien: "docs/1-Premiere/1_S2_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/1-Premiere/1_S2_G_prof.html" }
          ]},
          { titre: "Séquence 3", sousTitre: "El trabajo en tiempos de algoritmos", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EE", lien: "docs/1-Premiere/1-S3/1_S3_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO", lien: "docs/1-Premiere/1-S3/1_S3_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — EE-EO", lien: "docs/1-Premiere/1-S3/1_S3_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/1-Premiere/1-S3/1_S3_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – CO", lien: "docs/1-Premiere/1-S3/1_S3_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CE-EE", lien: "docs/1-Premiere/1-S3/1_S3_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE-EO – Médiation", lien: "docs/1-Premiere/1-S3/1_S3_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto", lien: "docs/1-Premiere/1-S3/1_S3_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/1-Premiere/1-S3/1_S3_G_prof.html" }
          ]},
          { titre: "Séquence 4", sousTitre: "¿Cómo dar visibilidad a la diferencia?", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EO · «Campeones»", lien: "docs/Prof/1_S4_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO · El tráiler de «Campeones» (vídeo)", lien: "docs/Prof/1_S4_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE · El discurso de Jesús Vidal", lien: "docs/Prof/1_S4_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO · Debate: el cine y la diferencia", lien: "docs/Prof/1_S4_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EO en binôme · Documento desconocido (révision)", lien: "docs/Prof/1_S4_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CE – Médiation · Las lenguas cooficiales en el Congreso", lien: "docs/Prof/1_S4_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE-EE · 600 años del pueblo gitano", lien: "docs/Prof/1_S4_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto · #NadieSeQuedaFuera", lien: "docs/Prof/1_S4_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/1_S4G_clase.html" }
          ]},
          { titre: "Séquence 5", sousTitre: "¿Puede la naturaleza tener derechos?", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EO · Mar Menor: cronología de una crisis", lien: "docs/Prof/1_S5_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO-EO – Médiation · «Mar Menor: hablan los científicos» (vídeo)", lien: "docs/Prof/1_S5_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE-EE · Ley 19/2022: el Mar Menor, persona jurídica", lien: "docs/Prof/1_S5_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/1_S5_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EE", lien: "docs/Prof/1_S5_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CO-EO · El río Atrato, sujeto de derechos (vídeo)", lien: "docs/Prof/1_S5_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE-EO · Doñana: la laguna que se seca", lien: "docs/Prof/1_S5_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto", lien: "docs/Prof/1_S5_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/1_S5G_clase.html" }
          ]},
          { titre: "Séquence 6", sousTitre: "Los Andes: ¿una herencia en peligro?", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EO · Ficha: los Andes, la columna vertebral de América del Sur", lien: "docs/Prof/1_S6_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO-EO – Médiation · «Inti Raymi: Cusco celebra a lo grande la Fiesta del Sol» (vídeo)", lien: "docs/Prof/1_S6_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE-EE · Renata Flores, la reina del rap en quechua", lien: "docs/Prof/1_S6_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/1_S6_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – CO-EE", lien: "docs/Prof/1_S6_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CE-EO · Un campesino de los Andes contra un gigante alemán", lien: "docs/Prof/1_S6_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CO-EE · «El litio deja sin agua a Atacama» (vídeo)", lien: "docs/Prof/1_S6_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto", lien: "docs/Prof/1_S6_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/1_S6G_clase.html" }
          ]}
        ] },
      { id: "P-T", emoji: "🏅", titre: "Terminale", sousTitre: "", notions: [], etapas: [
          { titre: "Séquence 1", sousTitre: "España, ¿más allá de los clichés?", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EE · Los clichés", lien: "docs/Prof/T_S1_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO-EE · «Eres España global» (vídeo)", lien: "docs/Prof/T_S1_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE-EO · El pabellón de 1964", lien: "docs/Prof/T_S1_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO · Conversación: la marca España", lien: "docs/Prof/T_S1_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EE · ¿España es todavía diferente? (révision)", lien: "docs/Prof/T_S1_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CO-EE – Médiation · «El país más rico del mundo» (vídeo)", lien: "docs/Prof/T_S1_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE-EO · James Rhodes", lien: "docs/Prof/T_S1_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto · «Querida España»", lien: "docs/Prof/T_S1_Etapa8_prof.html" },
            { type: "jeu", emoji: "🧩", titre: "Fiche de grammaire interactive (à projeter)", lien: "docs/0-Terminale/T-S1/T_S1G_entrenamiento_interactivo.html" }
          ]},
          { titre: "Séquence 2", sousTitre: "Europa, la escuela y la IA", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EE · ChatGPT y la escuela", lien: "docs/Prof/T_S2_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO – Médiation · Los europeos y la IA", lien: "docs/Prof/T_S2_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE · La ley europea de IA", lien: "docs/Prof/T_S2_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/T_S2_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EE", lien: "docs/Prof/T_S2_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CE · Formar al profesorado", lien: "docs/Prof/T_S2_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CO · El Parlamento Europeo y la IA", lien: "docs/Prof/T_S2_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Proyecto · Nuestro pódcast", lien: "docs/Prof/T_S2_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/T_S2G_clase.html" }
          ]},
          { titre: "Séquence 3", sousTitre: "El arte, ¿poder o contrapoder?", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — EE · Las Meninas y Equipo Crónica", lien: "docs/Prof/T_S3_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO · El muralismo mexicano", lien: "docs/Prof/T_S3_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE-EO · El mural de Ciudad Lineal", lien: "docs/Prof/T_S3_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/T_S3_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – CO", lien: "docs/Prof/T_S3_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CE · Nuevas voces", lien: "docs/Prof/T_S3_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CO – Médiation · Palmitas", lien: "docs/Prof/T_S3_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Proyecto · Nuestro mural comprometido", lien: "docs/Prof/T_S3_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/T_S3G_clase.html" }
          ]},
          { titre: "Séquence 4", sousTitre: "¿Por qué es necesario recordar?", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EO · El pañuelo de las Madres de Plaza de Mayo", lien: "docs/Prof/T_S4_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO – Médiation · El nieto 140 (vídeo)", lien: "docs/Prof/T_S4_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE · La Ley de Memoria Democrática", lien: "docs/Prof/T_S4_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO · Debate: ¿recordar o pasar página?", lien: "docs/Prof/T_S4_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – EE individual · Documento desconocido (révision)", lien: "docs/Prof/T_S4_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CO · La exhumación de Franco (vídeo)", lien: "docs/Prof/T_S4_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE-EE · Juan Gelman y Macarena", lien: "docs/Prof/T_S4_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto · Un lugar para no olvidar", lien: "docs/Prof/T_S4_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/T_S4G_clase.html" }
          ]},
          { titre: "Séquence 5", sousTitre: "Macondo y otros mundos", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EO · Ficha: «Cien años de soledad», la novela de Macondo", lien: "docs/Prof/T_S5_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO-EO · «¿Macondo existe?» (vídeo)", lien: "docs/Prof/T_S5_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE-EE · Horacio Quiroga, «El almohadón de plumas»", lien: "docs/Prof/T_S5_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/T_S5_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – Doblaje en binôme", lien: "docs/Prof/T_S5_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CO-EO – Médiation · «Masacre de las bananeras» (vídeo)", lien: "docs/Prof/T_S5_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE-EE · Dos opiniones sobre la serie (documento de clase)", lien: "docs/Prof/T_S5_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto", lien: "docs/Prof/T_S5_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/T_S5G_clase.html" }
          ]},
          { titre: "Séquence 6", sousTitre: "Somos mezcla", ressources: [
            { type: "jeu", emoji: "🖥️", titre: "Etapa 1 — CE-EO · Ficha: una historia de encuentros… y de heridas", lien: "docs/Prof/T_S6_Etapa1_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 2 — CO-EO – Médiation · «América y el 12 de octubre» (vídeo)", lien: "docs/Prof/T_S6_Etapa2_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 3 — CE-EE · Guadalupe y Tonantzin: dos nombres para una madre", lien: "docs/Prof/T_S6_Etapa3_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 4 — Conversación – EO", lien: "docs/Prof/T_S6_Etapa4_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 5 — Evaluación 1 – CO-EE", lien: "docs/Prof/T_S6_Etapa5_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 6 — CO-EO · «Mestizaje culinario» (vídeo)", lien: "docs/Prof/T_S6_Etapa6_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 7 — CE-EE · La tercera raíz: los afromexicanos salen del olvido", lien: "docs/Prof/T_S6_Etapa7_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Etapa 8 — Evaluación 2 – Proyecto", lien: "docs/Prof/T_S6_Etapa8_prof.html" },
            { type: "jeu", emoji: "🖥️", titre: "Ficha de entrenamiento gramatical", lien: "docs/Prof/T_S6G_clase.html" }
          ]}
        ] },
      { id: "P-B", emoji: "💼", titre: "Bachelor", sousTitre: "", notions: [], etapas: [
          { titre: "Module 1", sousTitre: "La negociación en español", ressources: [
            { type: "jeu", emoji: "📽️", titre: "Ma fiche interactive — vue professeur (pour projeter et expliquer)", lien: "docs/Bachelor/B-S1/Negociacion_ficha_estudiantes.html?prof=1" },
            { type: "jeu", emoji: "🖥️", titre: "Tableau de bord — voir les fiches des étudiants en direct", lien: "docs/Prof/B_Negociacion_tableau_de_bord_prof.html" },
            { type: "jeu", emoji: "💬", titre: "Messagerie Bachelor — mes conversations avec les étudiants", lien: "index.html?msgprof=1" },
            { type: "jeu", emoji: "🎄", titre: "La gran negociación de Navidad — créer la partie en classe (code)", lien: "docs/Bachelor/B-S1/B_Negociacion_Navidad_CLASE.html" },
            { type: "kahoot", titre: "Kahoot — La gran negociación de Navidad (35 questions, 7 étapes)", lien: "https://create.kahoot.it/details/0d57606b-b5ed-4fcc-ac65-0e2e027aa97f" }
          ]}
        ] }
    ]
  }
];
