// Paaraayanam shloka data.
//
// Every Sanskrit line is authored once, in a plain accent free phonetic
// spelling ("sa" field). The app renders that into Devanagari, Tamil or a
// spoken English form on demand (see src/lib/transliterate.js), so this
// file only needs to carry one canonical copy of the text.
//
// "words" gives a line by line breakdown of the key terms with their
// deeper meaning, shown as a side column in the reading and chant views.

import vishnuSahasranama from './vishnuSahasranama.js'
import lakshmiAshtottara from './lakshmiAshtottara.js'

export const deities = {
  vishnu: { label: 'Vishnu', icon: '🪷' },
  hayagreeva: { label: 'Hayagreeva', icon: '🐎' },
  saraswathi: { label: 'Saraswathi', icon: '📖' },
  ganesha: { label: 'Ganesha', icon: '🐘' },
  hanuman: { label: 'Hanuman', icon: '🐒' },
  guru: { label: 'Guru', icon: '🙏' },
  lakshmi: { label: 'Lakshmi', icon: '🌸' },
  shiva: { label: 'Shiva', icon: '🔱' },
  annapurna: { label: 'Annapurna', icon: '🍚' },
  shanti: { label: 'Shanti', icon: '🕊️' },
}

export const categories = [
  'Invocation',
  'Devi',
  'Ganesha',
  'Hanuman',
  'Guru',
  'Vishnu',
  'Lakshmi',
  'Shiva',
  'Annapurna',
  'Shanti mantras',
]

