// Paaraayanam — curated shloka data (v1)
// Transliteration sourced from the repo's source PDFs. Meanings/context are
// concise summaries written for this app; not literal word-by-word translations.

export const categories = [
  "Invocation",
  "Devi",
  "Ganesha",
  "Hanuman",
  "Guru",
  "Vishnu",
  "Lakshmi",
  "Shiva",
  "Annapurna",
  "Shanti Mantras",
];

const shlokas = [
  {
    id: "vishnu-dhyaanam",
    order: 1,
    title: "Vishnu Dhyaanam",
    subtitle: "Invocatory verse to Lord Vishnu",
    category: "Invocation",
    length: "short",
    transliteration: `Shuklaambara Dharam Vishnum Shashivarnam Chathurbhujam
Prasanna vadanam Dhyaayeth Sarva Vighnopashaanthaye`,
    meaning:
      "I meditate on Lord Vishnu, who wears white garments, whose complexion is like the moon, who has four arms, and whose face is serene and gracious — for the removal of all obstacles.",
    context:
      "This is the traditional opening verse (dhyaana shloka) chanted before beginning any auspicious reading, ritual, or study session — including this very paarayanam. It sets a calm, obstacle-free intention before starting.",
  },
  {
    id: "hayagreeva-sthuthi",
    order: 2,
    title: "Hayagreeva Sthuthi",
    subtitle: "Prayer to Lord Hayagreeva, deity of knowledge",
    category: "Invocation",
    length: "short",
    transliteration: `GNYAANAA NANDA MAYAM DAEVAM  NIRMALA SPHATIKAAKRITHIM
AADHAARAM SARVA VIDHYAANAAM HAYAGREEVAM UPAASMAHAEY`,
    meaning:
      "We worship Lord Hayagreeva — the embodiment of knowledge and bliss, pure and radiant like crystal, the foundation and source of all learning.",
    context:
      "Hayagreeva, the horse-headed form of Vishnu, is revered as the deity of wisdom and the Vedas. This verse is chanted before study or teaching, invoking clarity of mind.",
  },
  {
    id: "saraswathi",
    order: 3,
    title: "Saraswathi Stotram",
    subtitle: "Hymns to the goddess of knowledge, music and speech",
    category: "Devi",
    length: "medium",
    transliteration: `Sarasvatii namastubhyam varade kaamaruupini
vidyaarambham karishhyaami siddhir bhavatu me sadaa

Suraasuraa Saevitha Paadapankajaa Karae Viraajath Kamaneeya Pusthakaa
Virinchi Pathnee Kamalaasanasthithaa Saraswathi Nrthyathu Vachi Mae Sadaa

Yaa kundendu tushaarahaara dhavalaa yaa shubhra vastraavritaa
yaa veenaa varadanda manditakaraa  yaa shveta padmaasanaa
yaa brahmaachyuta shankara prabhritibihi devaih sadaa pujitaa
saa maam pattu saravatee bhagavatee nihshesha jaadyaapahaa.

Dorbhir yukthaa Chathurbhih Sphatikamani Mayeem Akshamaalam Dhadhaanaa
Hasthaena Ekaena Padmam Sithamapi cha Shukam Pusthakam Chaaparaena
Bhaasaa Kundaendu Shankha Sphatikamani Nibhaa Bhaasamaanaa Asamaanaa
Saa Mae Vaagdevathaeyam Nivasathu Vadanae Sarvadaa Suprasannaa

Maanikya Veenaam Upalaalayantheem Madaalasaam Manjula Vaagvilaasaam
Maahendra Neeladhyuthi Komalaangeem Maathangakanyaam Manasaa Smaraami

Chathurbhujae Chandrakalaavathamsae Kuchonnasae Kunkuma Raagashonae
Pundraekshu Paashaankusha Pushpa Baana Hasthae Namasthae Jagadaeka Maathah

Maathaa Maragathashyaamaa Maathangee Mathashaalinee
Kuryaath kataaksham Kalyaani Kadamba vanavaasinee

Jaya Maathanga Thanayae Jaya Neelothpaladhyuthae
Jaya Sangeetha Rasikae Jaya Neelaa Shukapriyae`,
    meaning:
      "Salutations to Saraswathi, granter of boons, who fulfills every wish — as I begin my studies, may I gain true mastery. She is worshipped by gods and demons alike, seated on the lotus, holding a beautiful book; she who is white as the jasmine, moon and snow, draped in pure white, holding a veena, seated on a white lotus, worshipped always by Brahma, Vishnu and Shiva — may she protect me and remove all ignorance. She holds a crystal rosary, a lotus, and a book, radiant as the moon and conch — may this goddess of speech ever dwell, gracious, upon my tongue.",
    context:
      "A garland of verses to Saraswathi — goddess of learning, music, speech and the arts — traditionally chanted at the start of education (vidyaarambham) and before creative or intellectual pursuits.",
  },
  {
    id: "ganesha",
    order: 4,
    title: "Ganesha Stotram",
    subtitle: "Prayers to Lord Ganesha, remover of obstacles",
    category: "Ganesha",
    length: "medium",
    transliteration: `Vaageeshaadyaah Sumanasah Sarvaarthaanaam Upakramae
Yam Nathwaa Krtha Krthyaash shuh Tham Namaami Gajaananam

Gajaananam Bootha Ganaathi Sayvitham
Kapitha Jumbu Phala saara Bakshitham
Umaa Sutham Shoka Vinaasha Kaaranam
Namaami Vigneshwara Paadha Pankajam

Vakrathunda Mahaakaaya Suryakoti Samaprabha
Nirvignam Gurumaydeva Sarvakaryeshu Sarvada

Agajaanana Padmaarkam Gajaananam Aharnisham
Anekadantham Bhaktaanaam Ekadantam Upaasmahey

Mooshika Vaahana Modhaka Hastha
Chaamara Karna Vilambitha Suthra
Vaamana Roopa Maheshwara Puthra
Vigna Vinaayaka Paadha Namasthey

Sarva Vighna Vinaashaaya Sarva Kalyaana Hetave
Parvatipriya Putraaya Sri Ganeshaaya Te Namah

OM. Ekadantaaya Vidmahe Vakratundaaya Dheemahee
Thanno Danthi Prachodayaath`,
    meaning:
      "Even Brihaspati (lord of speech) and the celestials bow to the elephant-faced one before beginning any task, and thereby attain success — I too bow to Gajaanana. I salute the lotus feet of Vigneshwara, son of Uma, remover of sorrow, who is served by the bhuta-ganas and relishes kapittha and jambu fruits. O curved-trunk, mighty-bodied one, radiant as a million suns — make all my undertakings free of obstacles, always. We meditate on the single-tusked elephant-faced Lord for that vision.",
    context:
      "Ganesha, son of Shiva and Parvati, is invoked first before any undertaking — worship, travel, study, or new beginnings — as the remover of obstacles (Vighnaharta). This set of verses combines several classic Ganesha prayers, ending in the Ganesha Gayatri.",
  },
  {
    id: "hanuman",
    order: 5,
    title: "Hanuman Stotrams",
    subtitle: "Prayers to Hanuman, and the Hanuman Pancharatnam",
    category: "Hanuman",
    length: "long",
    transliteration: `Buddhirbalam Yasho Dhairyam Nirbhayasthwam Arogathaa
Ajaadyam Vaakpatuthwam Cha Hanoomath Smaranaath Bhavaeth

Souryam Daakshyam Balam Dhairyam Praagyathaa Naya Saadhanam
Vikramas(h)cha Prabhaavas(h)cha Hanoomathi Krthaalayaah

Goshpathee Krtha Vaaraas(h)im Mas(h)kee krtha Raakshasam
Raamaayana Mahaamaalaa Rathnam Vandae Anilaathmajam

ANJANA NANDANAM VEERAM JANAKI SOKA NAASANAM,
KAPEESAM AKSHA HANTHARAM , VANDHE LANKA BHAYANKARAM

Manojavam , marutha thulya vaegam,  Jithendriyam buddhi matham varishtam,
Vathaathmajam vaanara yootha mukhyam,  Sree Rama dhootham s(h)irasa namami

Ullanghya Sindhoh Salilam Saleelam Yah S(h)oka vahnim Janakaathmajaayaah
Aadhaaya Thaenaiva Dadaaha Lankaam Namaami Tham Praanjaliraanjaneyam

Anjaneyam Athi Paatalaananam  Kanjanaadri Kamaneeya Vigraham
Paarijatha Tharu Moola Vaasinam Bhaavayami Bhava mana Nandanam

Yathra Yathra Raghunaatha Keerthanam Thathra Thathra Krtham Hasthakaanjalim
Bhaashpavaari Paripoorna Lochanam Maaruthim Namatha Raakshasaanthakam

--- Hanuman Pancharatnam ---

vitakhilavishayeccham jatanandashrupulakamatyaccham
sitapatidutadyam vatatmajamadya bhavaye hrudyam (1)

tarunarunamukhakamalam karunarasapurapuritaapaangam
sanjivanamashase manjulamahimanamanjanabhagyam (2)

shambaravairisharatigamambujadala vipulalochanodaram
kambugalamaniladishtam bimbajvalitoshthamekamavalambe (3)

durikruta-sitartih prakatikruta-ramavaibhavasphurtih
daritadashamukhakirtih purato mama bhatu hanumato murtih (4)

vanaranikaradhyaksham danavakulakumudaravikarasadrisham
dinajanavanadiksham pavanatapah pakapunjamadraksham (5)

etat pavanasutasya stotram yah pathati pancharatnakhyam
chiramiha nikhilan bhoganbhuktva shrirama bhaktibhagbhavati (6)`,
    meaning:
      "By remembering Hanuman one gains intellect, strength, fame, courage, fearlessness, health, alertness and eloquence. I bow to Anjaneya — son of Anjana, valiant one, remover of Sita's sorrow, conqueror of Akshakumara, terror of Lanka — swift as the mind and wind, master of the senses, foremost among monkey-warriors, the messenger of Rama. He who leapt the ocean with ease, quelled the fire of Sita's grief, and burnt Lanka — I salute that Anjaneya with folded hands. The five gems (Pancharatnam) describe his radiant reddish face, compassionate glance, tawny eyes, shell-like neck and coral lips, and praise him as the one who destroyed Ravana's pride and now shines before the devotee's eyes.",
    context:
      "Hanuman, the devoted disciple of Rama and embodiment of strength, courage and selfless service (bhakti), is invoked for protection, health, courage and clarity of mind. The Pancharatnam ('five gems') is attributed to Adi Shankaracharya.",
  },
  {
    id: "guru-shloka",
    order: 6,
    title: "Guru Shloka",
    subtitle: "Salutations to the Guru",
    category: "Guru",
    length: "short",
    transliteration: `Gurur Brahma Gurur Vishnu Gurur Devo Maheshwaraha
Gurur Saaksaat Param bhramha Tasmai Shree Guravey Namaha

GURAVEY SARVA LOKAANAAM BISHAJEY BHAVA ROHINAAM
NIDHAYE SARVA VIDYANAAM SHREE DAKSHINAA MOORTHAYE NAMAHA`,
    meaning:
      "The Guru is Brahma, the Guru is Vishnu, the Guru is Lord Maheshwara (Shiva); the Guru is verily the Supreme Absolute itself — salutations to that Guru. Salutations to the physician who cures the disease of worldly existence for all beings, the treasure-house of all knowledge — Sri Dakshinamurthy (the Guru form of Shiva).",
    context:
      "One of the most widely chanted verses in Indian tradition, honoring the Guru as the living presence of the divine trinity — the one who removes ignorance ('gu' darkness, 'ru' light) and guides the seeker toward liberation.",
  },
  {
    id: "vishnu-sahasranama-group",
    order: 7,
    title: "Sri Vishnu Sahasranamam & Related Stotrams",
    subtitle: "1000 names of Vishnu, Sri Panchayudha Stotram, Sri Dwadasanama Panjara Stotram",
    category: "Vishnu",
    length: "long",
    transliteration: null,
    unavailableNote:
      "This section of the source PDF (prepared by Sunder Kidambi, prapatti.com) uses a specialized diacritic-heavy typesetting that did not extract cleanly to text. Rather than show corrupted Sanskrit, please refer to the original PDFs included in this repository for accurate chanting text. A verse-by-verse edition is planned for a future update.",
    meaning:
      "Sri Vishnu Sahasranamam is a hymn of 1,000 names glorifying Lord Vishnu's infinite attributes, drawn from the Mahabharata (Anushasana Parva), traditionally taught by Bhishma to Yudhishthira. It is preceded here by an invocation to Sri Venkatanatha (Vedanta Desika) and followed by the Sri Panchayudha Stotram (Vishnu's five divine weapons) and the Sri Dwadasanama Panjara Stotram (a twelve-name protective hymn).",
    context:
      "One of the most revered Vaishnavite texts, chanted daily by many for peace, protection and spiritual merit. Each name is considered a distinct meditation on an aspect of the Supreme.",
  },
  {
    id: "lakshmi-ashtottara",
    order: 8,
    title: "Sri Lakshmi Ashtottara Shatanamastotram",
    subtitle: "108 names of Goddess Lakshmi",
    category: "Lakshmi",
    length: "long",
    transliteration: null,
    unavailableNote:
      "Like the Vishnu Sahasranamam section above, this stotram's source text did not extract cleanly due to the PDF's custom font. Please refer to the original PDF in this repository for accurate chanting text.",
    meaning:
      "A hymn of 108 names of Goddess Lakshmi, presented as a dialogue between Devi and Ishvara (Shiva), praising her as the giver of prosperity, auspiciousness, and the remover of poverty and misfortune.",
    context:
      "Traditionally chanted for wellbeing, abundance and grace, especially on Fridays and during Lakshmi Puja.",
  },
  {
    id: "lingashtakam",
    order: 9,
    title: "Lingashtakam",
    subtitle: "Eight verses in praise of the Shiva Linga",
    category: "Shiva",
    length: "medium",
    transliteration: `Brahma Muraari Suraarchita Lingam
Nirmala Bhaashita Shobhitha Lingam
Janmaja Dhukha Vinaashaka Lingam
Tathpranamaami Sadaashiva Lingam

Daevamuni Pravaraarchita Lingam
Kaama Daham Karunaakara Lingam
Raavana Darpa Vinaasaka Lingam
Tathpranamaami Sadaashiva Lingam

Sarva Sugandhi Sulaepitha Lingam
Buddhi Vivardhana Kaarana Lingam
Siddha Suraasura Vandhitha Lingam
Tathpranamaami Sadaashiva Lingam

Kanaka Mahaamani Bhooshitha Lingam
Phanipathi Vaeshthitha Shobitha Lingam
Daksha Suyajna Vinaashaka Lingam
Tathpranamaami Sadaashiva Lingam

Daeva Ganaarchita Saevitha Lingam
Bhaavair Bhakhi Bhiraevacha Lingam
Dinakara Koti Prabhaakara Lingam
Tathpranamaami Sadaashiva Lingam

Kunkuma Chandhana Laepitha Lingam
Pankaja Haara Sushobhitha Lingam
Sanchitha Paapa Vinaashaka Lingam
Tathpranamaami Sadaashiva Lingam

Ashta Dalopari Vaeshthitha Lingam
Sarva Samudbhava Kaarana Lingam
Ahshta Daridra Vinaashaka Lingam
Tathpranamaami Sadaashiva Lingam

Suraguru Suravara Poojitha Lingam
Suravana Pushpa Sadaarchitha Lingam
Paraath Param Paramaatmaka Lingam
Tathpranamaami Sadaashiva Lingam

Lingaashtakam Idam Punyam
Yah Patheth Shivasannidhau
Sivalokam Avaapnothi
Sivaena Saha Modatheh`,
    meaning:
      "I ever bow to the Sadashiva Linga — worshipped by Brahma, Vishnu (Muraari) and the celestials; adorned by pure speech; destroyer of the sorrow of birth. Worshipped by the greatest sages, burner of desire (Kama), compassionate, destroyer of Ravana's pride. Anointed with all fragrances, cause of increased wisdom, worshipped by siddhas, gods and demons alike... one who reads this Lingashtakam in Shiva's presence attains the world of Shiva and rejoices with Him.",
    context:
      "A devotional octet attributed to Adi Shankaracharya, glorifying the Shiva Linga as the formless-yet-manifest symbol of Shiva's infinite consciousness. Commonly chanted in Shiva temples and during Pradosha/Shivaratri worship.",
  },
  {
    id: "shiva-panchaaksharam",
    order: 10,
    title: "Shiva Panchaaksharam",
    subtitle: "In praise of the five-syllabled mantra 'Na Ma Shi Vaa Ya'",
    category: "Shiva",
    length: "medium",
    transliteration: `Naagendra haaraaya Trilochanaaya,
Bhasmaanga raagaaya mahaeswaraaya,
Nithyaaya shudhaaya digambaraaya,
Tasmai "na" kaaraaya namah shivaaya

Mandaakinee salila chandana charchithaaya,
Nandeeshwara pramatha naatha mahaeswaraaya,
Mandaara mukhya bahu pushpa supoojithaaya,
Tasmai "ma" kaaraaya namah shivaaya

Shivaaya gowri vadanaabja vrinda Sooryaaya
Dakshaadhwara naashakaaya,
Sri Neela kanttaaya vrishabha dhwajaaya,
Tasmai "shi" kaaraaya namah shivaaya

Vasishtta kumbhodhbhava gowthamarya
Muneendra daevaarchitha shaekharaaya,
Chandraarka  vaishwaanara lochanaaya,
Tasmai "vaa" kaaraaya namah shivaaya

Yaksha swaroopaaya jataa dharaaya,
Pinaaka hasthaaya sanaathanaaya,
Divyaaya devaaya digambaraaya,
Tasmai "ya" kaaraaya namah shivaaya

Panchaaksharam idham punyam,
Yah pattheth Shiva sannidhou,
Shivalokam  avaapnothi,
Sivaena saha modatheh`,
    meaning:
      "Salutations to Shiva, wearer of the serpent-king as a garland, three-eyed, adorned with sacred ash, the great Lord, eternal, pure, clad in space itself — to that form represented by the syllable 'Na', salutations. Each subsequent verse celebrates one syllable of the Panchakshara mantra 'Na-Ma-Shi-Vaa-Ya' — praising Shiva as consort of Gowri, destroyer of Daksha's arrogant sacrifice, blue-throated, bull-bannered, worshipped by great sages, wearer of matted locks and the crescent moon, holder of the Pinaka bow — one who recites this attains Shiva's own abode.",
    context:
      "A hymn built around the sacred five-syllable mantra 'Namah Shivaya', with each of the five verses devoted to one syllable. Attributed to Adi Shankaracharya, it is a staple of daily Shiva worship.",
  },
  {
    id: "annapurna-ashtakam",
    order: 11,
    title: "Annapurna Ashtakam",
    subtitle: "Prayer to Goddess Annapurna, giver of food and nourishment",
    category: "Annapurna",
    length: "medium",
    transliteration: `Nityaananda karee varaabhaya karee saundaryaratnaakaree
Nirdhoothaakhila ghora paavana karee prathyaksha maaheshwaree |
Praaleyaachala vamsha paavana karee kaashee puraadheeshwaree
Bhikshaam dehi krupaavalambana karee maathaannapoorneshwaree || 1 ||

Naanaaratna vichitra bhooshanakaree hemaambaraadambaree
Muktaahaara vilambamaana vilasad vakshoja kumbhaantaree |
Kaashmeeraaguru vaasithaanga ruchiraa kaashee puraadheeshwaree
Bhikshaam dehi krupaavalambana karee maathaannapoorneshwaree || 2 ||

Yoganandakaree ripukshayakaree dharmaarthanishthaakaree
Chandraarkaanalabhaasamaana laharee trailokyarakshaakaree |
Sarvaishwarya samasta vaanchitakaree kaashee puraadheeshwaree
Bhikshaam dehi krupaavalambana karee maathaannapoorneshwaree || 3 ||

Annapoorne sadaapoorne shankaraprana vallabhe |
Gnyaana vairaagya sidhyartham bhikshaam dehi cha paarvati || 11 ||

Maataa cha paarvatee devee pitaa devo maheshwarah |
Baandhavaah shivabhaktaashcha swadesho bhuvanatrayam || 12 ||`,
    meaning:
      "O ever-blissful one, granter of boons and fearlessness, mine of beauty's jewels, purifier of all terror, visible embodiment of the great Lord (Shiva); purifier of the Himalayan lineage, Queen of the city of Kashi — grant me alms, O compassionate sustainer, Mother Annapurna. O ever-full Annapurna, beloved of Shankara — grant me alms for the attainment of knowledge and dispassion, O Parvati. My mother is Goddess Parvati, my father is Lord Maheshwara; devotees of Shiva are my kin, and the three worlds are my home.",
    context:
      "Annapurna, the goddess of food and nourishment, is worshipped particularly in Varanasi (Kashi). This ashtakam (eight-verse hymn), attributed to Adi Shankaracharya, is a plea both for sustenance and for spiritual wisdom — asking not just for food, but for the deeper nourishment of knowledge and detachment.",
  },
  {
    id: "shanti-mantras",
    order: 12,
    title: "Shanti Mantras",
    subtitle: "Concluding peace invocations from the Upanishads",
    category: "Shanti Mantras",
    length: "medium",
    transliteration: `Asathoma Sathgamaya
ASATO MAA SAT GAMAYA
TAMASOR MAA JYOTIR GAMAYA
MRITYOR MAA AMRITAM GAMAYA
OM SHANTHI SHANTHI SHANTHI

Sahanaavavathu, Sahanou Bhunakthu
Om saha naavavathu
Saha nau bhunakthu
Saha veeryam karavaavahai
Tejasvi naavadheethamasthu
maa vidvishaavahai
Om shantih shantih shantih

Sham No Mithrah Sham Varunah
Om sham no mitrah sham varunah sham no bhavatvaryamaa
Sham na indro brihaspatih sham no vishnururukramah
Namo brahmanae namastae vaayo
twamaeva prathyaksham Brahmaasi
twaamaeva pratyaksham brahma vadishyaami
Rtham Vadishyaami Sathyam Vadishyaami
Tanmaamavathu   tadvakthaaramavathu
Avathu maam avathu vakthaaram.
Om shantih shantih shantih!

Sarvaeshaam Swasthir Bhavathu
Sarvaeshaam Shaanthir Bhavathu
Sarvaeshaam Poornam Bhavathu
Sarvaeshaam Mangalam Bhavathu
Sarvaepi Sukhinas Santhu
Sarvae Santhu Niraamayaah
Sarvae Bhadraani Pashyanthu
Maa Kaschith Duhkha Bhaagbhavaeth

Om
Dyouh Shaanthih Anthariksha Shaanthih
Pruthivi Shaanthih Aapah Shaanthih
Oshadhayah Shaanthih Vanaspathayah Shaanthih
Vishwae Daevaah Shaanthih Sarvae Devaah Shaanthih
Brahmah Shaanthih
Sarvam Shaanthih
Shanthireva Shanthih Saa Maa Shaanthiraedhi

Poornamadah, Poornamidam
Om poornamadah poornamidam
Poornaath poornamudachyathe
Poornasya poornamaadaya
Poornamevaavashishyathe

Smaartha Gayathri Manthra
Yo devah savitaasmaakam Dhiyo dharmaadi gocharaah
Prerayeth tasya yadbhargah Tadvarenyam upaasmahe

Tatsavithur vrineemahe Vayam devasya bhojanam
Shreshthagm sarva saadhanam Thuram bhagasya dheemahe

Harih Om`,
    meaning:
      "Lead me from the unreal to the real, from darkness to light, from death to immortality. May we be protected together, nourished together, may we work together with vigor, may our study be brilliant, may we never hate one another. May all beings everywhere be happy, whole, and free from suffering. May the sky, atmosphere, earth, waters, plants, and all beings be at peace — may peace itself be peaceful. That (the infinite) is whole, this (the manifest) is whole; from the whole, the whole arises; taking the whole from the whole, the whole alone remains. The Gayatri mantras invoke the radiant light of the divine Sun to illumine our intellect and guide right understanding.",
    context:
      "These closing invocations — drawn from the Brihadaranyaka, Katha and Taittiriya Upanishads and the Rig Veda (Gayatri) — are chanted at the end of study or ritual to restore peace and harmony within oneself, between people, and with all of nature. 'Harih Om' closes the paarayanam.",
  },
];

export default shlokas;
