// The finished stories. One record for each story. Add new stories at the end, in number order.
// id = the story number in the index. img = picture file. h = picture height at width 1200.
window.STORIES = [
 {
  id: 1, img: "img/01.jpg", h: 892,
  pics: [
   { img: "img/01a.jpg", h: 900, from: 0, alt: `Bright golden light shines into a dark sky over deep dark water, with no people and no animals.` },
   { img: "img/01.jpg", h: 892, from: 1, alt: `Lions, elephants, giraffes, birds, fish and a line of ants by a blue lake, under the sun and the moon.` },
   { img: "img/01b.jpg", h: 900, from: 2, alt: `The first man and the first woman smile in wonder in a garden with birds and deer near them, in clothes of green leaves.` }
  ],
  alt: "Lions, elephants, giraffes, birds, fish and a line of ants by a blue lake, under the sun and the moon.",
  en: {
   title: "God makes the world in six days",
   text: [
    "Long, long ago, there was nothing at all. Then God said, \"Let there be light!\" And there was light.",
    "God made the sky and the sea. He made the trees, the birds and the big fish. He made the lions and the tiny ants.",
    "Last of all, God made people. God looked at it all and said, \"It is very good.\""
   ],
   ask: "What is your favourite thing that God made?",
   teach: "God made everything, and everything He made is good, including you."
  },
  sw: {
   title: "Mungu aumba ulimwengu kwa siku sita",
   text: [
    "Zamani sana, hapakuwa na kitu chochote. Kisha Mungu akasema, \"Iwe nuru!\" Ikawa nuru.",
    "Mungu akaumba anga na bahari. Akaumba miti, ndege na samaki wakubwa. Akaumba simba na sisimizi wadogo.",
    "Mwisho kabisa, Mungu akaumba watu. Mungu akaona kila kitu, akasema, \"Ni chema sana.\""
   ],
   ask: "Kati ya vitu ambavyo Mungu aliumba, unapenda kipi zaidi?",
   teach: "Mungu aliumba kila kitu, na kila alichokiumba ni chema, pamoja na wewe."
  },
  ar: {
   title: `اللهُ يَخْلُقُ الْعَالَمَ فِي سِتَّةِ أَيَّامٍ`,
   text: [
    `قَدِيمًا جِدًّا، لَمْ يَكُنْ هُنَاكَ شَيْءٌ. ثُمَّ قَالَ اللهُ: «لِيَكُنْ نُورٌ!» فَكَانَ نُورٌ.`,
    `خَلَقَ اللهُ السَّمَاءَ وَالْبَحْرَ. وَخَلَقَ الْأَشْجَارَ وَالطُّيُورَ وَالْأَسْمَاكَ الْكَبِيرَةَ. وَخَلَقَ الْأُسُودَ وَالنَّمْلَ الصَّغِيرَ.`,
    `وَفِي النِّهَايَةِ، خَلَقَ اللهُ النَّاسَ. نَظَرَ اللهُ إِلَى كُلِّ شَيْءٍ وَقَالَ: «هَذَا حَسَنٌ جِدًّا.»`
   ],
   ask: `مَا أَحَبُّ شَيْءٍ إِلَيْكَ مِمَّا خَلَقَهُ اللهُ؟`,
   teach: `اللهُ خَلَقَ كُلَّ شَيْءٍ، وَكُلُّ مَا خَلَقَهُ حَسَنٌ، وَأَنْتَ أَيْضًا.`
  }
 },
 {
  id: 2, img: "img/02.jpg", h: 892,
  pics: [
   { img: "img/02a.jpg", h: 900, from: 0, alt: `A wide new world seen from a hill, with green trees, a blue sea, a clear sky and many calm animals.` },
   { img: "img/02.jpg", h: 892, from: 1, alt: `A boy and a girl sit on the grass at sunset. A lion and a lamb sleep next to them.` },
   { img: "img/02b.jpg", h: 900, from: 2, alt: `Deer, rabbits, birds and an elephant rest by a quiet river in warm evening light, with no people.` }
  ],
  alt: "A boy and a girl sit on the grass at sunset. A lion and a lamb sleep next to them.",
  en: {
   title: "God rests on the seventh day",
   text: [
    "In six days God made everything. The sky was finished. The land and the sea were finished. All the animals and the people were there.",
    "On the seventh day, God rested. He was not tired. His work was done, and it was very good.",
    "God blessed the seventh day. He made it a special day, a holy day. It is a day to stop, to rest, and to enjoy all that God made."
   ],
   ask: "What do you like to do on a day of rest?",
   teach: "God gives us time to work and time to rest. Rest is a good gift from Him."
  },
  sw: {
   title: "Mungu apumzika siku ya saba",
   text: [
    "Kwa siku sita Mungu aliumba kila kitu. Anga lilikamilika. Nchi na bahari vilikamilika. Wanyama wote na watu walikuwepo.",
    "Siku ya saba, Mungu alipumzika. Hakuwa amechoka. Kazi yake ilikuwa imekamilika, nayo ilikuwa njema sana.",
    "Mungu akaibariki siku ya saba. Akaifanya kuwa siku ya pekee, siku takatifu. Ni siku ya kuacha kazi, kupumzika, na kufurahia vyote ambavyo Mungu aliumba."
   ],
   ask: "Unapenda kufanya nini siku ya kupumzika?",
   teach: "Mungu anatupa wakati wa kufanya kazi na wakati wa kupumzika. Pumziko ni zawadi njema kutoka kwake."
  },
  ar: {
   title: `اللهُ يَسْتَرِيحُ فِي الْيَوْمِ السَّابِعِ`,
   text: [
    `فِي سِتَّةِ أَيَّامٍ خَلَقَ اللهُ كُلَّ شَيْءٍ. اِكْتَمَلَتِ السَّمَاءُ. وَاكْتَمَلَتِ الْأَرْضُ وَالْبَحْرُ. وَكَانَتْ هُنَاكَ كُلُّ الْحَيَوَانَاتِ وَالنَّاسُ.`,
    `فِي الْيَوْمِ السَّابِعِ، اِسْتَرَاحَ اللهُ. لَمْ يَكُنْ مُتْعَبًا. كَانَ عَمَلُهُ قَدِ اكْتَمَلَ، وَكَانَ حَسَنًا جِدًّا.`,
    `بَارَكَ اللهُ الْيَوْمَ السَّابِعَ. وَجَعَلَهُ يَوْمًا خَاصًّا، يَوْمًا مُقَدَّسًا. إِنَّهُ يَوْمٌ نَتَوَقَّفُ فِيهِ، وَنَسْتَرِيحُ، وَنَفْرَحُ بِكُلِّ مَا خَلَقَهُ اللهُ.`
   ],
   ask: `مَاذَا تُحِبُّ أَنْ تَفْعَلَ فِي يَوْمِ الرَّاحَةِ؟`,
   teach: `اللهُ يُعْطِينَا وَقْتًا لِلْعَمَلِ وَوَقْتًا لِلرَّاحَةِ. الرَّاحَةُ هَدِيَّةٌ جَمِيلَةٌ مِنْهُ.`
  }
 },
 {
  id: 3, img: "img/03.jpg", h: 892,
  pics: [
   { img: "img/03a.jpg", h: 900, from: 0, alt: `A young man with dark curly hair wakes up among tall green plants and takes his first breath in golden light.` },
   { img: "img/03.jpg", h: 892, from: 1, alt: `Adam pours water from a clay jug onto flowers next to a river, under trees full of fruit.` },
   { img: "img/03b.jpg", h: 900, from: 2, alt: `A big beautiful tree with shining fruit stands alone in the middle of a garden, and Adam, in clothes of green leaves, looks at it.` }
  ],
  alt: "Adam pours water from a clay jug onto flowers next to a river, under trees full of fruit.",
  en: {
   title: "Adam in the Garden of Eden",
   text: [
    "God took dust from the ground and made a man. God breathed life into him, and the man began to live. His name was Adam.",
    "God planted a beautiful garden called Eden. A river ran through it. The trees were full of good fruit. God put Adam in the garden to work in it and to take care of it.",
    "God said, \"You may eat from every tree. But do not eat from the tree of the knowledge of good and evil. If you eat from it, you will die.\""
   ],
   ask: "How can you take care of the things that God made?",
   teach: "God gives us good things and good work to do. His rules keep us safe."
  },
  sw: {
   title: "Adamu katika Bustani ya Edeni",
   text: [
    "Mungu alichukua mavumbi ya ardhi, akamfanya mtu. Mungu akampulizia pumzi ya uhai, naye mtu akawa hai. Jina lake lilikuwa Adamu.",
    "Mungu akapanda bustani nzuri iliyoitwa Edeni. Mto ulipita katikati yake. Miti ilijaa matunda mazuri. Mungu akamweka Adamu bustanini ili ailime na kuitunza.",
    "Mungu akasema, \"Unaweza kula matunda ya kila mti. Lakini usile matunda ya mti wa ujuzi wa mema na mabaya. Ukiyala, utakufa.\""
   ],
   ask: "Unawezaje kutunza vitu ambavyo Mungu aliumba?",
   teach: "Mungu anatupa vitu vyema na kazi njema ya kufanya. Maagizo yake yanatulinda."
  },
  ar: {
   title: `آدَمُ فِي جَنَّةِ عَدْنٍ`,
   text: [
    `أَخَذَ اللهُ تُرَابًا مِنَ الْأَرْضِ وَصَنَعَ إِنْسَانًا. نَفَخَ اللهُ فِيهِ نَسَمَةَ حَيَاةٍ، فَصَارَ الْإِنْسَانُ حَيًّا. كَانَ اسْمُهُ آدَمَ.`,
    `غَرَسَ اللهُ جَنَّةً جَمِيلَةً اسْمُهَا عَدْنٌ. كَانَ فِيهَا نَهْرٌ يَجْرِي. وَكَانَتِ الْأَشْجَارُ مَلِيئَةً بِالثِّمَارِ الطَّيِّبَةِ. وَضَعَ اللهُ آدَمَ فِي الْجَنَّةِ لِيَعْمَلَ فِيهَا وَيَعْتَنِيَ بِهَا.`,
    `قَالَ اللهُ: «كُلْ مِنْ كُلِّ الْأَشْجَارِ. لَكِنْ لَا تَأْكُلْ مِنْ شَجَرَةِ مَعْرِفَةِ الْخَيْرِ وَالشَّرِّ. إِنْ أَكَلْتَ مِنْهَا، تَمُوتُ.»`
   ],
   ask: `كَيْفَ تَعْتَنِي بِالْأَشْيَاءِ الَّتِي خَلَقَهَا اللهُ؟`,
   teach: `اللهُ يُعْطِينَا أَشْيَاءَ طَيِّبَةً وَعَمَلًا طَيِّبًا. وَصَايَاهُ تَحْفَظُنَا سَالِمِينَ.`
  }
 },
 {
  id: 4, img: "img/04.jpg", h: 897,
  pics: [
   { img: "img/04a.jpg", h: 900, from: 0, alt: `Adam, in clothes of green leaves, sits on the grass and points happily at a line of animals, and a lion, a giraffe, a zebra and birds come to him.` },
   { img: "img/04b.jpg", h: 900, from: 2, alt: `Adam sleeps deeply on soft grass among flowers, and warm golden light shines over him.` },
   { img: "img/04.jpg", h: 897, from: 3, alt: `Adam and Eve hold hands and smile. A lion, a rabbit, an elephant and a giraffe stand around them.` }
  ],
  alt: "Adam and Eve hold hands and smile. A lion, a rabbit, an elephant and a giraffe stand around them.",
  en: {
   title: "God makes Eve",
   text: [
    "God said, \"It is not good for the man to be alone. I will make a helper who is right for him.\"",
    "God brought all the animals and birds to Adam. Adam gave each one a name. But no animal was the right helper for him.",
    "So God made Adam fall into a deep sleep. God took one of his ribs and made a woman. He brought her to Adam.",
    "Adam was very happy. \"She is part of me!\" he said. Adam and his wife lived together in the garden."
   ],
   ask: "Who are the people that God gave you to love?",
   teach: "God made us to live with other people. Family is His gift."
  },
  sw: {
   title: "Mungu amuumba Hawa",
   text: [
    "Mungu akasema, \"Si vema mtu huyu awe peke yake. Nitamfanyia msaidizi anayemfaa.\"",
    "Mungu akawaleta wanyama wote na ndege kwa Adamu. Adamu akampa kila mmoja jina. Lakini hakuna mnyama aliyekuwa msaidizi wa kumfaa.",
    "Basi Mungu akamletea Adamu usingizi mzito. Mungu akachukua ubavu wake mmoja, akamfanya mwanamke. Akamleta kwa Adamu.",
    "Adamu akafurahi sana. Akasema, \"Huyu ni sehemu yangu!\" Adamu na mke wake wakaishi pamoja bustanini."
   ],
   ask: "Ni watu gani ambao Mungu amekupa uwapende?",
   teach: "Mungu alituumba tuishi pamoja na watu wengine. Familia ni zawadi yake."
  },
  ar: {
   title: `اللهُ يَخْلُقُ حَوَّاءَ`,
   text: [
    `قَالَ اللهُ: «لَيْسَ جَيِّدًا أَنْ يَكُونَ الْإِنْسَانُ وَحْدَهُ. سَأَصْنَعُ لَهُ مُعِينًا يُنَاسِبُهُ.»`,
    `أَحْضَرَ اللهُ كُلَّ الْحَيَوَانَاتِ وَالطُّيُورِ إِلَى آدَمَ. أَعْطَى آدَمُ كُلَّ وَاحِدٍ مِنْهَا اسْمًا. لَكِنْ لَمْ يَكُنْ أَيُّ حَيَوَانٍ مُعِينًا يُنَاسِبُهُ.`,
    `فَجَعَلَ اللهُ آدَمَ يَنَامُ نَوْمًا عَمِيقًا. أَخَذَ اللهُ ضِلْعًا مِنْ أَضْلَاعِهِ وَصَنَعَ امْرَأَةً. ثُمَّ أَحْضَرَهَا إِلَى آدَمَ.`,
    `فَرِحَ آدَمُ جِدًّا. وَقَالَ: «هِيَ جُزْءٌ مِنِّي!» وَعَاشَ آدَمُ وَزَوْجَتُهُ مَعًا فِي الْجَنَّةِ.`
   ],
   ask: `مَنْ هُمُ النَّاسُ الَّذِينَ أَعْطَاكَ اللهُ إِيَّاهُمْ لِتُحِبَّهُمْ؟`,
   teach: `اللهُ خَلَقَنَا لِنَعِيشَ مَعَ النَّاسِ. الْعَائِلَةُ هَدِيَّةٌ مِنْهُ.`
  }
 },
 {
  id: 5, img: "img/05.jpg", h: 897,
  pics: [
   { img: "img/05a.jpg", h: 900, from: 0, alt: `A green snake on a branch talks to Eve, who listens with a worried face.` },
   { img: "img/05.jpg", h: 897, from: 3, alt: `Adam and Eve stand under a fruit tree. Eve holds a red fruit. A green snake looks down from a branch.` },
   { img: "img/05b.jpg", h: 900, from: 4, alt: `Adam and Eve, in clothes of big fig leaves, look at the ground and feel ashamed, and a half-eaten red fruit lies on the grass.` }
  ],
  alt: "Adam and Eve stand under a fruit tree. Eve holds a red fruit. A green snake looks down from a branch.",
  en: {
   title: "The snake and the fruit",
   text: [
    "The snake was more cunning than all the other animals. It asked the woman, \"Did God really say that you must not eat from any tree?\"",
    "The woman said, \"We may eat the fruit. But God said we must not eat from the tree in the middle of the garden, or we will die.\"",
    "\"You will not die,\" said the snake. \"You will be like God.\"",
    "The fruit looked good. The woman took some and ate it. She gave some to Adam, and he ate it too.",
    "At once they knew that they had done wrong. They felt ashamed, and they made clothes from fig leaves."
   ],
   ask: "What can you do when someone tells you to disobey?",
   teach: "God's word is true. When we do not listen to God, things go wrong."
  },
  sw: {
   title: "Nyoka na tunda",
   text: [
    "Nyoka alikuwa mjanja kuliko wanyama wengine wote. Akamwuliza mwanamke, \"Je, ni kweli Mungu alisema msile matunda ya mti wowote?\"",
    "Mwanamke akajibu, \"Tunaweza kula matunda. Lakini Mungu alisema tusile matunda ya mti ulio katikati ya bustani, la sivyo tutakufa.\"",
    "Nyoka akasema, \"Hamtakufa. Mtakuwa kama Mungu.\"",
    "Tunda lilionekana zuri. Mwanamke akachuma, akala. Akampa Adamu, naye akala.",
    "Mara moja wakajua kwamba wamekosea. Wakaona aibu, wakajishonea mavazi ya majani ya mtini."
   ],
   ask: "Unaweza kufanya nini mtu akikuambia usitii?",
   teach: "Neno la Mungu ni kweli. Tusipomsikiliza Mungu, mambo huharibika."
  },
  ar: {
   title: `الْحَيَّةُ وَالثَّمَرَةُ`,
   text: [
    `كَانَتِ الْحَيَّةُ أَمْكَرَ مِنْ كُلِّ الْحَيَوَانَاتِ. سَأَلَتِ الْمَرْأَةَ: «هَلْ قَالَ اللهُ حَقًّا: لَا تَأْكُلَا مِنْ أَيِّ شَجَرَةٍ؟»`,
    `قَالَتِ الْمَرْأَةُ: «نَأْكُلُ مِنَ الثِّمَارِ. لَكِنَّ اللهَ قَالَ: لَا تَأْكُلَا مِنَ الشَّجَرَةِ الَّتِي فِي وَسَطِ الْجَنَّةِ، لِكَيْ لَا تَمُوتَا.»`,
    `قَالَتِ الْحَيَّةُ: «لَنْ تَمُوتَا. سَتَكُونَانِ مِثْلَ اللهِ.»`,
    `كَانَتِ الثَّمَرَةُ تَبْدُو طَيِّبَةً. أَخَذَتِ الْمَرْأَةُ مِنْهَا وَأَكَلَتْ. وَأَعْطَتْ آدَمَ، فَأَكَلَ هُوَ أَيْضًا.`,
    `وَفِي الْحَالِ عَرَفَا أَنَّهُمَا أَخْطَآ. شَعَرَا بِالْخَجَلِ، وَصَنَعَا ثِيَابًا مِنْ وَرَقِ التِّينِ.`
   ],
   ask: `مَاذَا تَفْعَلُ إِذَا طَلَبَ مِنْكَ أَحَدٌ أَلَّا تُطِيعَ؟`,
   teach: `كَلَامُ اللهِ حَقٌّ. عِنْدَمَا لَا نَسْمَعُ لِلهِ، تَسُوءُ الْأُمُورُ.`
  }
 },
 {
  id: 6, img: "img/06.jpg", h: 897,
  pics: [
   { img: "img/06a.jpg", h: 900, from: 0, alt: `Adam and Eve, in clothes of big fig leaves, hide behind trees in the evening and look afraid, and golden light shines through the garden.` },
   { img: "img/06b.jpg", h: 900, from: 2, alt: `Adam and Eve, in clothes of big fig leaves, kneel and listen in golden light, and a green snake slides away through the dust.` },
   { img: "img/06.jpg", h: 897, from: 3, alt: `Adam and Eve, sad and in clothes of skin, walk out of the garden hand in hand. An angel with a sword of fire stands at the gate.` }
  ],
  alt: "Adam and Eve, sad and in clothes of skin, walk out of the garden hand in hand. An angel with a sword of fire stands at the gate.",
  en: {
   title: "God's first promise; leaving Eden",
   text: [
    "In the evening, God walked in the garden. Adam and his wife hid among the trees. God called, \"Where are you?\"",
    "Adam said, \"I was afraid, so I hid.\" Adam blamed the woman. The woman blamed the snake.",
    "God told them that life would now be hard, with pain and hard work. But God also made a promise. One day a child of the woman would crush the snake's head.",
    "Adam named his wife Eve. God made clothes of skin for them, because He still loved them. Then God sent them out of the garden. Angels with a sword of fire guarded the way back."
   ],
   ask: "When you do something wrong, who can you tell?",
   teach: "Sin separates us from God. But God still loves us, and He promised to send a Saviour."
  },
  sw: {
   title: "Ahadi ya kwanza ya Mungu; kutoka Edeni",
   text: [
    "Jioni, Mungu alitembea bustanini. Adamu na mke wake wakajificha katikati ya miti. Mungu akaita, \"Uko wapi?\"",
    "Adamu akasema, \"Niliogopa, nikajificha.\" Adamu akamlaumu mwanamke. Mwanamke akamlaumu nyoka.",
    "Mungu akawaambia kwamba sasa maisha yatakuwa magumu, yenye maumivu na kazi ngumu. Lakini Mungu alitoa ahadi pia. Siku moja mtoto wa mwanamke atakiponda kichwa cha nyoka.",
    "Adamu akamwita mke wake Hawa. Mungu akawatengenezea mavazi ya ngozi, kwa sababu bado aliwapenda. Kisha Mungu akawatoa bustanini. Malaika wenye upanga wa moto wakalinda njia ya kurudi."
   ],
   ask: "Unapofanya kosa, unaweza kumwambia nani?",
   teach: "Dhambi hututenga na Mungu. Lakini Mungu bado anatupenda, naye aliahidi kumtuma Mwokozi."
  },
  ar: {
   title: `وَعْدُ اللهِ الْأَوَّلُ وَالْخُرُوجُ مِنْ عَدْنٍ`,
   text: [
    `فِي الْمَسَاءِ، مَشَى اللهُ فِي الْجَنَّةِ. اِخْتَبَأَ آدَمُ وَزَوْجَتُهُ بَيْنَ الْأَشْجَارِ. نَادَى اللهُ: «أَيْنَ أَنْتَ؟»`,
    `قَالَ آدَمُ: «خِفْتُ، فَاخْتَبَأْتُ.» لَامَ آدَمُ الْمَرْأَةَ. وَلَامَتِ الْمَرْأَةُ الْحَيَّةَ.`,
    `قَالَ لَهُمَا اللهُ إِنَّ الْحَيَاةَ سَتَكُونُ صَعْبَةً الْآنَ، فِيهَا أَلَمٌ وَتَعَبٌ. لَكِنَّ اللهَ أَعْطَى وَعْدًا أَيْضًا. فِي يَوْمٍ مِنَ الْأَيَّامِ، سَيَسْحَقُ ابْنُ الْمَرْأَةِ رَأْسَ الْحَيَّةِ.`,
    `سَمَّى آدَمُ زَوْجَتَهُ حَوَّاءَ. وَصَنَعَ اللهُ لَهُمَا ثِيَابًا مِنْ جِلْدٍ، لِأَنَّهُ كَانَ لَا يَزَالُ يُحِبُّهُمَا. ثُمَّ أَخْرَجَهُمَا اللهُ مِنَ الْجَنَّةِ. وَحَرَسَتْ مَلَائِكَةٌ مَعَهَا سَيْفٌ مِنْ نَارٍ طَرِيقَ الرُّجُوعِ.`
   ],
   ask: `عِنْدَمَا تُخْطِئُ، مَنْ تُخْبِرُ؟`,
   teach: `الْخَطِيَّةُ تُبْعِدُنَا عَنِ اللهِ. لَكِنَّ اللهَ لَا يَزَالُ يُحِبُّنَا، وَقَدْ وَعَدَ أَنْ يُرْسِلَ مُخَلِّصًا.`
  }
 }
];
window.STORY_IDS = {};
window.STORIES.forEach(function (s) { window.STORY_IDS[s.id] = true; });
// Later batches call this from their own file (stories-007-023.js and so on).
window.addStories = function (list) {
  list.forEach(function (s) { window.STORIES.push(s); window.STORY_IDS[s.id] = true; });
  window.STORIES.sort(function (a, b) { return a.id - b.id; });
};