const shlokas = [
  {
    id: 'vishnu-dhyaanam',
    order: 1,
    title: 'Vishnu dhyaanam',
    subtitle: 'Invocation to Lord Vishnu',
    category: 'Invocation',
    deity: 'vishnu',
    length: 'short',
    lines: [
      {
        sa: 'shuklaambara dharam vishnum shashivarnam chathurbhujam',
        words: [
          { w: 'shuklaambara', m: 'clad in white garments, a symbol of purity and peace' },
          { w: 'dharam', m: 'one who wears or holds' },
          { w: 'vishnum', m: 'Lord Vishnu, the all pervading preserver' },
          { w: 'shashivarnam', m: 'having the cool, soothing complexion of the moon' },
          { w: 'chathurbhujam', m: 'four armed, signifying mastery over the four aims of life' },
        ],
        meaning: 'I meditate on Lord Vishnu, who is clad in white, moon complexioned, and four armed.',
      },
      {
        sa: 'prasanna vadanam dhyaayeth sarva vighnopashaanthaye',
        words: [
          { w: 'prasanna vadanam', m: 'of a serene, gracious countenance' },
          { w: 'dhyaayeth', m: 'let one meditate' },
          { w: 'sarva', m: 'all' },
          { w: 'vighna upashaanthaye', m: 'for the complete pacifying of every obstacle' },
        ],
        meaning: 'One should meditate on his serene face for the removal of all obstacles.',
      },
    ],
    overallMeaning:
      'I meditate on Lord Vishnu, who wears white garments, whose complexion is like the moon, who has four arms, and whose face is serene and gracious, for the removal of all obstacles.',
    context:
      'This is the traditional opening verse chanted before any auspicious reading, ritual, or study session, including this paarayanam itself. Philosophically it points inward before the journey begins: whiteness as clarity of mind, the moon like calm as an antidote to agitation, and the four arms as a reminder that a steady inner life can hold many duties at once without losing balance. To chant it is to set an intention of stillness before action.',
  },
  {
    id: 'hayagreeva-sthuthi',
    order: 2,
    title: 'Hayagreeva sthuthi',
    subtitle: 'Prayer to Lord Hayagreeva, deity of knowledge',
    category: 'Invocation',
    deity: 'hayagreeva',
    length: 'short',
    lines: [
      {
        sa: 'gnyaanaananda mayam devam nirmala sphatikaakrithim',
        words: [
          { w: 'gnyaana aananda mayam', m: 'made entirely of knowledge and bliss' },
          { w: 'devam', m: 'the divine one' },
          { w: 'nirmala', m: 'flawless, untainted' },
          { w: 'sphatikaakrithim', m: 'of a form as clear and radiant as crystal' },
        ],
        meaning: 'We worship the divine one whose very form is knowledge and bliss, pure and radiant as crystal.',
      },
      {
        sa: 'aadhaaram sarva vidhyaanaam hayagreevam upaasmahey',
        words: [
          { w: 'aadhaaram', m: 'the foundation, the support' },
          { w: 'sarva vidhyaanaam', m: 'of all forms of knowledge and learning' },
          { w: 'hayagreevam', m: 'Lord Hayagreeva, the horse headed form of Vishnu' },
          { w: 'upaasmahey', m: 'we worship, we draw near to' },
        ],
        meaning: 'We worship Hayagreeva, the very foundation of all knowledge.',
      },
    ],
    overallMeaning:
      'We worship Lord Hayagreeva, the embodiment of knowledge and bliss, pure and radiant like crystal, the foundation and source of all learning.',
    context:
      'Hayagreeva, the horse headed form of Vishnu, is revered as the deity of wisdom and the Vedas. The verse teaches that true knowledge is not dry information but is inseparable from bliss (aananda); a mind clarified like crystal reflects truth without distortion. It is chanted before study or teaching to invoke that clarity.',
  },
  {
    id: 'saraswathi',
    order: 3,
    title: 'Saraswathi stotram',
    subtitle: 'Hymns to the goddess of knowledge, music and speech',
    category: 'Devi',
    deity: 'saraswathi',
    length: 'medium',
    lines: [
      {
        sa: 'sarasvatii namastubhyam varade kaamaruupini',
        words: [
          { w: 'sarasvatii', m: 'goddess Saraswathi, the flow of consciousness and speech' },
          { w: 'namastubhyam', m: 'salutations to you' },
          { w: 'varade', m: 'O granter of boons' },
          { w: 'kaamaruupini', m: 'you who take the very form of what is wished for' },
        ],
        meaning: 'Salutations to Saraswathi, granter of boons, who takes the form of every wish.',
      },
      {
        sa: 'vidyaarambham karishhyaami siddhir bhavatu me sadaa',
        words: [
          { w: 'vidyaarambham', m: 'the beginning of learning' },
          { w: 'karishhyaami', m: 'I am about to undertake' },
          { w: 'siddhih', m: 'true accomplishment, mastery' },
          { w: 'bhavatu me sadaa', m: 'let it always be mine' },
        ],
        meaning: 'As I begin my studies, may I always attain true mastery.',
      },
      {
        sa: 'suraasuraa saevitha paadapankajaa karae viraajath kamaneeya pusthakaa',
        words: [
          { w: 'suraasuraa saevitha', m: 'served alike by gods and demons' },
          { w: 'paada pankajaa', m: 'she whose feet are lotuses' },
          { w: 'karae viraajath', m: 'shining in her hand' },
          { w: 'kamaneeya pusthakaa', m: 'a beautiful book' },
        ],
        meaning: 'Her lotus feet are served by gods and demons alike; a beautiful book shines in her hand.',
      },
      {
        sa: 'virinchi pathnee kamalaasanasthithaa saraswathi nrthyathu vachi mae sadaa',
        words: [
          { w: 'virinchi pathnee', m: 'consort of Brahma, the creator' },
          { w: 'kamalaasanasthithaa', m: 'seated upon the lotus throne' },
          { w: 'nrthyathu vachi mae sadaa', m: 'may she ever dance upon my speech' },
        ],
        meaning: 'May Saraswathi, seated on the lotus, ever dance gracefully upon my speech.',
      },
      {
        sa: 'yaa kundendu tushaarahaara dhavalaa yaa shubhra vastraavritaa',
        words: [
          { w: 'kundendu tushaarahaara', m: 'white as the jasmine flower, the moon, snow and a pearl garland' },
          { w: 'dhavalaa', m: 'pure white' },
          { w: 'shubhra vastraavritaa', m: 'draped in spotless white cloth' },
        ],
        meaning: 'She who is white as jasmine, moon and snow, draped in pure white garments.',
      },
      {
        sa: 'yaa veenaa varadanda manditakaraa yaa shveta padmaasanaa',
        words: [
          { w: 'veenaa varadanda mandita karaa', m: 'her hand adorned by the graceful staff of the veena' },
          { w: 'shveta padmaasanaa', m: 'seated upon a white lotus' },
        ],
        meaning: 'She holds the veena in her hand and is seated upon a white lotus.',
      },
      {
        sa: 'yaa brahmaachyuta shankara prabhritibihi devaih sadaa pujitaa saa maam pattu saravatee bhagavatee nihshesha jaadyaapahaa',
        words: [
          { w: 'brahma achyuta shankara', m: 'Brahma the creator, Vishnu the preserver, Shiva the transformer' },
          { w: 'sadaa pujitaa', m: 'ever worshipped' },
          { w: 'saa maam pattu', m: 'may she protect me' },
          { w: 'nihshesha jaadyaapahaa', m: 'she who removes ignorance completely, leaving nothing behind' },
        ],
        meaning:
          'She who is worshipped always by Brahma, Vishnu and Shiva, may that goddess Saraswathi protect me and dissolve all my ignorance.',
      },
      {
        sa: 'dorbhir yukthaa chathurbhih sphatikamani mayeem akshamaalam dhadhaanaa',
        words: [
          { w: 'dorbhih yukthaa chathurbhih', m: 'endowed with four arms' },
          { w: 'sphatikamani mayeem akshamaalam', m: 'a rosary made of crystal beads' },
          { w: 'dhadhaanaa', m: 'holding' },
        ],
        meaning: 'With her four arms, she holds a rosary of crystal beads.',
      },
      {
        sa: 'hasthaena ekaena padmam sithamapi cha shukam pusthakam chaaparaena',
        words: [
          { w: 'hasthaena ekaena padmam', m: 'a lotus in one hand' },
          { w: 'sithamapi cha shukam', m: 'a white parrot as well' },
          { w: 'pusthakam chaaparaena', m: 'a book in the other hand' },
        ],
        meaning: 'A lotus and a white parrot in one hand, a book in the other.',
      },
      {
        sa: 'bhaasaa kundaendu shankha sphatikamani nibhaa bhaasamaanaa asamaanaa',
        words: [
          { w: 'bhaasaa', m: 'in radiance' },
          { w: 'kundaendu shankha sphatikamani nibhaa', m: 'shining like jasmine, moon, conch and crystal' },
          { w: 'asamaanaa', m: 'without equal, incomparable' },
        ],
        meaning: 'Radiant as jasmine, moon, conch and crystal, she shines without equal.',
      },
      {
        sa: 'saa mae vaagdevathaeyam nivasathu vadanae sarvadaa suprasannaa',
        words: [
          { w: 'vaagdevathaeyam', m: 'that goddess of speech' },
          { w: 'nivasathu vadanae', m: 'may she dwell upon my tongue' },
          { w: 'sarvadaa suprasannaa', m: 'ever gracious and pleased' },
        ],
        meaning: 'May that goddess of speech ever dwell, gracious, upon my tongue.',
      },
      {
        sa: 'maanikya veenaam upalaalayantheem madaalasaam manjula vaagvilaasaam',
        words: [
          { w: 'maanikya veenaam upalaalayantheem', m: 'tenderly cradling her ruby studded veena' },
          { w: 'madaalasaam', m: 'gracefully languid, at ease' },
          { w: 'manjula vaagvilaasaam', m: 'whose speech is a delightful play of sweetness' },
        ],
        meaning: 'She tenderly cradles her ruby veena, at ease, her speech a sweet and delightful play.',
      },
      {
        sa: 'maahendra neeladhyuthi komalaangeem maathangakanyaam manasaa smaraami',
        words: [
          { w: 'maahendra neeladhyuthi', m: 'gleaming sapphire blue, like Indra’s realm' },
          { w: 'komalaangeem', m: 'gentle and tender limbed' },
          { w: 'maathangakanyaam', m: 'daughter of sage Matanga' },
          { w: 'manasaa smaraami', m: 'I recall her in my mind' },
        ],
        meaning: 'Gleaming sapphire blue and gentle limbed, the daughter of sage Matanga, I hold her in my mind.',
      },
      {
        sa: 'chathurbhujae chandrakalaavathamsae kuchonnasae kunkuma raagashonae',
        words: [
          { w: 'chathurbhujae', m: 'O four armed one' },
          { w: 'chandrakalaavathamsae', m: 'crowned with the crescent moon' },
          { w: 'kunkuma raagashonae', m: 'glowing red as saffron and vermillion' },
        ],
        meaning: 'O four armed one, crowned with the crescent moon, glowing red as saffron.',
      },
      {
        sa: 'pundraekshu paashaankusha pushpa baana hasthae namasthae jagadaeka maathah',
        words: [
          { w: 'pundraekshu paashaankusha pushpa baana', m: 'holding sugarcane bow, noose, goad and flower arrows' },
          { w: 'hasthae', m: 'in her hands' },
          { w: 'namasthae jagadaeka maathah', m: 'salutations to you, sole mother of the universe' },
        ],
        meaning:
          'Bearing a sugarcane bow, noose, goad and flower arrows, salutations to you, the one mother of the universe.',
      },
      {
        sa: 'maathaa maragathashyaamaa maathangee mathashaalinee kuryaath kataaksham kalyaani kadamba vanavaasinee',
        words: [
          { w: 'maragathashyaamaa', m: 'dark and radiant as emerald' },
          { w: 'maathangee mathashaalinee', m: 'the mother, joyously graceful' },
          { w: 'kuryaath kataaksham', m: 'may she cast her gracious glance' },
          { w: 'kadamba vanavaasinee', m: 'dweller in the kadamba forest' },
        ],
        meaning: 'O emerald dark mother, dweller of the kadamba forest, may you cast your gracious glance upon me.',
      },
      {
        sa: 'jaya maathanga thanayae jaya neelothpaladhyuthae jaya sangeetha rasikae jaya neelaa shukapriyae',
        words: [
          { w: 'jaya', m: 'victory to, glory to' },
          { w: 'maathanga thanayae', m: 'daughter of Matanga' },
          { w: 'neelothpaladhyuthae', m: 'radiant as the blue lotus' },
          { w: 'sangeetha rasikae', m: 'lover and connoisseur of music' },
          { w: 'neelaa shukapriyae', m: 'fond of her blue green parrot' },
        ],
        meaning: 'Glory to the daughter of Matanga, radiant as the blue lotus, lover of music, fond of her parrot.',
      },
    ],
    overallMeaning:
      'A garland of verses to Saraswathi, goddess of learning, music, speech and the arts, describing her radiant form and asking for the removal of ignorance.',
    context:
      'Traditionally chanted at the start of education and before any creative or intellectual work. Philosophically Saraswathi represents the clear flow of consciousness itself; her white garments stand for the purity of a mind free from bias, the veena for disciplined creative expression, and the book for knowledge held with humility rather than pride.',
  },
  {
    id: 'ganesha',
    order: 4,
    title: 'Ganesha stotram',
    subtitle: 'Prayers to Lord Ganesha, remover of obstacles',
    category: 'Ganesha',
    deity: 'ganesha',
    length: 'medium',
    lines: [
      {
        sa: 'vaageeshaadyaah sumanasah sarvaarthaanaam upakramae yam nathwaa krtha krthyaash shuh tham namaami gajaananam',
        words: [
          { w: 'vaageeshaadyaah', m: 'Brihaspati, lord of speech, and other celestials' },
          { w: 'sarvaarthaanaam upakramae', m: 'at the start of every undertaking' },
          { w: 'yam nathwaa', m: 'bowing to whom' },
          { w: 'krtha krthyaah', m: 'they attain accomplishment' },
          { w: 'gajaananam', m: 'the elephant faced one' },
        ],
        meaning:
          'Even the celestials bow to the elephant faced one before beginning any task and thereby attain success; I too bow to Gajaanana.',
      },
      {
        sa: 'gajaananam bootha ganaathi sayvitham kapitha jumbu phala saara bakshitham umaa sutham shoka vinaasha kaaranam namaami vigneshwara paadha pankajam',
        words: [
          { w: 'bootha ganaathi sayvitham', m: 'served by hosts of spirits and attendants' },
          { w: 'kapitha jumbu phala saara bakshitham', m: 'one who relishes wood apple and jamun fruit' },
          { w: 'umaa sutham', m: 'son of goddess Uma' },
          { w: 'shoka vinaasha kaaranam', m: 'the cause of the destruction of sorrow' },
          { w: 'paadha pankajam', m: 'lotus feet' },
        ],
        meaning:
          'I salute the lotus feet of Vigneshwara, son of Uma, remover of sorrow, served by celestial hosts.',
      },
      {
        sa: 'vakrathunda mahaakaaya suryakoti samaprabha nirvignam gurumaydeva sarvakaryeshu sarvada',
        words: [
          { w: 'vakrathunda', m: 'O curved trunked one' },
          { w: 'mahaakaaya', m: 'of mighty form' },
          { w: 'suryakoti samaprabha', m: 'radiant as a million suns' },
          { w: 'nirvignam', m: 'free of obstacles' },
          { w: 'sarvakaryeshu sarvada', m: 'in all undertakings, always' },
        ],
        meaning: 'O curved trunk, mighty bodied one, radiant as a million suns, keep all my work free of obstacles, always.',
      },
      {
        sa: 'agajaanana padmaarkam gajaananam aharnisham anekadantham bhaktaanaam ekadantam upaasmahey',
        words: [
          { w: 'agajaanana padmaarkam', m: 'the sun that opens the lotus face of Parvati with joy' },
          { w: 'aharnisham', m: 'day and night' },
          { w: 'anekadantham bhaktaanaam', m: 'granting many blessings to countless devotees' },
          { w: 'ekadantam', m: 'the single tusked one' },
        ],
        meaning: 'We meditate day and night on the single tusked, elephant faced Lord who delights his devotees.',
      },
      {
        sa: 'mooshika vaahana modhaka hastha chaamara karna vilambitha suthra vaamana roopa maheshwara puthra vigna vinaayaka paadha namasthey',
        words: [
          { w: 'mooshika vaahana', m: 'whose vehicle is a mouse' },
          { w: 'modhaka hastha', m: 'holding a sweet in hand' },
          { w: 'chaamara karna', m: 'fan like ears' },
          { w: 'vaamana roopa', m: 'of a short, dwarfish form' },
          { w: 'maheshwara puthra', m: 'son of Lord Shiva' },
        ],
        meaning:
          'Mouse mounted, sweet in hand, fan eared, of dwarfish form, son of Shiva, salutations to Vinaayaka who removes obstacles.',
      },
      {
        sa: 'sarva vighna vinaashaaya sarva kalyaana hetave parvatipriya putraaya sri ganeshaaya te namah',
        words: [
          { w: 'sarva vighna vinaashaaya', m: 'to the destroyer of every obstacle' },
          { w: 'sarva kalyaana hetave', m: 'the cause of all auspiciousness' },
          { w: 'parvatipriya putraaya', m: 'beloved son of Parvati' },
        ],
        meaning: 'Salutations to Sri Ganesha, destroyer of every obstacle, cause of all good, beloved son of Parvati.',
      },
      {
        sa: 'om ekadantaaya vidmahe vakratundaaya dheemahee thanno danthi prachodayaath',
        words: [
          { w: 'ekadantaaya vidmahe', m: 'we seek to know the single tusked one' },
          { w: 'vakratundaaya dheemahee', m: 'we meditate on the curved trunked one' },
          { w: 'thanno danthi prachodayaath', m: 'may that tusked Lord illumine our understanding' },
        ],
        meaning: 'The Ganesha Gayatri: we meditate on the single tusked, curved trunk Lord for that vision.',
      },
    ],
    overallMeaning:
      'A set of classic Ganesha prayers asking for the removal of obstacles, ending in the Ganesha Gayatri.',
    context:
      'Ganesha, son of Shiva and Parvati, is invoked first before any undertaking as the remover of obstacles. Philosophically he represents the discriminating intellect: the large ears that listen deeply, the small eyes that focus, the large head that holds wisdom, and the small mouth that speaks with restraint. To worship him first is to begin any task from a place of clarity rather than haste.',
  },
  {
    id: 'hanuman',
    order: 5,
    title: 'Hanuman stotrams',
    subtitle: 'Prayers to Hanuman, and the Hanuman Pancharatnam',
    category: 'Hanuman',
    deity: 'hanuman',
    length: 'long',
    lines: [
      {
        sa: 'buddhirbalam yasho dhairyam nirbhayasthwam arogathaa ajaadyam vaakpatuthwam cha hanoomath smaranaath bhavaeth',
        words: [
          { w: 'buddhih balam yashah', m: 'intellect, strength and fame' },
          { w: 'dhairyam nirbhayasthwam arogathaa', m: 'courage, fearlessness and health' },
          { w: 'ajaadyam vaakpatuthwam', m: 'alertness and eloquence' },
          { w: 'hanoomath smaranaath bhavaeth', m: 'arises from remembering Hanuman' },
        ],
        meaning: 'By remembering Hanuman one gains intellect, strength, fame, courage, fearlessness, health, alertness and eloquence.',
      },
      {
        sa: 'souryam daakshyam balam dhairyam praagyathaa naya saadhanam vikramas cha prabhaavas cha hanoomathi krthaalayaah',
        words: [
          { w: 'souryam daakshyam', m: 'valour and skill' },
          { w: 'praagyathaa naya saadhanam', m: 'wisdom and the means to right conduct' },
          { w: 'vikramas prabhaavas', m: 'prowess and influence' },
          { w: 'hanoomathi krthaalayaah', m: 'have made their home in Hanuman' },
        ],
        meaning: 'Valour, skill, strength, courage, wisdom, prowess and influence have all made their home in Hanuman.',
      },
      {
        sa: 'goshpathee krtha vaaraashim maskee krtha raakshasam raamaayana mahaamaalaa rathnam vandae anilaathmajam',
        words: [
          { w: 'goshpathee krtha vaaraashim', m: 'he who reduced the ocean to a small puddle' },
          { w: 'maskee krtha raakshasam', m: 'he who ground down the demon hosts' },
          { w: 'raamaayana mahaamaalaa rathnam', m: 'the jewel of the great garland that is the Ramayana' },
          { w: 'anilaathmajam', m: 'son of the wind god' },
        ],
        meaning: 'I bow to the son of the wind, jewel of the Ramayana, who made light of the ocean and the demon hosts.',
      },
      {
        sa: 'anjana nandanam veeram janaki soka naasanam kapeesam aksha hantharam vandhe lanka bhayankaram',
        words: [
          { w: 'anjana nandanam', m: 'son of Anjana' },
          { w: 'janaki soka naasanam', m: 'remover of Sita’s sorrow' },
          { w: 'kapeesam', m: 'lord of the monkey hosts' },
          { w: 'aksha hantharam', m: 'slayer of Akshakumara' },
          { w: 'lanka bhayankaram', m: 'terror of Lanka' },
        ],
        meaning: 'I bow to the valiant son of Anjana, remover of Sita’s sorrow, terror of Lanka.',
      },
      {
        sa: 'manojavam marutha thulya vaegam jithendriyam buddhi matham varishtam vathaathmajam vaanara yootha mukhyam sree raama dhootham sirasa namami',
        words: [
          { w: 'manojavam', m: 'swift as the mind' },
          { w: 'marutha thulya vaegam', m: 'as fast as the wind' },
          { w: 'jithendriyam', m: 'master of the senses' },
          { w: 'buddhi matham varishtam', m: 'foremost among the wise' },
          { w: 'sree raama dhootham', m: 'messenger of Sri Rama' },
        ],
        meaning: 'Swift as the mind and wind, master of the senses, foremost among the wise, messenger of Rama, I bow my head.',
      },
      {
        sa: 'ullanghya sindhoh salilam saleelam yah soka vahnim janakaathmajaayaah aadhaaya thaenaiva dadaaha lankaam namaami tham praanjaliraanjaneyam',
        words: [
          { w: 'ullanghya sindhoh salilam saleelam', m: 'who leapt the ocean waters with ease' },
          { w: 'soka vahnim janakaathmajaayaah', m: 'the fire of Sita’s grief' },
          { w: 'thaenaiva dadaaha lankaam', m: 'and with that very fire burnt Lanka' },
        ],
        meaning:
          'He who leapt the ocean with ease, quelled the fire of Sita’s grief and burnt Lanka, I salute that Anjaneya with folded hands.',
      },
      {
        sa: 'anjaneyam athi paatalaananam kanjanaadri kamaneeya vigraham paarijatha tharu moola vaasinam bhaavayami bhava mana nandanam',
        words: [
          { w: 'athi paatalaananam', m: 'of a deep reddish, glowing face' },
          { w: 'kanjanaadri kamaneeya vigraham', m: 'beautiful as a golden mountain in form' },
          { w: 'paarijatha tharu moola vaasinam', m: 'dwelling at the foot of the divine paarijaata tree' },
          { w: 'bhava mana nandanam', m: 'delighter of the devotee’s mind' },
        ],
        meaning: 'I meditate on Anjaneya, glowing faced, golden mountain formed, dweller at the paarijaata tree, joy of the mind.',
      },
      {
        sa: 'yathra yathra raghunaatha keerthanam thathra thathra krtham hasthakaanjalim bhaashpavaari paripoorna lochanam maaruthim namatha raakshasaanthakam',
        words: [
          { w: 'yathra yathra raghunaatha keerthanam', m: 'wherever the glory of Rama is sung' },
          { w: 'thathra thathra krtham hasthakaanjalim', m: 'there he stands with palms folded' },
          { w: 'bhaashpavaari paripoorna lochanam', m: 'his eyes brimming with tears of devotion' },
        ],
        meaning:
          'Wherever Rama’s glory is sung, there he stands with folded hands and eyes full of tears; salute that destroyer of demons.',
      },
      {
        sa: 'vitaakhilavishayeccham jaataanandaashrupulakamatyaccham sitapatidutaadyam vaataatmajamadya bhaavaye hrudyam',
        words: [
          { w: 'vitaakhilavishayeccham', m: 'free from every worldly craving' },
          { w: 'jaataanandaashrupulakam', m: 'moved to tears and thrilled with joy' },
          { w: 'sitapatidutaadyam', m: 'foremost among the messengers of Sita’s Lord' },
        ],
        meaning: 'The first jewel: I meditate on the beloved, tender form of the wind’s son, free of all craving, thrilled with devotion.',
      },
      {
        sa: 'taruunaarunamukhakamalam karunaarasapuurapuuritaapaangam sanjivanamaashaase manjulamahimaanamanjanaabhaagyam',
        words: [
          { w: 'taruunaarunamukhakamalam', m: 'lotus face glowing with the tender red of dawn' },
          { w: 'karunaarasapuurapuuritaapaangam', m: 'eyes brimming with the flow of compassion' },
          { w: 'sanjivanam', m: 'the reviver of life, bringer of the life giving herb' },
        ],
        meaning: 'The second jewel: I turn to him whose dawn lit face and compassionate glance restore life itself.',
      },
      {
        sa: 'shambaravairisharaatigamambujadala vipulalochanodaaram kambugalamaniladishtam bimbajvalitoshtamekamavalambe',
        words: [
          { w: 'ambujadala vipulalochanodaaram', m: 'with broad, generous eyes like lotus petals' },
          { w: 'kambugalam', m: 'a conch like, graceful neck' },
          { w: 'bimbajvalitoshtam', m: 'lips glowing red as the bimba fruit' },
        ],
        meaning: 'The third jewel: I take refuge in him alone, of lotus eyes, conch like neck and coral lips.',
      },
      {
        sa: 'duurikruta siitaartih prakatiikruta raamavaibhavasphuurtih daaritadashamukhakiirtih purato mama bhaatu hanumato muurtih',
        words: [
          { w: 'duurikruta siitaartih', m: 'who removed the anguish of Sita' },
          { w: 'prakatiikruta raamavaibhavasphuurtih', m: 'who revealed the glory of Rama’s power' },
          { w: 'daaritadashamukhakiirtih', m: 'who tore apart Ravana’s pride' },
        ],
        meaning: 'The fourth jewel: may the form of Hanuman, who removed Sita’s anguish and shattered Ravana’s pride, shine before me.',
      },
      {
        sa: 'vaanaranikaraadhyaksham daanavakulakumudaravikarasadrisham diinajanaavanadiiksham pavanatapah paakapunjamadraaksham',
        words: [
          { w: 'vaanaranikaraadhyaksham', m: 'chief of the monkey hosts' },
          { w: 'daanavakulakumudaravikarasadrisham', m: 'like sunlight upon the lotus of the demon clan, causing it to close and wither' },
          { w: 'diinajanaavanadiiksham', m: 'vowed to protect the humble and the poor' },
        ],
        meaning: 'The fifth jewel: I have seen him, chief of the monkey hosts, protector of the humble, ripened by the fire of austerity.',
      },
      {
        sa: 'etat pavanasutasya stotram yah pathati pancharatnaakhyam ciramiha nikhilaanbhogaanbhuktvaa shriirama bhaktibhaagbhavati',
        words: [
          { w: 'etat pavanasutasya stotram', m: 'this hymn of the son of the wind' },
          { w: 'pancharatnaakhyam', m: 'known as the five gems' },
          { w: 'shriirama bhaktibhaagbhavati', m: 'attains a share in devotion to Sri Rama' },
        ],
        meaning: 'Whoever recites this five gemmed hymn of the wind’s son shall long enjoy life and attain devotion to Sri Rama.',
      },
    ],
    overallMeaning:
      'Verses praising Hanuman as the embodiment of strength, courage and selfless devotion, culminating in the Hanuman Pancharatnam, the five gems attributed to Adi Shankaracharya.',
    context:
      'Hanuman, the devoted disciple of Rama, is invoked for protection, health, courage and clarity of mind. Philosophically he stands for the ideal of the individual self (jivaatma) in complete, joyful surrender to the higher self (paramaatma); his strength is not his own ambition but flows entirely from his devotion, which is why remembering him is said to grant strength, wisdom and fearlessness to anyone who calls on that same spirit.',
  },
  {
    id: 'guru-shloka',
    order: 6,
    title: 'Guru shloka',
    subtitle: 'Salutations to the Guru',
    category: 'Guru',
    deity: 'guru',
    length: 'short',
    lines: [
      {
        sa: 'gurur brahma gurur vishnu gurur devo maheshwaraha',
        words: [
          { w: 'gurur brahma', m: 'the guru is the creative principle, Brahma' },
          { w: 'gurur vishnu', m: 'the guru is the sustaining principle, Vishnu' },
          { w: 'gurur devo maheshwaraha', m: 'the guru is the transforming principle, Maheshwara' },
        ],
        meaning: 'The Guru is Brahma, the Guru is Vishnu, the Guru is Lord Maheshwara.',
      },
      {
        sa: 'gurur saaksaat param bhramha tasmai shree guravey namaha',
        words: [
          { w: 'gurur saaksaat', m: 'the guru, directly and truly' },
          { w: 'param bhramha', m: 'the supreme absolute itself' },
          { w: 'tasmai shree guravey namaha', m: 'salutations to that revered guru' },
        ],
        meaning: 'The Guru is verily the Supreme Absolute itself; salutations to that Guru.',
      },
      {
        sa: 'guravey sarva lokaanaam bishajey bhava rohinaam',
        words: [
          { w: 'guravey', m: 'to the guru' },
          { w: 'sarva lokaanaam bishajey', m: 'the physician of all the worlds' },
          { w: 'bhava rohinaam', m: 'for the disease of worldly existence' },
        ],
        meaning: 'Salutations to the physician who cures all beings of the disease of worldly existence.',
      },
      {
        sa: 'nidhaye sarva vidyaanaam shree dakshinaa moorthaye namaha',
        words: [
          { w: 'nidhaye sarva vidyaanaam', m: 'the very treasure house of all knowledge' },
          { w: 'shree dakshinaa moorthaye namaha', m: 'salutations to Sri Dakshinamurthy, the guru form of Shiva' },
        ],
        meaning: 'Salutations to the treasure house of all knowledge, Sri Dakshinamurthy.',
      },
    ],
    overallMeaning:
      'The Guru is honoured as the living presence of the divine trinity, the one who removes ignorance and guides the seeker toward liberation.',
    context:
      'One of the most widely chanted verses in Indian tradition. The word guru itself is often explained as gu, darkness, and ru, the one who dispels it. The verse teaches that the guru is not merely a teacher of information but the very principle of creation, sustenance and transformation acting on the seeker’s behalf, a physician for the deeper disease of mistaking the temporary for the permanent.',
  },
  {
    id: 'vishnu-sahasranama',
    order: 7,
    title: 'Sri Vishnu Sahasranamam',
    subtitle: 'The thousand names of Lord Vishnu',
    category: 'Vishnu',
    deity: 'vishnu',
    length: 'long',
    names: vishnuSahasranama,
    overallMeaning:
      'Sri Vishnu Sahasranamam is a hymn of a thousand names glorifying Lord Vishnu’s infinite attributes, drawn from the Mahabharata, traditionally taught by Bhishma to Yudhishthira at the end of the great war.',
    context:
      'Legend holds that as Bhishma lay on his bed of arrows awaiting the sacred hour to leave his body, Yudhishthira, troubled by questions of dharma, was guided by Krishna to seek Bhishma’s counsel. Bhishma, one of the most learned of all beings, offered these thousand names as the essence of that wisdom. Philosophically the text teaches that the infinite cannot be confined to any single name or form: the thousand names are not a complete definition of God, but a thousand different doorways, each opening onto the same boundless presence. Chanting them, even without grasping every meaning at once, is likened to receiving a sealed box of treasure. The key of understanding may come later; the treasure is already yours.',
  },
  {
    id: 'lakshmi-ashtottara',
    order: 8,
    title: 'Sri Lakshmi Ashtottara Shatanamavali',
    subtitle: 'The 108 names of Goddess Lakshmi',
    category: 'Lakshmi',
    deity: 'lakshmi',
    length: 'long',
    names: lakshmiAshtottara,
    overallMeaning:
      'A hymn of 108 names of Goddess Lakshmi, praising her as the giver of prosperity, auspiciousness and grace, and the remover of poverty and misfortune.',
    context:
      'Traditionally chanted for wellbeing, abundance and grace, especially on Fridays and during Lakshmi puja. The 108 names move between her cosmic form, as the earth, as nature itself, as the consort of Vishnu, and her intimate, motherly form, as the one who nourishes and comforts; together they describe prosperity not merely as wealth but as a wholeness that includes knowledge, compassion and inner contentment.',
  },
  {
    id: 'lingashtakam',
    order: 9,
    title: 'Lingashtakam',
    subtitle: 'Eight verses in praise of the Shiva linga',
    category: 'Shiva',
    deity: 'shiva',
    length: 'medium',
    lines: [
      {
        sa: 'brahma muraari suraarchita lingam nirmala bhaashita shobhitha lingam janmaja dhukha vinaashaka lingam tathpranamaami sadaashiva lingam',
        words: [
          { w: 'brahma muraari suraarchita', m: 'worshipped by Brahma, Vishnu and the celestials' },
          { w: 'nirmala bhaashita shobhitha', m: 'adorned by pure and truthful speech' },
          { w: 'janmaja dhukha vinaashaka', m: 'destroyer of the sorrow born of birth' },
        ],
        meaning: 'I bow to the linga of Sadashiva, worshipped by Brahma and Vishnu, adorned by pure speech, destroyer of the sorrow of birth.',
      },
      {
        sa: 'daevamuni pravaraarchita lingam kaama daham karunaakara lingam raavana darpa vinaasaka lingam tathpranamaami sadaashiva lingam',
        words: [
          { w: 'daevamuni pravaraarchita', m: 'worshipped by the greatest of gods and sages' },
          { w: 'kaama daham', m: 'burner of desire' },
          { w: 'raavana darpa vinaasaka', m: 'destroyer of Ravana’s arrogance' },
        ],
        meaning: 'Worshipped by the greatest sages, burner of desire, compassionate, destroyer of Ravana’s pride, I bow to Sadashiva.',
      },
      {
        sa: 'sarva sugandhi sulaepitha lingam buddhi vivardhana kaarana lingam siddha suraasura vandhitha lingam tathpranamaami sadaashiva lingam',
        words: [
          { w: 'sarva sugandhi sulaepitha', m: 'anointed with every fragrance' },
          { w: 'buddhi vivardhana kaarana', m: 'the cause of increased wisdom' },
          { w: 'siddha suraasura vandhitha', m: 'venerated by adepts, gods and demons' },
        ],
        meaning: 'Anointed with all fragrances, cause of wisdom, worshipped by siddhas, gods and demons alike, I bow to Sadashiva.',
      },
      {
        sa: 'kanaka mahaamani bhooshitha lingam phanipathi vaeshthitha shobitha lingam daksha suyajna vinaashaka lingam tathpranamaami sadaashiva lingam',
        words: [
          { w: 'kanaka mahaamani bhooshitha', m: 'adorned with gold and precious jewels' },
          { w: 'phanipathi vaeshthitha shobitha', m: 'graced by the coiled serpent king' },
          { w: 'daksha suyajna vinaashaka', m: 'who disrupted the arrogant sacrifice of Daksha' },
        ],
        meaning: 'Adorned with gold and gems, graced by the serpent king, destroyer of Daksha’s arrogant sacrifice, I bow to Sadashiva.',
      },
      {
        sa: 'daeva ganaarchita saevitha lingam bhaavair bhakhi bhiraevacha lingam dinakara koti prabhaakara lingam tathpranamaami sadaashiva lingam',
        words: [
          { w: 'daeva ganaarchita saevitha', m: 'attended and served by hosts of gods' },
          { w: 'bhaavair bhakhi bhiraevacha', m: 'worshipped with pure feeling and devotion' },
          { w: 'dinakara koti prabhaakara', m: 'radiant as ten million suns' },
        ],
        meaning: 'Served by hosts of gods, worshipped with pure devotion, radiant as ten million suns, I bow to Sadashiva.',
      },
      {
        sa: 'kunkuma chandhana laepitha lingam pankaja haara sushobhitha lingam sanchitha paapa vinaashaka lingam tathpranamaami sadaashiva lingam',
        words: [
          { w: 'kunkuma chandhana laepitha', m: 'smeared with saffron and sandal paste' },
          { w: 'pankaja haara sushobhitha', m: 'beautifully garlanded with lotuses' },
          { w: 'sanchitha paapa vinaashaka', m: 'destroyer of accumulated sin' },
        ],
        meaning: 'Smeared with saffron and sandal, garlanded with lotuses, destroyer of accumulated sin, I bow to Sadashiva.',
      },
      {
        sa: 'ashta dalopari vaeshthitha lingam sarva samudbhava kaarana lingam ahshta daridra vinaashaka lingam tathpranamaami sadaashiva lingam',
        words: [
          { w: 'ashta dalopari vaeshthitha', m: 'enthroned upon an eight petalled lotus' },
          { w: 'sarva samudbhava kaarana', m: 'the cause from which everything arises' },
          { w: 'ahshta daridra vinaashaka', m: 'destroyer of the eight forms of poverty' },
        ],
        meaning: 'Enthroned on the eight petalled lotus, the cause of all creation, destroyer of every poverty, I bow to Sadashiva.',
      },
      {
        sa: 'suraguru suravara poojitha lingam suravana pushpa sadaarchitha lingam paraath param paramaatmaka lingam tathpranamaami sadaashiva lingam',
        words: [
          { w: 'suraguru suravara poojitha', m: 'worshipped by the teacher and chief of the gods' },
          { w: 'suravana pushpa sadaarchitha', m: 'ever worshipped with celestial flowers' },
          { w: 'paraath param paramaatmaka', m: 'the supreme beyond the supreme, the very self of all' },
        ],
        meaning: 'Worshipped by the guru of the gods, adorned with celestial flowers, the highest of the high, I bow to Sadashiva.',
      },
      {
        sa: 'lingaashtakam idam punyam yah patheth shivasannidhau sivalokam avaapnothi sivaena saha modatheh',
        words: [
          { w: 'lingaashtakam idam punyam', m: 'this sacred octet on the linga' },
          { w: 'yah patheth shivasannidhau', m: 'whoever recites it in Shiva’s presence' },
          { w: 'sivalokam avaapnothi', m: 'attains the world of Shiva' },
        ],
        meaning: 'Whoever recites this sacred octet in Shiva’s presence attains his world and rejoices with him.',
      },
    ],
    overallMeaning:
      'A devotional octet glorifying the Shiva linga as the formless yet manifest symbol of Shiva’s infinite consciousness.',
    context:
      'Commonly chanted in Shiva temples and during Pradosha and Shivaratri worship. The linga is understood philosophically not as an idol but as the simplest possible symbol of the formless absolute, a reminder that the infinite can be approached through the utterly simple, without needing elaborate form.',
  },
  {
    id: 'shiva-panchaaksharam',
    order: 10,
    title: 'Shiva panchaaksharam',
    subtitle: 'In praise of the five syllabled mantra Na Ma Shi Vaa Ya',
    category: 'Shiva',
    deity: 'shiva',
    length: 'medium',
    lines: [
      {
        sa: 'naagendra haaraaya trilochanaaya bhasmaanga raagaaya mahaeswaraaya nithyaaya shudhaaya digambaraaya tasmai na kaaraaya namah shivaaya',
        words: [
          { w: 'naagendra haaraaya', m: 'wearer of the serpent king as a garland' },
          { w: 'trilochanaaya', m: 'the three eyed one' },
          { w: 'bhasmaanga raagaaya', m: 'adorned with sacred ash' },
          { w: 'nithyaaya shudhaaya digambaraaya', m: 'eternal, pure, clad in the directions themselves' },
          { w: 'na kaaraaya', m: 'to the syllable na' },
        ],
        meaning: 'Salutations to the syllable na, the form of Shiva who wears the serpent, three eyed, ash smeared, eternal and pure.',
      },
      {
        sa: 'mandaakinee salila chandana charchithaaya nandeeshwara pramatha naatha mahaeswaraaya mandaara mukhya bahu pushpa supoojithaaya tasmai ma kaaraaya namah shivaaya',
        words: [
          { w: 'mandaakinee salila chandana charchithaaya', m: 'anointed with the Ganga’s waters and sandal paste' },
          { w: 'nandeeshwara pramatha naatha', m: 'lord of Nandi and his attendant spirits' },
          { w: 'mandaara mukhya bahu pushpa supoojithaaya', m: 'worshipped with mandara and many other flowers' },
        ],
        meaning: 'Salutations to the syllable ma, the form anointed with the Ganga’s waters, lord of Nandi, worshipped with countless flowers.',
      },
      {
        sa: 'shivaaya gowri vadanaabja vrinda sooryaaya dakshaadhwara naashakaaya sri neela kanttaaya vrishabha dhwajaaya tasmai shi kaaraaya namah shivaaya',
        words: [
          { w: 'gowri vadanaabja vrinda sooryaaya', m: 'the sun that makes Gowri’s lotus face bloom' },
          { w: 'dakshaadhwara naashakaaya', m: 'destroyer of Daksha’s sacrifice' },
          { w: 'neela kanttaaya', m: 'the blue throated one' },
          { w: 'vrishabha dhwajaaya', m: 'bearing the bull on his banner' },
        ],
        meaning: 'Salutations to the syllable shi, consort of Gowri, destroyer of Daksha’s sacrifice, blue throated, bull bannered.',
      },
      {
        sa: 'vasishtta kumbhodhbhava gowthamarya muneendra daevaarchitha shaekharaaya chandraarka vaishwaanara lochanaaya tasmai vaa kaaraaya namah shivaaya',
        words: [
          { w: 'vasishtta kumbhodhbhava gowthamarya', m: 'sages Vasishtha, Agastya and Gautama' },
          { w: 'muneendra daevaarchitha shaekharaaya', m: 'crowned one worshipped by great sages and gods' },
          { w: 'chandraarka vaishwaanara lochanaaya', m: 'whose eyes are the moon, sun and fire' },
        ],
        meaning: 'Salutations to the syllable vaa, worshipped by great sages, whose three eyes are the moon, sun and fire.',
      },
      {
        sa: 'yaksha swaroopaaya jataa dharaaya pinaaka hasthaaya sanaathanaaya divyaaya devaaya digambaraaya tasmai ya kaaraaya namah shivaaya',
        words: [
          { w: 'yaksha swaroopaaya', m: 'of the form of a yaksha' },
          { w: 'jataa dharaaya', m: 'wearer of matted locks' },
          { w: 'pinaaka hasthaaya', m: 'holder of the Pinaka bow' },
          { w: 'sanaathanaaya divyaaya', m: 'eternal and divine' },
        ],
        meaning: 'Salutations to the syllable ya, wearer of matted locks, holder of the Pinaka bow, eternal and divine.',
      },
      {
        sa: 'panchaaksharam idham punyam yah pattheth shiva sannidhou shivalokam avaapnothi sivaena saha modatheh',
        words: [
          { w: 'panchaaksharam idham punyam', m: 'this sacred five syllabled hymn' },
          { w: 'yah pattheth shiva sannidhou', m: 'whoever recites it in Shiva’s presence' },
        ],
        meaning: 'Whoever recites this five syllabled hymn in Shiva’s presence attains his world.',
      },
    ],
    overallMeaning:
      'A hymn built around the five syllable mantra Namah Shivaaya, with each verse devoted to one syllable.',
    context:
      'A staple of daily Shiva worship. Each of the five syllables, na, ma, shi, vaa, ya, is traditionally associated with one of the five elements, earth, water, fire, air and space, so the mantra is understood as an invocation of the entire manifest world as a form of Shiva, dissolving the sense of separation between the worshipper and the universe.',
  },
  {
    id: 'annapurna-ashtakam',
    order: 11,
    title: 'Annapurna ashtakam',
    subtitle: 'Prayer to Goddess Annapurna, giver of nourishment',
    category: 'Annapurna',
    deity: 'annapurna',
    length: 'medium',
    lines: [
      {
        sa: 'nityaananda karee varaabhaya karee saundaryaratnaakaree nirdhootaakhila ghora paavana karee prathyaksha maaheshwaree',
        words: [
          { w: 'nityaananda karee', m: 'ever giving bliss' },
          { w: 'varaabhaya karee', m: 'granter of boons and fearlessness' },
          { w: 'saundaryaratnaakaree', m: 'a mine of the jewels of beauty' },
          { w: 'nirdhootaakhila ghora paavana karee', m: 'purifier who shakes off all terror' },
        ],
        meaning: 'O ever blissful one, granter of boons and fearlessness, mine of beauty, purifier of all terror, visible form of Maheshwara.',
      },
      {
        sa: 'praaleyaachala vamsha paavana karee kaashee puraadheeshwaree bhikshaam dehi krupaavalambana karee maathaannapoorneshwaree',
        words: [
          { w: 'praaleyaachala vamsha paavana karee', m: 'purifier of the Himalayan lineage' },
          { w: 'kaashee puraadheeshwaree', m: 'queen of the city of Kashi' },
          { w: 'bhikshaam dehi', m: 'grant me alms' },
          { w: 'krupaavalambana karee', m: 'O compassionate sustainer' },
        ],
        meaning: 'Purifier of the Himalayan lineage, queen of Kashi, grant me alms, O compassionate sustainer, mother Annapurna.',
      },
      {
        sa: 'naanaaratna vichitra bhooshanakaree hemaambaraadambaree muktaahaara vilambamaana vilasad vakshoja kumbhaantaree',
        words: [
          { w: 'naanaaratna vichitra bhooshanakaree', m: 'adorned with countless wondrous jewels' },
          { w: 'hemaambaraadambaree', m: 'draped in resplendent golden garments' },
          { w: 'muktaahaara vilambamaana', m: 'hung with a flowing pearl garland' },
        ],
        meaning: 'Adorned with wondrous jewels, draped in gold, wearing a flowing pearl garland, queen of Kashi.',
      },
      {
        sa: 'kaashmeeraaguru vaasithaanga ruchiraa kaashee puraadheeshwaree bhikshaam dehi krupaavalambana karee maathaannapoorneshwaree',
        words: [
          { w: 'kaashmeeraaguru vaasithaanga ruchiraa', m: 'radiant, scented with saffron and agarwood' },
        ],
        meaning: 'Radiant and scented with saffron, grant me alms, O compassionate mother Annapurna.',
      },
      {
        sa: 'yoganandakaree ripukshayakaree dharmaarthanishthaakaree chandraarkaanalabhaasamaana laharee trailokyarakshaakaree',
        words: [
          { w: 'yoganandakaree', m: 'giver of the bliss of yoga' },
          { w: 'ripukshayakaree', m: 'destroyer of inner enemies' },
          { w: 'dharmaarthanishthaakaree', m: 'establisher of righteousness' },
          { w: 'trailokyarakshaakaree', m: 'protector of the three worlds' },
        ],
        meaning: 'Giver of the bliss of yoga, destroyer of inner enemies, establisher of righteousness, protector of the three worlds.',
      },
      {
        sa: 'sarvaishwarya samasta vaanchitakaree kaashee puraadheeshwaree bhikshaam dehi krupaavalambana karee maathaannapoorneshwaree',
        words: [
          { w: 'sarvaishwarya samasta vaanchitakaree', m: 'fulfiller of every wish and every prosperity' },
        ],
        meaning: 'Fulfiller of every wish and prosperity, grant me alms, O compassionate mother Annapurna.',
      },
      {
        sa: 'annapoorne sadaapoorne shankaraprana vallabhe gnyaana vairaagya sidhyartham bhikshaam dehi cha paarvati',
        words: [
          { w: 'annapoorne sadaapoorne', m: 'O ever full Annapurna' },
          { w: 'shankaraprana vallabhe', m: 'beloved of the life of Shankara' },
          { w: 'gnyaana vairaagya sidhyartham', m: 'for the attainment of knowledge and dispassion' },
        ],
        meaning: 'O ever full Annapurna, beloved of Shankara, grant me alms for the attainment of knowledge and dispassion, O Parvati.',
      },
      {
        sa: 'maataa cha paarvatee devee pitaa devo maheshwarah baandhavaah shivabhaktaashcha swadesho bhuvanatrayam',
        words: [
          { w: 'maataa cha paarvatee devee', m: 'my mother is goddess Parvati' },
          { w: 'pitaa devo maheshwarah', m: 'my father is Lord Maheshwara' },
          { w: 'baandhavaah shivabhaktaashcha', m: 'devotees of Shiva are my kin' },
          { w: 'swadesho bhuvanatrayam', m: 'and the three worlds are my home' },
        ],
        meaning: 'My mother is Parvati, my father is Maheshwara; devotees of Shiva are my kin, and the three worlds are my home.',
      },
    ],
    overallMeaning:
      'A plea both for sustenance and for spiritual wisdom, addressed to Annapurna, the goddess of food and nourishment.',
    context:
      'Annapurna is worshipped particularly in Varanasi, and this ashtakam asks not just for food but for the deeper nourishment of knowledge and detachment. Philosophically it links the most basic bodily need, hunger, with the highest spiritual need, freedom, suggesting that true nourishment is never only material.',
  },
  {
    id: 'shanti-mantras',
    order: 12,
    title: 'Shanti mantras',
    subtitle: 'Concluding peace invocations from the Upanishads',
    category: 'Shanti mantras',
    deity: 'shanti',
    length: 'medium',
    lines: [
      {
        sa: 'asato maa sat gamaya tamasor maa jyotir gamaya mrityor maa amritam gamaya om shanthi shanthi shanthi',
        words: [
          { w: 'asato maa sat gamaya', m: 'lead me from the unreal to the real' },
          { w: 'tamasor maa jyotir gamaya', m: 'lead me from darkness to light' },
          { w: 'mrityor maa amritam gamaya', m: 'lead me from death to immortality' },
        ],
        meaning: 'Lead me from the unreal to the real, from darkness to light, from death to immortality.',
      },
      {
        sa: 'om saha naavavathu saha nau bhunakthu saha veeryam karavaavahai tejasvi naavadheethamasthu maa vidvishaavahai om shantih shantih shantih',
        words: [
          { w: 'saha naavavathu', m: 'may we be protected together' },
          { w: 'saha nau bhunakthu', m: 'may we be nourished together' },
          { w: 'saha veeryam karavaavahai', m: 'may we work together with vigour' },
          { w: 'maa vidvishaavahai', m: 'may we never hate one another' },
        ],
        meaning: 'May we be protected and nourished together, may we work with vigour, may our study be brilliant, may we never hate.',
      },
      {
        sa: 'om sham no mitrah sham varunah sham no bhavatvaryamaa sham na indro brihaspatih sham no vishnururukramah',
        words: [
          { w: 'sham no mitrah sham varunah', m: 'may Mitra and Varuna be auspicious to us' },
          { w: 'sham na indro brihaspatih', m: 'may Indra and Brihaspati be auspicious to us' },
          { w: 'sham no vishnururukramah', m: 'may the wide striding Vishnu be auspicious to us' },
        ],
        meaning: 'May Mitra, Varuna, Indra, Brihaspati and the wide striding Vishnu all be auspicious to us.',
      },
      {
        sa: 'rtham vadishyaami sathyam vadishyaami tanmaamavathu tadvakthaaramavathu avathu maam avathu vakthaaram om shantih shantih shantih',
        words: [
          { w: 'rtham vadishyaami', m: 'I shall speak what is right' },
          { w: 'sathyam vadishyaami', m: 'I shall speak the truth' },
          { w: 'tanmaamavathu tadvakthaaramavathu', m: 'may that protect me, and protect the speaker' },
        ],
        meaning: 'I shall speak what is right, I shall speak the truth; may that protect me and protect the one who speaks.',
      },
      {
        sa: 'sarvaeshaam swasthir bhavathu sarvaeshaam shaanthir bhavathu sarvaeshaam poornam bhavathu sarvaeshaam mangalam bhavathu',
        words: [
          { w: 'sarvaeshaam swasthir bhavathu', m: 'may wellbeing come to all' },
          { w: 'sarvaeshaam shaanthir bhavathu', m: 'may peace come to all' },
          { w: 'sarvaeshaam poornam bhavathu', m: 'may wholeness come to all' },
          { w: 'sarvaeshaam mangalam bhavathu', m: 'may auspiciousness come to all' },
        ],
        meaning: 'May all beings everywhere have wellbeing, peace, wholeness and auspiciousness.',
      },
      {
        sa: 'sarvaepi sukhinas santhu sarvae santhu niraamayaah sarvae bhadraani pashyanthu maa kaschith duhkha bhaagbhavaeth',
        words: [
          { w: 'sarvaepi sukhinas santhu', m: 'may all be happy' },
          { w: 'sarvae santhu niraamayaah', m: 'may all be free from illness' },
          { w: 'sarvae bhadraani pashyanthu', m: 'may all see what is good' },
          { w: 'maa kaschith duhkha bhaagbhavaeth', m: 'may none suffer' },
        ],
        meaning: 'May all be happy, free from illness, may all see what is good, may none suffer.',
      },
      {
        sa: 'om dyouh shaanthih anthariksha shaanthih pruthivi shaanthih aapah shaanthih oshadhayah shaanthih vanaspathayah shaanthih',
        words: [
          { w: 'dyouh shaanthih', m: 'peace in the sky' },
          { w: 'anthariksha shaanthih', m: 'peace in the atmosphere' },
          { w: 'pruthivi shaanthih aapah shaanthih', m: 'peace in the earth and the waters' },
          { w: 'oshadhayah shaanthih vanaspathayah shaanthih', m: 'peace in the herbs and the plants' },
        ],
        meaning: 'Peace in the sky, the atmosphere, the earth, the waters, the herbs and the plants.',
      },
      {
        sa: 'vishwae daevaah shaanthih sarvae devaah shaanthih brahmah shaanthih sarvam shaanthih shanthireva shanthih saa maa shaanthiraedhi',
        words: [
          { w: 'vishwae daevaah shaanthih', m: 'peace among all the celestial beings' },
          { w: 'brahmah shaanthih sarvam shaanthih', m: 'peace in the absolute, peace in everything' },
          { w: 'shanthireva shanthih', m: 'may peace itself be peaceful' },
        ],
        meaning: 'Peace among all beings, peace in the absolute, peace in everything, may peace itself be peaceful, may that peace come to me.',
      },
      {
        sa: 'om poornamadah poornamidam poornaath poornamudachyathe poornasya poornamaadaya poornamevaavashishyathe',
        words: [
          { w: 'poornamadah poornamidam', m: 'that is whole, this is whole' },
          { w: 'poornaath poornamudachyathe', m: 'from the whole, wholeness arises' },
          { w: 'poornamevaavashishyathe', m: 'the whole alone remains' },
        ],
        meaning: 'That is whole, this is whole; from the whole, the whole arises; taking wholeness from wholeness, wholeness alone remains.',
      },
      {
        sa: 'yo devah savitaasmaakam dhiyo dharmaadi gocharaah prerayeth tasya yadbhargah tadvarenyam upaasmahe',
        words: [
          { w: 'yo devah savitaa', m: 'that radiant divine sun' },
          { w: 'dhiyo dharmaadi gocharaah prerayeth', m: 'who inspires our intellect toward right living' },
          { w: 'tadvarenyam upaasmahe', m: 'we meditate on that most excellent light' },
        ],
        meaning: 'The Smaartha Gayatri: we meditate on the radiant one who inspires our intellect toward righteous living.',
      },
      {
        sa: 'tatsavithur vrineemahe vayam devasya bhojanam shreshthagm sarva saadhanam thuram bhagasya dheemahe',
        words: [
          { w: 'tatsavithur vrineemahe', m: 'we choose that radiance of the divine sun' },
          { w: 'shreshthagm sarva saadhanam', m: 'the best of all means' },
        ],
        meaning: 'We choose the radiance of the divine sun, the best of all means, source of every blessing, on which we meditate.',
      },
      {
        sa: 'harih om',
        words: [{ w: 'harih om', m: 'the closing invocation, dispeller of sorrow, the sound of the absolute' }],
        meaning: 'Harih Om, closing the paarayanam.',
      },
    ],
    overallMeaning:
      'Closing invocations drawn from the Upanishads and the Rig Veda, chanted to restore peace within oneself, between people, and with all of nature.',
    context:
      'These mantras form the traditional close of study or ritual. Their philosophical arc moves outward in ever widening circles: first peace within the individual, then between people working and studying together, then across the whole of nature, sky, earth, water, plants, and finally a recognition that the individual and the infinite are, in essence, the same undivided wholeness, poornam.',
  },
]

export default shlokas
