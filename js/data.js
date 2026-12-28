// [title, reference, year, flags]  year: AM (years from creation) for era 1; negative = BC, positive = AD otherwise.
// flags: p = parent-guided telling for ages 3-6 · u = date uncertain/traditional · T1..T8 = family tree link
const ERAS = [
{n:"In the beginning", b:"Genesis 1–11", am:true, s:[
["God makes the world in six days","Genesis 1",0,""],
["God rests on the seventh day","Genesis 2:1–3",0,""],
["Adam in the Garden of Eden","Genesis 2:4–17",0,""],
["God makes Eve","Genesis 2:18–25",0,""],
["The snake and the fruit","Genesis 3:1–7",0,"u"],
["God's first promise; leaving Eden","Genesis 3:8–24",0,"u"],
["Cain and Abel","Genesis 4:1–16",129,"pu"],
["Cain's family builds a city","Genesis 4:17–24",200,"uT1"],
["Seth is born","Genesis 4:25–26",130,"T1"],
["From Adam to Noah: the family line","Genesis 5",130,"T1"],
["Enoch walks with God","Genesis 5:21–24",987,"T1"],
["Noah is born","Genesis 5:28–32",1056,"T1"],
["The world turns wicked","Genesis 6:1–8",1536,"u"],
["God tells Noah to build an ark","Genesis 6:9–22",1536,"u"],
["The animals go into the ark","Genesis 7:1–16",1656,""],
["The great flood","Genesis 7:17–24",1656,"p"],
["The raven and the dove","Genesis 8:1–12",1657,""],
["Out of the ark; Noah thanks God","Genesis 8:13–22",1657,""],
["The rainbow promise","Genesis 9:1–17",1657,""],
["Noah's sons and the vineyard","Genesis 9:18–29",1660,"pu"],
["The nations spread out","Genesis 10",1700,"uT2"],
["The tower of Babel","Genesis 11:1–9",1757,"u"],
["From Shem to Abram: the family line","Genesis 11:10–26",1948,"T2"]
]},
{n:"God's family begins", b:"Genesis 12–50 · Job", s:[
["Terah's family leaves Ur","Genesis 11:27–32",-2100,"uT3"],
["Job loses everything","Job 1–2",-2000,"u"],
["Job's friends talk","Job 3–37",-2000,"u"],
["God speaks from the storm","Job 38–41",-2000,"u"],
["God blesses Job again","Job 42",-2000,"u"],
["God calls Abram","Genesis 12:1–9",-2091,""],
["Abram in Egypt","Genesis 12:10–20",-2090,""],
["Abram and Lot go separate ways","Genesis 13",-2085,""],
["Abram rescues Lot","Genesis 14:1–16",-2085,""],
["Melchizedek blesses Abram","Genesis 14:17–24",-2085,""],
["Count the stars","Genesis 15",-2081,""],
["Hagar and baby Ishmael","Genesis 16",-2080,"T3"],
["New names: Abraham and Sarah","Genesis 17",-2067,""],
["Three visitors","Genesis 18:1–15",-2067,""],
["Abraham prays for Sodom","Genesis 18:16–33",-2067,""],
["Sodom burns; Lot's wife looks back","Genesis 19:1–29",-2067,"p"],
["Lot's daughters","Genesis 19:30–38",-2066,"pT3"],
["Abraham and King Abimelech","Genesis 20",-2067,""],
["Isaac is born","Genesis 21:1–7",-2066,"T3"],
["Hagar and Ishmael in the desert","Genesis 21:8–21",-2063,""],
["The well at Beersheba","Genesis 21:22–34",-2060,""],
["Abraham and Isaac on the mountain","Genesis 22:1–19",-2050,"p"],
["Sarah dies; the cave of Machpelah","Genesis 23",-2029,""],
["A wife for Isaac","Genesis 24",-2026,""],
["Abraham's last years","Genesis 25:1–11",-1991,"T3"],
["Ishmael's twelve sons","Genesis 25:12–18",-1990,"T3"],
["Twins: Esau and Jacob","Genesis 25:19–26",-2006,"T3"],
["Esau sells his birthright for soup","Genesis 25:27–34",-1980,""],
["Isaac digs the wells again","Genesis 26",-1970,""],
["Jacob takes the blessing","Genesis 27",-1929,""],
["Jacob's ladder","Genesis 28",-1929,""],
["Jacob meets Rachel at the well","Genesis 29:1–14",-1929,""],
["Jacob marries Leah and Rachel","Genesis 29:15–30",-1922,""],
["Jacob's twelve children","Genesis 29:31–30:24",-1918,"T3"],
["Jacob's flocks grow","Genesis 30:25–43",-1915,""],
["Jacob runs from Laban","Genesis 31",-1909,""],
["Jacob wrestles with God","Genesis 32",-1909,""],
["Jacob and Esau make peace","Genesis 33",-1909,""],
["Dinah and Shechem","Genesis 34",-1900,"p"],
["Back to Bethel; Benjamin is born","Genesis 35:1–20",-1900,"T3"],
["Isaac dies","Genesis 35:27–29",-1886,""],
["Esau's family, the Edomites","Genesis 36",-1880,"T3"],
["Joseph's dreams and special coat","Genesis 37:1–11",-1898,""],
["Joseph is sold","Genesis 37:12–36",-1898,""],
["Judah and Tamar","Genesis 38",-1890,"pT5"],
["Joseph in Potiphar's house","Genesis 39",-1895,""],
["Joseph explains dreams in prison","Genesis 40",-1887,""],
["Pharaoh's dreams","Genesis 41:1–36",-1885,""],
["Joseph rules Egypt","Genesis 41:37–57",-1885,""],
["The brothers come for food","Genesis 42",-1877,""],
["The second trip, with Benjamin","Genesis 43",-1876,""],
["The silver cup","Genesis 44",-1876,""],
["\"I am Joseph!\"","Genesis 45",-1876,""],
["Jacob moves to Egypt","Genesis 46:1–47:12",-1876,"T3"],
["Joseph and the long famine","Genesis 47:13–26",-1872,""],
["Jacob blesses Ephraim and Manasseh","Genesis 48",-1859,"T3"],
["Jacob blesses his twelve sons","Genesis 49",-1859,"T3"],
["\"God meant it for good\"","Genesis 50:1–21",-1859,""],
["Joseph dies","Genesis 50:22–26",-1805,""]
]},
{n:"Out of Egypt", b:"Exodus – Deuteronomy", s:[
["God's people become slaves","Exodus 1",-1580,"u"],
["Baby Moses in a basket","Exodus 2:1–10",-1526,"T4"],
["Moses runs to Midian","Exodus 2:11–25",-1486,""],
["The burning bush","Exodus 3–4:17",-1446,""],
["\"Let my people go\"","Exodus 4:18–6:30",-1446,"T4"],
["Water to blood, frogs and gnats","Exodus 7–8:19",-1446,""],
["Flies, sick animals, sores, hail, locusts, darkness","Exodus 8:20–10:29",-1446,""],
["The first Passover","Exodus 11–12",-1446,"p"],
["The pillar of cloud and fire","Exodus 13",-1446,""],
["Crossing the Red Sea","Exodus 14",-1446,""],
["Moses and Miriam sing","Exodus 15:1–21",-1446,""],
["Bitter water made sweet","Exodus 15:22–27",-1446,""],
["Manna and quail","Exodus 16",-1446,""],
["Water from the rock","Exodus 17:1–7",-1446,""],
["Moses' tired arms","Exodus 17:8–16",-1446,""],
["Jethro's good advice","Exodus 18",-1446,""],
["God comes down on Mount Sinai","Exodus 19",-1446,""],
["The Ten Commandments","Exodus 20",-1446,""],
["Moses goes up the mountain","Exodus 24",-1446,""],
["Plans for God's tent","Exodus 25–31",-1446,""],
["The golden calf","Exodus 32",-1446,""],
["Moses sees God's glory","Exodus 33–34",-1446,""],
["Building the tabernacle","Exodus 35–40",-1445,""],
["Priests and offerings","Leviticus 1–9",-1445,"T4"],
["Nadab and Abihu","Leviticus 10",-1445,"pT4"],
["The Day of Atonement","Leviticus 16",-1445,""],
["Counting the twelve tribes","Numbers 1–2",-1445,"T3"],
["The priestly blessing","Numbers 6:22–27",-1445,""],
["Leaving Mount Sinai","Numbers 10",-1445,""],
["Complaining and the quail","Numbers 11",-1445,""],
["Miriam and Aaron complain","Numbers 12",-1445,""],
["Twelve spies","Numbers 13",-1445,""],
["Forty years in the desert","Numbers 14",-1445,""],
["Korah's rebellion","Numbers 16",-1440,"puT4"],
["Aaron's staff blossoms","Numbers 17",-1440,"u"],
["Moses strikes the rock","Numbers 20:1–13",-1407,""],
["Aaron dies","Numbers 20:22–29",-1407,"T4"],
["The bronze snake","Numbers 21:4–9",-1407,""],
["Victories over Sihon and Og","Numbers 21:21–35",-1406,""],
["Balaam's talking donkey","Numbers 22",-1406,""],
["Balaam blesses Israel","Numbers 23–24",-1406,""],
["Zelophehad's brave daughters","Numbers 27:1–11",-1406,""],
["Joshua is chosen","Numbers 27:12–23",-1406,""],
["Moses' last words: \"Love the Lord\"","Deuteronomy 1–33",-1406,""],
["Moses dies on Mount Nebo","Deuteronomy 34",-1406,""]
]},
{n:"A new home", b:"Joshua · Judges · Ruth", s:[
["\"Be strong and courageous\"","Joshua 1",-1406,""],
["Rahab and the spies","Joshua 2",-1406,"T5"],
["Crossing the Jordan","Joshua 3–4",-1406,""],
["The walls of Jericho","Joshua 6",-1406,""],
["Achan's secret and the city of Ai","Joshua 7–8",-1406,"p"],
["The Gibeonites' trick","Joshua 9",-1405,""],
["The sun stands still","Joshua 10",-1405,""],
["Caleb gets his mountain","Joshua 14",-1399,""],
["The land is shared out","Joshua 13–21",-1399,"T3"],
["The altar by the Jordan","Joshua 22",-1399,""],
["\"As for me and my house\"","Joshua 24",-1380,""],
["Micah's idol and the tribe of Dan","Judges 17–18",-1380,"pu"],
["The Levite and the war with Benjamin","Judges 19–21",-1380,"pu"],
["Forgetting God again and again","Judges 2",-1375,"u"],
["Othniel","Judges 3:7–11",-1373,"u"],
["Ehud the left-handed hero","Judges 3:12–30",-1316,"pu"],
["Shamgar","Judges 3:31",-1300,"u"],
["Deborah and Barak","Judges 4–5",-1230,"u"],
["Gideon is called","Judges 6:1–35",-1180,"u"],
["Gideon's fleece","Judges 6:36–40",-1180,"u"],
["Gideon's 300","Judges 7",-1180,"u"],
["Abimelech grabs power","Judges 9",-1140,"pu"],
["The judges Tola and Jair","Judges 10:1–5",-1130,"u"],
["Jephthah's promise","Judges 11",-1100,"pu"],
["Ibzan, Elon and Abdon","Judges 12:8–15",-1090,"u"],
["Ruth stays with Naomi","Ruth 1",-1100,"uT5"],
["Ruth in Boaz's field","Ruth 2",-1100,"u"],
["Ruth at the threshing floor","Ruth 3",-1100,"u"],
["Boaz marries Ruth","Ruth 4:1–17",-1100,"uT5"],
["From Perez to David: the family line","Ruth 4:18–22",-1100,"T5"],
["Samson is born","Judges 13",-1100,"u"],
["Samson and the lion","Judges 14",-1080,"u"],
["Samson and the foxes","Judges 15",-1075,"pu"],
["Samson and Delilah","Judges 16:1–22",-1060,"pu"],
["Samson's last push","Judges 16:23–31",-1060,"pu"]
]},
{n:"Kings and songs", b:"1–2 Samuel · 1 Kings 1–11 · Psalms · Proverbs", s:[
["Hannah prays for a baby","1 Samuel 1:1–20",-1105,""],
["Samuel is given to God","1 Samuel 1:21–2:11",-1102,""],
["Eli's wicked sons","1 Samuel 2:12–36",-1095,"p"],
["God calls Samuel in the night","1 Samuel 3",-1090,""],
["The ark is captured","1 Samuel 4",-1070,"p"],
["The ark and the fallen idol","1 Samuel 5–6",-1070,""],
["Samuel's victory at Mizpah","1 Samuel 7",-1050,""],
["\"Give us a king\"","1 Samuel 8",-1051,""],
["Saul is anointed king","1 Samuel 9–10",-1050,"T6"],
["Saul rescues Jabesh","1 Samuel 11",-1050,""],
["Samuel says goodbye","1 Samuel 12",-1050,""],
["Saul doesn't wait","1 Samuel 13",-1048,""],
["Jonathan's brave climb","1 Samuel 14",-1048,"T6"],
["Saul disobeys God","1 Samuel 15",-1030,"p"],
["Samuel anoints young David","1 Samuel 16:1–13",-1025,"T5"],
["David plays the harp for Saul","1 Samuel 16:14–23",-1025,""],
["David and Goliath","1 Samuel 17",-1024,""],
["David and Jonathan become friends","1 Samuel 18:1–4",-1024,""],
["Saul gets jealous","1 Samuel 18:5–30",-1023,""],
["Michal helps David escape","1 Samuel 19",-1020,"T6"],
["Jonathan's arrows","1 Samuel 20",-1020,""],
["David at Nob","1 Samuel 21–22",-1019,"p"],
["David's men in the cave","1 Samuel 22:1–5",-1019,""],
["David spares Saul in the cave","1 Samuel 24",-1015,""],
["Wise Abigail","1 Samuel 25",-1013,""],
["David spares Saul at night","1 Samuel 26",-1012,""],
["Saul and the medium of Endor","1 Samuel 28",-1010,"p"],
["Saul and Jonathan die","1 Samuel 31",-1010,"pT6"],
["David's song for Saul and Jonathan","2 Samuel 1",-1010,""],
["David becomes king of Judah","2 Samuel 2",-1010,""],
["David becomes king of all Israel","2 Samuel 5:1–5",-1003,""],
["David takes Jerusalem","2 Samuel 5:6–12",-1003,""],
["David dances before the ark","2 Samuel 6",-1000,""],
["David sings to God","Psalms (e.g. 8, 23)",-1000,"u"],
["God's forever promise to David","2 Samuel 7",-997,"T7"],
["Kindness to Mephibosheth","2 Samuel 9",-995,"T6"],
["David and Bathsheba","2 Samuel 11",-993,"p"],
["Nathan's story about a lamb","2 Samuel 12:1–23",-992,""],
["David's sorry prayer","Psalm 51",-992,""],
["Solomon is born","2 Samuel 12:24–25",-991,"T7"],
["Amnon and Tamar","2 Samuel 13",-980,"pT7"],
["Absalom steals hearts","2 Samuel 15–17",-976,"T7"],
["Absalom's hair and his death","2 Samuel 18",-975,"p"],
["David counts the people","2 Samuel 24",-975,"u"],
["Solomon is made king","1 Kings 1",-971,"T7"],
["David's last words","1 Kings 2:1–12",-970,""],
["Solomon asks for wisdom","1 Kings 3:1–15",-970,""],
["Two mothers and one baby","1 Kings 3:16–28",-969,""],
["Building the temple","1 Kings 5–7",-966,""],
["God's glory fills the temple","1 Kings 8",-959,""],
["Solomon's wise sayings","Proverbs",-950,"u"],
["Solomon's song of love","Song of Songs",-960,"pu"],
["The Queen of Sheba visits","1 Kings 10",-950,""],
["Solomon turns away from God","1 Kings 11",-935,""],
["\"Everything is a breath\"","Ecclesiastes",-935,"u"]
]},
{n:"Prophets speak", b:"1 Kings 12 – 2 Kings 25 · 2 Chronicles · the prophets", s:[
["The kingdom splits in two","1 Kings 12:1–24",-931,"T7"],
["Jeroboam's golden calves","1 Kings 12:25–33",-931,""],
["The prophet and the lion","1 Kings 13",-931,"p"],
["Jeroboam's son is sick","1 Kings 14:1–20",-925,""],
["Egypt raids Jerusalem","1 Kings 14:25–28",-926,""],
["King Asa trusts God","2 Chronicles 14–15",-900,"T7"],
["Ahab and Jezebel","1 Kings 16:29–34",-874,""],
["Elijah and the ravens","1 Kings 17:1–7",-865,""],
["The widow's flour and oil","1 Kings 17:8–24",-865,""],
["Fire on Mount Carmel","1 Kings 18",-862,""],
["God's gentle whisper","1 Kings 19:1–18",-862,""],
["Elisha follows Elijah","1 Kings 19:19–21",-862,""],
["Naboth's vineyard","1 Kings 21",-855,"p"],
["Micaiah tells the truth","1 Kings 22",-853,""],
["Jehoshaphat's singing army","2 Chronicles 20",-853,"T7"],
["Fire on the captains","2 Kings 1",-852,""],
["Elijah goes up in a whirlwind","2 Kings 2:1–18",-850,"u"],
["Elisha makes bad water good","2 Kings 2:19–22",-850,""],
["The widow's jars of oil","2 Kings 4:1–7",-849,""],
["The kind woman of Shunem","2 Kings 4:8–37",-848,""],
["Death in the pot","2 Kings 4:38–41",-847,""],
["Bread for a hundred","2 Kings 4:42–44",-847,""],
["Naaman dips seven times","2 Kings 5",-845,""],
["The floating axe head","2 Kings 6:1–7",-845,""],
["Horses and chariots of fire","2 Kings 6:8–23",-843,""],
["Four lepers find food","2 Kings 6:24–7:20",-842,"p"],
["King Jehu","2 Kings 9–10",-841,"p"],
["Joel: \"I will pour out my Spirit\"","Joel",-835,"u"],
["Little King Joash is hidden","2 Kings 11",-835,"T7"],
["Joash fixes the temple","2 Kings 12",-815,""],
["Elisha's bones","2 Kings 13:14–21",-796,""],
["Jonah runs away","Jonah 1",-785,"u"],
["Jonah and the big fish","Jonah 2",-785,"u"],
["Nineveh says sorry","Jonah 3",-785,"u"],
["Jonah and the plant","Jonah 4",-785,"u"],
["Amos and the plumb line","Amos 7",-760,""],
["Hosea's faithful love","Hosea 1–3",-755,""],
["King Uzziah's pride","2 Chronicles 26",-750,"T7"],
["Isaiah sees the Lord","Isaiah 6",-740,""],
["\"A child will be born\"","Isaiah 7; 9",-735,""],
["Micah: a ruler from Bethlehem","Micah 5",-735,""],
["Israel is taken away","2 Kings 17",-722,""],
["Hezekiah's big Passover","2 Chronicles 30",-715,"T7"],
["The angel and Sennacherib's army","2 Kings 18–19",-701,""],
["Hezekiah gets better","2 Kings 20",-701,""],
["The servant who suffers for us","Isaiah 53",-700,"u"],
["\"Comfort my people\"","Isaiah 40",-700,"u"],
["Manasseh says sorry","2 Chronicles 33",-650,"T7"],
["Nahum: Nineveh will fall","Nahum",-650,"u"],
["Zephaniah: God sings over you","Zephaniah",-630,"u"],
["Jeremiah is called as a boy","Jeremiah 1",-627,""],
["Josiah finds God's book","2 Kings 22–23",-622,"T7"],
["Habakkuk waits on the watchtower","Habakkuk",-607,"u"],
["The potter and the clay","Jeremiah 18",-605,""],
["The king burns Jeremiah's scroll","Jeremiah 36",-604,""],
["The Rechabites keep their promise","Jeremiah 35",-600,"u"],
["Jeremiah's letter: plans to give you hope","Jeremiah 29",-597,""],
["Jeremiah in the muddy well","Jeremiah 38",-588,""],
["Jeremiah buys a field","Jeremiah 32",-587,""],
["Jerusalem falls","2 Kings 25:1–21",-586,"p"],
["Crying for Jerusalem","Lamentations",-586,""],
["Obadiah: Edom's pride","Obadiah",-586,"u"],
["King Jehoiachin set free","2 Kings 25:27–30",-561,"T7"]
]},
{n:"Far away and home again", b:"Ezekiel · Daniel · Ezra · Nehemiah · Esther · the last prophets", s:[
["Daniel and friends eat vegetables","Daniel 1",-605,""],
["The king's dream of a giant statue","Daniel 2",-603,""],
["The fiery furnace","Daniel 3",-590,"u"],
["Ezekiel's vision of wheels","Ezekiel 1",-593,""],
["The valley of dry bones","Ezekiel 37",-585,"u"],
["Nebuchadnezzar eats grass","Daniel 4",-570,"u"],
["Daniel's dream of four beasts","Daniel 7",-553,""],
["The writing on the wall","Daniel 5",-539,""],
["Daniel in the lions' den","Daniel 6",-538,"u"],
["Daniel prays for his people","Daniel 9",-538,""],
["King Cyrus sends them home","Ezra 1–2",-538,""],
["The altar is rebuilt","Ezra 3",-537,""],
["Haggai and Zechariah: \"Build!\"","Ezra 5; Haggai",-520,""],
["Zechariah: a king on a donkey","Zechariah 9",-520,"u"],
["The temple is finished","Ezra 6",-516,""],
["Esther becomes queen","Esther 1–2",-479,""],
["Haman's wicked plan","Esther 3",-474,""],
["\"For such a time as this\"","Esther 4–5",-474,""],
["The king can't sleep","Esther 6",-474,""],
["Haman falls; the feast of Purim","Esther 7–10",-473,"p"],
["Ezra teaches God's law","Ezra 7–8",-458,""],
["Nehemiah's prayer to the king","Nehemiah 1–2",-445,""],
["Building the wall in 52 days","Nehemiah 3–6",-445,""],
["Ezra reads the book to everyone","Nehemiah 8",-445,""],
["Malachi: \"I will send my messenger\"","Malachi",-430,"u"],
["Waiting four hundred years","between Malachi and Matthew",-200,"u"]
]},
{n:"Jesus is born", b:"Matthew 1–2 · Luke 1–3 · John 1", nt:true, s:[
["The Word was with God","John 1:1–14",-7,"u"],
["An angel visits Zechariah","Luke 1:5–25",-7,"T8"],
["An angel visits Mary","Luke 1:26–38",-6,"T8"],
["Mary visits Elizabeth","Luke 1:39–56",-6,""],
["John the Baptist is born","Luke 1:57–80",-6,"T8"],
["Joseph's dream","Matthew 1:18–25",-6,"T8"],
["From Abraham to Jesus: the family line","Matthew 1:1–17; Luke 3:23–38",-5,"T7"],
["Jesus is born in Bethlehem","Luke 2:1–7",-5,""],
["Shepherds and angels","Luke 2:8–20",-5,""],
["Simeon and Anna","Luke 2:21–38",-5,""],
["The wise men","Matthew 2:1–12",-4,""],
["Run to Egypt","Matthew 2:13–18",-4,"p"],
["Home to Nazareth","Matthew 2:19–23",-4,""],
["Boy Jesus in the temple","Luke 2:41–52",8,""]
]},
{n:"Jesus teaches and helps", b:"the four Gospels", nt:true, s:[
["John baptizes in the Jordan","Matthew 3:1–12",26,""],
["Jesus is baptized","Matthew 3:13–17",26,""],
["Jesus is tested in the desert","Matthew 4:1–11",26,""],
["The first disciples","John 1:35–51",27,""],
["Water into wine","John 2:1–11",27,""],
["Jesus clears the temple","John 2:13–22",27,""],
["Nicodemus visits at night","John 3:1–21",27,""],
["The woman at the well","John 4:1–42",27,""],
["The official's son","John 4:46–54",27,""],
["Trouble in Nazareth","Luke 4:16–30",28,""],
["A boat full of fish","Luke 5:1–11",28,""],
["Jesus heals in Capernaum","Mark 1:21–34",28,""],
["Jesus touches a man with leprosy","Mark 1:40–45",28,""],
["Through the roof","Mark 2:1–12",28,""],
["Jesus calls Matthew","Mark 2:13–17",28,""],
["The man at the pool","John 5:1–15",28,""],
["Grain on the Sabbath","Mark 2:23–28",28,""],
["The man with the weak hand","Mark 3:1–6",28,""],
["Jesus chooses twelve","Mark 3:13–19",28,""],
["Happy are...","Matthew 5:1–12",28,""],
["Salt and light","Matthew 5:13–16",28,""],
["Love your enemies","Matthew 5:38–48",28,""],
["The Lord's Prayer","Matthew 6:9–13",28,""],
["Birds and flowers: don't worry","Matthew 6:25–34",28,""],
["The wise and foolish builders","Matthew 7:24–27",28,""],
["The soldier's servant","Luke 7:1–10",28,""],
["The widow's son lives","Luke 7:11–17",28,""],
["John's question from prison","Luke 7:18–35",28,""],
["Perfume on Jesus' feet","Luke 7:36–50",28,""],
["The farmer and the seeds","Matthew 13:1–23",28,""],
["Weeds, a mustard seed and yeast","Matthew 13:24–43",28,""],
["Hidden treasure and a pearl","Matthew 13:44–46",28,""],
["Jesus calms the storm","Mark 4:35–41",28,""],
["The man in the tombs","Mark 5:1–20",28,"p"],
["The woman who touched his cloak","Mark 5:25–34",28,""],
["Jairus' daughter wakes up","Mark 5:21–24, 35–43",28,""],
["The twelve are sent out","Mark 6:7–13",29,""],
["John the Baptist dies","Mark 6:14–29",29,"p"],
["Five loaves and two fish","John 6:1–14",29,""],
["Jesus walks on water","Matthew 14:22–33",29,""],
["The bread of life","John 6:25–59",29,""],
["The mother who wouldn't give up","Mark 7:24–30",29,""],
["\"Be opened!\"","Mark 7:31–37",29,""],
["Food for four thousand","Mark 8:1–10",29,""],
["The blind man sees in two steps","Mark 8:22–26",29,""],
["\"You are the Christ\"","Matthew 16:13–20",29,""],
["Jesus shines on the mountain","Matthew 17:1–13",29,""],
["The boy who was healed","Mark 9:14–29",29,""],
["A coin in a fish's mouth","Matthew 17:24–27",29,""],
["Who is the greatest?","Matthew 18:1–5",29,""],
["The servant who wouldn't forgive","Matthew 18:21–35",29,""],
["The woman caught doing wrong","John 8:1–11",29,"p"],
["The man born blind","John 9",29,""],
["The good shepherd","John 10:1–18",29,""],
["The good Samaritan","Luke 10:25–37",29,""],
["Mary and Martha","Luke 10:38–42",29,""],
["The friend at midnight","Luke 11:1–13",29,""],
["The rich fool's barns","Luke 12:13–21",29,""],
["The bent-over woman stands up","Luke 13:10–17",29,""],
["The big party","Luke 14:15–24",29,""],
["The lost sheep","Luke 15:1–7",29,""],
["The lost coin","Luke 15:8–10",29,""],
["The lost son","Luke 15:11–32",29,""],
["The rich man and Lazarus","Luke 16:19–31",29,"p"],
["Ten men healed, one says thank you","Luke 17:11–19",30,""],
["Lazarus, come out!","John 11",30,""],
["The widow who kept asking","Luke 18:1–8",30,""],
["Two men pray","Luke 18:9–14",30,""],
["Let the children come","Mark 10:13–16",30,""],
["The rich young man","Mark 10:17–31",30,""],
["Workers in the vineyard","Matthew 20:1–16",30,""],
["Blind Bartimaeus","Mark 10:46–52",30,""],
["Zacchaeus up a tree","Luke 19:1–10",30,""],
["Mary pours perfume on Jesus","John 12:1–8",30,""]
]},
{n:"The cross and the empty tomb", b:"the four Gospels · Acts 1", nt:true, s:[
["Jesus rides into Jerusalem","Matthew 21:1–11",30,""],
["Jesus clears the temple again","Matthew 21:12–17",30,""],
["The fig tree","Mark 11:12–25",30,""],
["Coins for Caesar","Matthew 22:15–22",30,""],
["The widow's two coins","Mark 12:41–44",30,""],
["Ten girls with lamps","Matthew 25:1–13",30,""],
["The three servants and the money","Matthew 25:14–30",30,""],
["The sheep and the goats","Matthew 25:31–46",30,""],
["Judas makes a deal","Matthew 26:14–16",30,""],
["Jesus washes feet","John 13:1–17",30,""],
["The Last Supper","Matthew 26:17–30",30,""],
["\"I am the way\"","John 14",30,""],
["The vine and the branches","John 15",30,""],
["Jesus prays for us","John 17",30,""],
["In the garden of Gethsemane","Matthew 26:36–46",30,""],
["Jesus is arrested","Matthew 26:47–56",30,""],
["Peter says \"I don't know him\"","Matthew 26:69–75",30,""],
["Jesus before Pilate","Matthew 27:11–26",30,"p"],
["Jesus dies on the cross","Matthew 27:32–56",30,"p"],
["Jesus is buried","Matthew 27:57–66",30,""],
["The empty tomb","Matthew 28:1–10",30,""],
["Mary Magdalene sees Jesus","John 20:11–18",30,""],
["The road to Emmaus","Luke 24:13–35",30,""],
["Thomas sees and believes","John 20:19–29",30,""],
["Breakfast on the beach","John 21",30,""],
["\"Go and make disciples\"","Matthew 28:16–20",30,""],
["Jesus goes up to heaven","Acts 1:1–11",30,""]
]},
{n:"The good news spreads", b:"Acts", nt:true, s:[
["Matthias joins the twelve","Acts 1:12–26",30,""],
["The Holy Spirit comes at Pentecost","Acts 2",30,""],
["The man at the Beautiful Gate","Acts 3",30,""],
["Peter and John won't stop","Acts 4:1–31",30,""],
["Everyone shares","Acts 4:32–37",30,""],
["Ananias and Sapphira","Acts 5:1–11",31,"p"],
["An angel opens the prison","Acts 5:17–42",31,""],
["Seven helpers chosen","Acts 6:1–7",31,""],
["Brave Stephen","Acts 6:8–7:60",32,"p"],
["Philip in Samaria","Acts 8:4–25",32,""],
["Philip and the man from Ethiopia","Acts 8:26–40",33,""],
["Saul meets Jesus on the road","Acts 9:1–19",34,""],
["Escape in a basket","Acts 9:20–31",37,""],
["Dorcas wakes up","Acts 9:32–43",38,""],
["Peter's vision and Cornelius","Acts 10–11",40,""],
["Peter's prison escape","Acts 12:1–19",44,""],
["James writes: faith that works","James",48,"u"],
["Barnabas and Saul are sent out","Acts 13:1–3",46,""],
["The magician goes blind","Acts 13:4–12",46,""],
["\"They think we're gods!\"","Acts 14",47,""],
["The big meeting in Jerusalem","Acts 15:1–35",49,""],
["Galatians: the fruit of the Spirit","Galatians",49,"u"],
["Paul and Barnabas part ways","Acts 15:36–41",50,""],
["Lydia","Acts 16:11–15",50,""],
["Singing in prison; the earthquake","Acts 16:16–40",50,""],
["The Bereans check the Scriptures","Acts 17:10–15",50,""],
["Paul in Athens","Acts 17:16–34",51,""],
["Tentmakers in Corinth","Acts 18",51,""],
["1–2 Thessalonians: Jesus will come back","1–2 Thessalonians",51,"u"],
["The riot in Ephesus","Acts 19",55,""],
["1 Corinthians: love is patient","1 Corinthians 13",55,""],
["2 Corinthians: treasure in clay jars","2 Corinthians",56,"u"],
["Romans: nothing can separate us","Romans 8",57,""],
["The boy who fell from the window","Acts 20:7–12",57,""],
["Goodbye at Miletus","Acts 20:17–38",57,""],
["Paul is arrested","Acts 21–22",57,""],
["Paul's nephew saves him","Acts 23",57,""],
["Paul speaks to kings","Acts 24–26",59,""],
["Storm and shipwreck","Acts 27",59,""],
["The snake on Malta","Acts 28:1–10",60,""],
["Paul in Rome","Acts 28:11–31",60,""]
]},
{n:"Letters and the new world", b:"the letters · Revelation", nt:true, s:[
["Ephesians: the armour of God","Ephesians 6",60,""],
["Philippians: rejoice always","Philippians",61,""],
["Colossians: Jesus over everything","Colossians",61,""],
["Philemon: a runaway comes home","Philemon",61,""],
["1 Timothy and Titus: helping churches","1 Timothy; Titus",63,"u"],
["1 Peter: living stones","1 Peter",64,"u"],
["Hebrews: heroes of faith","Hebrews 11",67,"u"],
["2 Timothy: finish the race","2 Timothy",67,"u"],
["2 Peter: God keeps his promises","2 Peter",67,"u"],
["Jude: keep yourselves in God's love","Jude",68,"u"],
["1 John: God is love","1 John",90,"u"],
["2 and 3 John: walk in truth","2–3 John",90,"u"],
["John sees Jesus on Patmos","Revelation 1",95,"u"],
["Letters to seven churches","Revelation 2–3",95,"u"],
["The Lamb on the throne","Revelation 4–5",95,"u"],
["Everything made new","Revelation 21–22",95,"u"]
]}
];

// Trees: two-space indentation = child. "A > B > C" = a straight line of descent; children indent under the last name.
const TREES = {
T1:{t:"Adam to Noah",r:"Genesis 4–5",x:`Adam + Eve
  Cain > Enoch > Irad > Mehujael > Methushael > Lamech
    Jabal
    Jubal
    Tubal-cain
    Naamah
  Abel
  Seth > Enosh > Kenan > Mahalalel > Jared > Enoch > Methuselah > Lamech > Noah
    Shem
    Ham
    Japheth`},
T2:{t:"Noah's sons to Abram",r:"Genesis 10–11",x:`Noah
  Japheth
    Gomer
    Magog
    Madai
    Javan
    Tubal
    Meshech
    Tiras
  Ham
    Cush > Nimrod
    Mizraim (Egypt)
    Put
    Canaan
  Shem
    Elam
    Asshur
    Lud
    Aram
    Arphaxad > Shelah > Eber
      Joktan
      Peleg > Reu > Serug > Nahor > Terah
        Abram
        Nahor
        Haran > Lot`},
T3:{t:"Abraham to the twelve tribes",r:"Genesis 11–50",x:`Terah
  Abraham
    with Sarah: Isaac
      with Rebekah: Esau (Edom)
      with Rebekah: Jacob (Israel)
        with Leah: Reuben
        with Leah: Simeon
        with Leah: Levi
        with Leah: Judah
        with Leah: Issachar
        with Leah: Zebulun
        with Leah: Dinah
        with Bilhah: Dan
        with Bilhah: Naphtali
        with Zilpah: Gad
        with Zilpah: Asher
        with Rachel: Joseph
          Manasseh
          Ephraim
        with Rachel: Benjamin
    with Hagar: Ishmael (twelve sons)
    with Keturah: Zimran, Jokshan, Medan, Midian, Ishbak, Shuah
  Nahor > Bethuel
    Rebekah
    Laban
      Leah
      Rachel
  Haran > Lot
    Moab
    Ammon`},
T4:{t:"Levi to Moses and the priests",r:"Exodus 6:16–25",x:`Levi
  Gershon
  Kohath
    Amram + Jochebed
      Miriam
      Aaron + Elisheba
        Nadab
        Abihu
        Eleazar > Phinehas
        Ithamar
      Moses + Zipporah
        Gershom
        Eliezer
    Izhar > Korah
    Hebron
    Uzziel
  Merari`},
T5:{t:"Judah to David",r:"Genesis 38 · Ruth 4:18–22 · 1 Chronicles 2",x:`Judah + Tamar
  Zerah
  Perez > Hezron > Ram > Amminadab > Nahshon > Salmon + Rahab > Boaz + Ruth > Obed > Jesse
    Eliab
    Abinadab
    Shimea
    Nethanel
    Raddai
    Ozem
    David
    Zeruiah
      Abishai
      Joab
      Asahel
    Abigail`},
T6:{t:"King Saul's family",r:"1 Samuel 14:49–51 · 2 Samuel 4:4",x:`Kish > Saul + Ahinoam
  Jonathan > Mephibosheth > Mica
  Ishvi
  Malki-shua
  Ish-bosheth
  Merab
  Michal (married David)`},
T7:{t:"David's royal line to Jesus",r:"1 Chronicles 3 · Matthew 1:1–17",x:`David
  Amnon
  Absalom
  Tamar
  Adonijah
  Nathan (Luke 3 traces Jesus through Nathan)
  with Bathsheba: Solomon > Rehoboam > Abijah > Asa > Jehoshaphat > Jehoram > Ahaziah > Joash > Amaziah > Uzziah > Jotham > Ahaz > Hezekiah > Manasseh > Amon > Josiah
    Jehoahaz
    Zedekiah
    Jehoiakim > Jehoiachin > Shealtiel > Zerubbabel > Abiud > Eliakim > Azor > Zadok > Achim > Eliud > Eleazar > Matthan > Jacob > Joseph + Mary > Jesus`},
T8:{t:"Jesus' family",r:"Luke 1 · Matthew 1 · Mark 6:3",x:`Mary's relatives
  Elizabeth + Zechariah > John the Baptist
  Mary + Joseph
    Jesus
    James
    Joses
    Simon
    Judas (Jude)
    sisters`}
};

