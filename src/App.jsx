import { useState, useCallback } from "react";

// Country data: each entry has EN and PT names; capitals are the same in both languages (or translated where common)
const flags = [
  // Europe
  { emoji:"🇦🇱", en:"Albania",             pt:"Albânia",              capital:"Tirana",                   capitalPt:"Tirana",                   continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇦🇩", en:"Andorra",             pt:"Andorra",              capital:"Andorra la Vella",         capitalPt:"Andorra la Vella",         continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇦🇹", en:"Austria",             pt:"Áustria",              capital:"Vienna",                   capitalPt:"Viena",                    continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇧🇪", en:"Belgium",             pt:"Bélgica",              capital:"Brussels",                 capitalPt:"Bruxelas",                 continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇧🇦", en:"Bosnia & Herzegovina",pt:"Bósnia e Herzegovina", capital:"Sarajevo",                 capitalPt:"Sarajevo",                 continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇧🇬", en:"Bulgaria",            pt:"Bulgária",             capital:"Sofia",                    capitalPt:"Sófia",                    continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇭🇷", en:"Croatia",             pt:"Croácia",              capital:"Zagreb",                   capitalPt:"Zagreb",                   continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇨🇾", en:"Cyprus",              pt:"Chipre",               capital:"Nicosia",                  capitalPt:"Nicósia",                  continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇨🇿", en:"Czech Republic",      pt:"República Tcheca",     capital:"Prague",                   capitalPt:"Praga",                    continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇩🇰", en:"Denmark",             pt:"Dinamarca",            capital:"Copenhagen",               capitalPt:"Copenhague",               continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇪🇪", en:"Estonia",             pt:"Estônia",              capital:"Tallinn",                  capitalPt:"Tallinn",                  continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇫🇮", en:"Finland",             pt:"Finlândia",            capital:"Helsinki",                 capitalPt:"Helsinque",                continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇫🇷", en:"France",              pt:"França",               capital:"Paris",                    capitalPt:"Paris",                    continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇩🇪", en:"Germany",             pt:"Alemanha",             capital:"Berlin",                   capitalPt:"Berlim",                   continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇬🇷", en:"Greece",              pt:"Grécia",               capital:"Athens",                   capitalPt:"Atenas",                   continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇭🇺", en:"Hungary",             pt:"Hungria",              capital:"Budapest",                 capitalPt:"Budapeste",                continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇮🇸", en:"Iceland",             pt:"Islândia",             capital:"Reykjavík",                capitalPt:"Reykjavík",                continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇮🇪", en:"Ireland",             pt:"Irlanda",              capital:"Dublin",                   capitalPt:"Dublin",                   continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇮🇹", en:"Italy",               pt:"Itália",               capital:"Rome",                     capitalPt:"Roma",                     continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇱🇻", en:"Latvia",              pt:"Letônia",              capital:"Riga",                     capitalPt:"Riga",                     continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇱🇮", en:"Liechtenstein",       pt:"Liechtenstein",        capital:"Vaduz",                    capitalPt:"Vaduz",                    continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇱🇹", en:"Lithuania",           pt:"Lituânia",             capital:"Vilnius",                  capitalPt:"Vilnius",                  continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇱🇺", en:"Luxembourg",          pt:"Luxemburgo",           capital:"Luxembourg City",          capitalPt:"Cidade do Luxemburgo",     continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇲🇰", en:"North Macedonia",     pt:"Macedônia do Norte",   capital:"Skopje",                   capitalPt:"Escópia",                  continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇲🇹", en:"Malta",               pt:"Malta",                capital:"Valletta",                 capitalPt:"Valletta",                 continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇲🇩", en:"Moldova",             pt:"Moldávia",             capital:"Chișinău",                 capitalPt:"Chisinau",                 continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇲🇨", en:"Monaco",              pt:"Mônaco",               capital:"Monaco",                   capitalPt:"Mônaco",                   continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇲🇪", en:"Montenegro",          pt:"Montenegro",           capital:"Podgorica",                capitalPt:"Podgorica",                continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇳🇱", en:"Netherlands",         pt:"Países Baixos",        capital:"Amsterdam",                capitalPt:"Amsterdã",                 continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇳🇴", en:"Norway",              pt:"Noruega",              capital:"Oslo",                     capitalPt:"Oslo",                     continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇵🇱", en:"Poland",              pt:"Polônia",              capital:"Warsaw",                   capitalPt:"Varsóvia",                 continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇵🇹", en:"Portugal",            pt:"Portugal",             capital:"Lisbon",                   capitalPt:"Lisboa",                   continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇷🇴", en:"Romania",             pt:"Romênia",              capital:"Bucharest",                capitalPt:"Bucareste",                continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇷🇺", en:"Russia",              pt:"Rússia",               capital:"Moscow",                   capitalPt:"Moscou",                   continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇸🇲", en:"San Marino",          pt:"San Marino",           capital:"San Marino",               capitalPt:"San Marino",               continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇷🇸", en:"Serbia",              pt:"Sérvia",               capital:"Belgrade",                 capitalPt:"Belgrado",                 continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇸🇰", en:"Slovakia",            pt:"Eslováquia",           capital:"Bratislava",               capitalPt:"Bratislava",               continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇸🇮", en:"Slovenia",            pt:"Eslovênia",            capital:"Ljubljana",                capitalPt:"Liubliana",                continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇪🇸", en:"Spain",               pt:"Espanha",              capital:"Madrid",                   capitalPt:"Madri",                    continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇸🇪", en:"Sweden",              pt:"Suécia",               capital:"Stockholm",                capitalPt:"Estocolmo",                continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇨🇭", en:"Switzerland",         pt:"Suíça",                capital:"Bern",                     capitalPt:"Berna",                    continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇺🇦", en:"Ukraine",             pt:"Ucrânia",              capital:"Kyiv",                     capitalPt:"Kiev",                     continent:"Europe",  continentPt:"Europa"  },
  { emoji:"🇬🇧", en:"United Kingdom",      pt:"Reino Unido",          capital:"London",                   capitalPt:"Londres",                  continent:"Europe",  continentPt:"Europa"  },
  // Asia
  { emoji:"🇦🇫", en:"Afghanistan",         pt:"Afeganistão",          capital:"Kabul",                    capitalPt:"Cabul",                    continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇦🇲", en:"Armenia",             pt:"Armênia",              capital:"Yerevan",                  capitalPt:"Yerevan",                  continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇦🇿", en:"Azerbaijan",          pt:"Azerbaijão",           capital:"Baku",                     capitalPt:"Baku",                     continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇧🇭", en:"Bahrain",             pt:"Bahrein",              capital:"Manama",                   capitalPt:"Manama",                   continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇧🇩", en:"Bangladesh",          pt:"Bangladesh",           capital:"Dhaka",                    capitalPt:"Dhaka",                    continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇧🇹", en:"Bhutan",              pt:"Butão",                capital:"Thimphu",                  capitalPt:"Thimphu",                  continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇧🇳", en:"Brunei",              pt:"Brunei",               capital:"Bandar Seri Begawan",      capitalPt:"Bandar Seri Begawan",      continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇰🇭", en:"Cambodia",            pt:"Camboja",              capital:"Phnom Penh",               capitalPt:"Phnom Penh",               continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇨🇳", en:"China",               pt:"China",                capital:"Beijing",                  capitalPt:"Pequim",                   continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇬🇪", en:"Georgia",             pt:"Geórgia",              capital:"Tbilisi",                  capitalPt:"Tbilisi",                  continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇮🇳", en:"India",               pt:"Índia",                capital:"New Delhi",                capitalPt:"Nova Deli",                continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇮🇩", en:"Indonesia",           pt:"Indonésia",            capital:"Jakarta",                  capitalPt:"Jacarta",                  continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇮🇷", en:"Iran",                pt:"Irã",                  capital:"Tehran",                   capitalPt:"Teerã",                    continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇮🇶", en:"Iraq",                pt:"Iraque",               capital:"Baghdad",                  capitalPt:"Bagdá",                    continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇮🇱", en:"Israel",              pt:"Israel",               capital:"Jerusalem",                capitalPt:"Jerusalém",                continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇯🇵", en:"Japan",               pt:"Japão",                capital:"Tokyo",                    capitalPt:"Tóquio",                   continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇯🇴", en:"Jordan",              pt:"Jordânia",             capital:"Amman",                    capitalPt:"Amã",                      continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇰🇿", en:"Kazakhstan",          pt:"Cazaquistão",          capital:"Astana",                   capitalPt:"Astana",                   continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇰🇼", en:"Kuwait",              pt:"Kuwait",               capital:"Kuwait City",              capitalPt:"Cidade do Kuwait",         continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇰🇬", en:"Kyrgyzstan",          pt:"Quirguistão",          capital:"Bishkek",                  capitalPt:"Bishkek",                  continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇱🇦", en:"Laos",                pt:"Laos",                 capital:"Vientiane",                capitalPt:"Vientiane",                continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇱🇧", en:"Lebanon",             pt:"Líbano",               capital:"Beirut",                   capitalPt:"Beirute",                  continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇲🇾", en:"Malaysia",            pt:"Malásia",              capital:"Kuala Lumpur",             capitalPt:"Kuala Lumpur",             continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇲🇻", en:"Maldives",            pt:"Maldivas",             capital:"Malé",                     capitalPt:"Malé",                     continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇲🇳", en:"Mongolia",            pt:"Mongólia",             capital:"Ulaanbaatar",              capitalPt:"Ulan Bator",               continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇲🇲", en:"Myanmar",             pt:"Myanmar",              capital:"Naypyidaw",                capitalPt:"Naypyidaw",                continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇳🇵", en:"Nepal",               pt:"Nepal",                capital:"Kathmandu",                capitalPt:"Catmandu",                 continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇰🇵", en:"North Korea",         pt:"Coreia do Norte",      capital:"Pyongyang",                capitalPt:"Pyongyang",                continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇴🇲", en:"Oman",                pt:"Omã",                  capital:"Muscat",                   capitalPt:"Mascate",                  continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇵🇰", en:"Pakistan",            pt:"Paquistão",            capital:"Islamabad",                capitalPt:"Islamabade",               continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇵🇸", en:"Palestine",           pt:"Palestina",            capital:"Ramallah",                 capitalPt:"Ramallah",                 continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇵🇭", en:"Philippines",         pt:"Filipinas",            capital:"Manila",                   capitalPt:"Manila",                   continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇶🇦", en:"Qatar",               pt:"Catar",                capital:"Doha",                     capitalPt:"Doha",                     continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇸🇦", en:"Saudi Arabia",        pt:"Arábia Saudita",       capital:"Riyadh",                   capitalPt:"Riade",                    continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇸🇬", en:"Singapore",           pt:"Singapura",            capital:"Singapore",                capitalPt:"Singapura",                continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇰🇷", en:"South Korea",         pt:"Coreia do Sul",        capital:"Seoul",                    capitalPt:"Seul",                     continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇱🇰", en:"Sri Lanka",           pt:"Sri Lanka",            capital:"Sri Jayawardenepura Kotte",capitalPt:"Sri Jayawardenepura Kotte",continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇸🇾", en:"Syria",               pt:"Síria",                capital:"Damascus",                 capitalPt:"Damasco",                  continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇹🇼", en:"Taiwan",              pt:"Taiwan",               capital:"Taipei",                   capitalPt:"Taipé",                    continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇹🇯", en:"Tajikistan",          pt:"Tajiquistão",          capital:"Dushanbe",                 capitalPt:"Dushanbe",                 continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇹🇭", en:"Thailand",            pt:"Tailândia",            capital:"Bangkok",                  capitalPt:"Bangcoc",                  continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇹🇱", en:"Timor-Leste",         pt:"Timor-Leste",          capital:"Dili",                     capitalPt:"Díli",                     continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇹🇷", en:"Turkey",              pt:"Turquia",              capital:"Ankara",                   capitalPt:"Ancara",                   continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇹🇲", en:"Turkmenistan",        pt:"Turcomenistão",        capital:"Ashgabat",                 capitalPt:"Asgabate",                 continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇦🇪", en:"UAE",                 pt:"Emirados Árabes",      capital:"Abu Dhabi",                capitalPt:"Abu Dhabi",                continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇺🇿", en:"Uzbekistan",          pt:"Uzbequistão",          capital:"Tashkent",                 capitalPt:"Tasquente",                continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇻🇳", en:"Vietnam",             pt:"Vietnã",               capital:"Hanoi",                    capitalPt:"Hanói",                    continent:"Asia",    continentPt:"Ásia"    },
  { emoji:"🇾🇪", en:"Yemen",               pt:"Iêmen",                capital:"Sana'a",                   capitalPt:"Sanaa",                    continent:"Asia",    continentPt:"Ásia"    },
  // Africa
  { emoji:"🇩🇿", en:"Algeria",             pt:"Argélia",              capital:"Algiers",                  capitalPt:"Argel",                    continent:"Africa",  continentPt:"África"  },
  { emoji:"🇦🇴", en:"Angola",              pt:"Angola",               capital:"Luanda",                   capitalPt:"Luanda",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇧🇯", en:"Benin",               pt:"Benim",                capital:"Porto-Novo",               capitalPt:"Porto-Novo",               continent:"Africa",  continentPt:"África"  },
  { emoji:"🇧🇼", en:"Botswana",            pt:"Botsuana",             capital:"Gaborone",                 capitalPt:"Gaborone",                 continent:"Africa",  continentPt:"África"  },
  { emoji:"🇧🇫", en:"Burkina Faso",        pt:"Burkina Faso",         capital:"Ouagadougou",              capitalPt:"Uagadugu",                 continent:"Africa",  continentPt:"África"  },
  { emoji:"🇧🇮", en:"Burundi",             pt:"Burundi",              capital:"Gitega",                   capitalPt:"Gitega",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇨🇲", en:"Cameroon",            pt:"Camarões",             capital:"Yaoundé",                  capitalPt:"Yaoundé",                  continent:"Africa",  continentPt:"África"  },
  { emoji:"🇨🇻", en:"Cape Verde",          pt:"Cabo Verde",           capital:"Praia",                    capitalPt:"Praia",                    continent:"Africa",  continentPt:"África"  },
  { emoji:"🇨🇫", en:"Central African Rep.",pt:"Rep. Centro-Africana", capital:"Bangui",                   capitalPt:"Bangui",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇹🇩", en:"Chad",                pt:"Chade",                capital:"N'Djamena",                capitalPt:"N'Djamena",                continent:"Africa",  continentPt:"África"  },
  { emoji:"🇰🇲", en:"Comoros",             pt:"Comores",              capital:"Moroni",                   capitalPt:"Moroni",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇨🇬", en:"Congo",               pt:"Congo",                capital:"Brazzaville",              capitalPt:"Brazzaville",              continent:"Africa",  continentPt:"África"  },
  { emoji:"🇨🇮", en:"Côte d'Ivoire",       pt:"Costa do Marfim",      capital:"Yamoussoukro",             capitalPt:"Yamoussoukro",             continent:"Africa",  continentPt:"África"  },
  { emoji:"🇩🇯", en:"Djibouti",            pt:"Djibuti",              capital:"Djibouti",                 capitalPt:"Djibuti",                  continent:"Africa",  continentPt:"África"  },
  { emoji:"🇪🇬", en:"Egypt",               pt:"Egito",                capital:"Cairo",                    capitalPt:"Cairo",                    continent:"Africa",  continentPt:"África"  },
  { emoji:"🇬🇶", en:"Equatorial Guinea",   pt:"Guiné Equatorial",     capital:"Malabo",                   capitalPt:"Malabo",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇪🇷", en:"Eritrea",             pt:"Eritreia",             capital:"Asmara",                   capitalPt:"Asmara",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇸🇿", en:"Eswatini",            pt:"Essuatíni",            capital:"Mbabane",                  capitalPt:"Mbabane",                  continent:"Africa",  continentPt:"África"  },
  { emoji:"🇪🇹", en:"Ethiopia",            pt:"Etiópia",              capital:"Addis Ababa",              capitalPt:"Adis Abeba",               continent:"Africa",  continentPt:"África"  },
  { emoji:"🇬🇦", en:"Gabon",               pt:"Gabão",                capital:"Libreville",               capitalPt:"Libreville",               continent:"Africa",  continentPt:"África"  },
  { emoji:"🇬🇲", en:"Gambia",              pt:"Gâmbia",               capital:"Banjul",                   capitalPt:"Banjul",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇬🇭", en:"Ghana",               pt:"Gana",                 capital:"Accra",                    capitalPt:"Acra",                     continent:"Africa",  continentPt:"África"  },
  { emoji:"🇬🇳", en:"Guinea",              pt:"Guiné",                capital:"Conakry",                  capitalPt:"Conacri",                  continent:"Africa",  continentPt:"África"  },
  { emoji:"🇬🇼", en:"Guinea-Bissau",       pt:"Guiné-Bissau",         capital:"Bissau",                   capitalPt:"Bissau",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇰🇪", en:"Kenya",               pt:"Quênia",               capital:"Nairobi",                  capitalPt:"Nairóbi",                  continent:"Africa",  continentPt:"África"  },
  { emoji:"🇱🇸", en:"Lesotho",             pt:"Lesoto",               capital:"Maseru",                   capitalPt:"Maseru",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇱🇷", en:"Liberia",             pt:"Libéria",              capital:"Monrovia",                 capitalPt:"Monróvia",                 continent:"Africa",  continentPt:"África"  },
  { emoji:"🇱🇾", en:"Libya",               pt:"Líbia",                capital:"Tripoli",                  capitalPt:"Trípoli",                  continent:"Africa",  continentPt:"África"  },
  { emoji:"🇲🇬", en:"Madagascar",          pt:"Madagáscar",           capital:"Antananarivo",             capitalPt:"Antananarivo",             continent:"Africa",  continentPt:"África"  },
  { emoji:"🇲🇼", en:"Malawi",              pt:"Malawi",               capital:"Lilongwe",                 capitalPt:"Lilongwe",                 continent:"Africa",  continentPt:"África"  },
  { emoji:"🇲🇱", en:"Mali",                pt:"Mali",                 capital:"Bamako",                   capitalPt:"Bamaco",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇲🇷", en:"Mauritania",          pt:"Mauritânia",           capital:"Nouakchott",               capitalPt:"Nuakchott",                continent:"Africa",  continentPt:"África"  },
  { emoji:"🇲🇺", en:"Mauritius",           pt:"Maurício",             capital:"Port Louis",               capitalPt:"Port Louis",               continent:"Africa",  continentPt:"África"  },
  { emoji:"🇲🇦", en:"Morocco",             pt:"Marrocos",             capital:"Rabat",                    capitalPt:"Rabat",                    continent:"Africa",  continentPt:"África"  },
  { emoji:"🇲🇿", en:"Mozambique",          pt:"Moçambique",           capital:"Maputo",                   capitalPt:"Maputo",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇳🇦", en:"Namibia",             pt:"Namíbia",              capital:"Windhoek",                 capitalPt:"Windhoek",                 continent:"Africa",  continentPt:"África"  },
  { emoji:"🇳🇪", en:"Niger",               pt:"Níger",                capital:"Niamey",                   capitalPt:"Niamey",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇳🇬", en:"Nigeria",             pt:"Nigéria",              capital:"Abuja",                    capitalPt:"Abuja",                    continent:"Africa",  continentPt:"África"  },
  { emoji:"🇷🇼", en:"Rwanda",              pt:"Ruanda",               capital:"Kigali",                   capitalPt:"Kigali",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇸🇹", en:"São Tomé & Príncipe", pt:"São Tomé e Príncipe",  capital:"São Tomé",                 capitalPt:"São Tomé",                 continent:"Africa",  continentPt:"África"  },
  { emoji:"🇸🇳", en:"Senegal",             pt:"Senegal",              capital:"Dakar",                    capitalPt:"Dacar",                    continent:"Africa",  continentPt:"África"  },
  { emoji:"🇸🇨", en:"Seychelles",          pt:"Seicheles",            capital:"Victoria",                 capitalPt:"Vitória",                  continent:"Africa",  continentPt:"África"  },
  { emoji:"🇸🇱", en:"Sierra Leone",        pt:"Serra Leoa",           capital:"Freetown",                 capitalPt:"Freetown",                 continent:"Africa",  continentPt:"África"  },
  { emoji:"🇸🇴", en:"Somalia",             pt:"Somália",              capital:"Mogadishu",                capitalPt:"Mogadíscio",               continent:"Africa",  continentPt:"África"  },
  { emoji:"🇿🇦", en:"South Africa",        pt:"África do Sul",        capital:"Pretoria",                 capitalPt:"Pretória",                 continent:"Africa",  continentPt:"África"  },
  { emoji:"🇸🇸", en:"South Sudan",         pt:"Sudão do Sul",         capital:"Juba",                     capitalPt:"Juba",                     continent:"Africa",  continentPt:"África"  },
  { emoji:"🇸🇩", en:"Sudan",               pt:"Sudão",                capital:"Khartoum",                 capitalPt:"Cartum",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇹🇿", en:"Tanzania",            pt:"Tanzânia",             capital:"Dodoma",                   capitalPt:"Dodoma",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇹🇬", en:"Togo",                pt:"Togo",                 capital:"Lomé",                     capitalPt:"Lomé",                     continent:"Africa",  continentPt:"África"  },
  { emoji:"🇹🇳", en:"Tunisia",             pt:"Tunísia",              capital:"Tunis",                    capitalPt:"Túnis",                    continent:"Africa",  continentPt:"África"  },
  { emoji:"🇺🇬", en:"Uganda",              pt:"Uganda",               capital:"Kampala",                  capitalPt:"Campala",                  continent:"Africa",  continentPt:"África"  },
  { emoji:"🇿🇲", en:"Zambia",              pt:"Zâmbia",               capital:"Lusaka",                   capitalPt:"Lusaka",                   continent:"Africa",  continentPt:"África"  },
  { emoji:"🇿🇼", en:"Zimbabwe",            pt:"Zimbábue",             capital:"Harare",                   capitalPt:"Harare",                   continent:"Africa",  continentPt:"África"  },
  // America
  { emoji:"🇦🇬", en:"Antigua & Barbuda",   pt:"Antígua e Barbuda",    capital:"Saint John's",             capitalPt:"Saint John's",             continent:"America", continentPt:"América" },
  { emoji:"🇦🇷", en:"Argentina",           pt:"Argentina",            capital:"Buenos Aires",             capitalPt:"Buenos Aires",             continent:"America", continentPt:"América" },
  { emoji:"🇧🇸", en:"Bahamas",             pt:"Bahamas",              capital:"Nassau",                   capitalPt:"Nassau",                   continent:"America", continentPt:"América" },
  { emoji:"🇧🇧", en:"Barbados",            pt:"Barbados",             capital:"Bridgetown",               capitalPt:"Bridgetown",               continent:"America", continentPt:"América" },
  { emoji:"🇧🇿", en:"Belize",              pt:"Belize",               capital:"Belmopan",                 capitalPt:"Belmopan",                 continent:"America", continentPt:"América" },
  { emoji:"🇧🇴", en:"Bolivia",             pt:"Bolívia",              capital:"Sucre",                    capitalPt:"Sucre",                    continent:"America", continentPt:"América" },
  { emoji:"🇧🇷", en:"Brazil",              pt:"Brasil",               capital:"Brasília",                 capitalPt:"Brasília",                 continent:"America", continentPt:"América" },
  { emoji:"🇨🇦", en:"Canada",              pt:"Canadá",               capital:"Ottawa",                   capitalPt:"Ottawa",                   continent:"America", continentPt:"América" },
  { emoji:"🇨🇱", en:"Chile",               pt:"Chile",                capital:"Santiago",                 capitalPt:"Santiago",                 continent:"America", continentPt:"América" },
  { emoji:"🇨🇴", en:"Colombia",            pt:"Colômbia",             capital:"Bogotá",                   capitalPt:"Bogotá",                   continent:"America", continentPt:"América" },
  { emoji:"🇨🇷", en:"Costa Rica",          pt:"Costa Rica",           capital:"San José",                 capitalPt:"San José",                 continent:"America", continentPt:"América" },
  { emoji:"🇨🇺", en:"Cuba",                pt:"Cuba",                 capital:"Havana",                   capitalPt:"Havana",                   continent:"America", continentPt:"América" },
  { emoji:"🇩🇲", en:"Dominica",            pt:"Dominica",             capital:"Roseau",                   capitalPt:"Roseau",                   continent:"America", continentPt:"América" },
  { emoji:"🇩🇴", en:"Dominican Republic",  pt:"República Dominicana", capital:"Santo Domingo",            capitalPt:"Santo Domingo",            continent:"America", continentPt:"América" },
  { emoji:"🇪🇨", en:"Ecuador",             pt:"Equador",              capital:"Quito",                    capitalPt:"Quito",                    continent:"America", continentPt:"América" },
  { emoji:"🇸🇻", en:"El Salvador",         pt:"El Salvador",          capital:"San Salvador",             capitalPt:"San Salvador",             continent:"America", continentPt:"América" },
  { emoji:"🇬🇩", en:"Grenada",             pt:"Granada",              capital:"Saint George's",           capitalPt:"Saint George's",           continent:"America", continentPt:"América" },
  { emoji:"🇬🇹", en:"Guatemala",           pt:"Guatemala",            capital:"Guatemala City",           capitalPt:"Cidade da Guatemala",      continent:"America", continentPt:"América" },
  { emoji:"🇬🇾", en:"Guyana",              pt:"Guiana",               capital:"Georgetown",               capitalPt:"Georgetown",               continent:"America", continentPt:"América" },
  { emoji:"🇭🇹", en:"Haiti",               pt:"Haiti",                capital:"Port-au-Prince",           capitalPt:"Porto Príncipe",           continent:"America", continentPt:"América" },
  { emoji:"🇭🇳", en:"Honduras",            pt:"Honduras",             capital:"Tegucigalpa",              capitalPt:"Tegucigalpa",              continent:"America", continentPt:"América" },
  { emoji:"🇯🇲", en:"Jamaica",             pt:"Jamaica",              capital:"Kingston",                 capitalPt:"Kingston",                 continent:"America", continentPt:"América" },
  { emoji:"🇲🇽", en:"Mexico",              pt:"México",               capital:"Mexico City",              capitalPt:"Cidade do México",         continent:"America", continentPt:"América" },
  { emoji:"🇳🇮", en:"Nicaragua",           pt:"Nicarágua",            capital:"Managua",                  capitalPt:"Manágua",                  continent:"America", continentPt:"América" },
  { emoji:"🇵🇦", en:"Panama",              pt:"Panamá",               capital:"Panama City",              capitalPt:"Cidade do Panamá",         continent:"America", continentPt:"América" },
  { emoji:"🇵🇾", en:"Paraguay",            pt:"Paraguai",             capital:"Asunción",                 capitalPt:"Assunção",                 continent:"America", continentPt:"América" },
  { emoji:"🇵🇪", en:"Peru",                pt:"Peru",                 capital:"Lima",                     capitalPt:"Lima",                     continent:"America", continentPt:"América" },
  { emoji:"🇰🇳", en:"Saint Kitts & Nevis", pt:"São Cristóvão e Névis",capital:"Basseterre",               capitalPt:"Basseterre",               continent:"America", continentPt:"América" },
  { emoji:"🇱🇨", en:"Saint Lucia",         pt:"Santa Lúcia",          capital:"Castries",                 capitalPt:"Castries",                 continent:"America", continentPt:"América" },
  { emoji:"🇻🇨", en:"St. Vincent & Grenadines",pt:"São Vicente e Granadinas",capital:"Kingstown",         capitalPt:"Kingstown",                continent:"America", continentPt:"América" },
  { emoji:"🇸🇷", en:"Suriname",            pt:"Suriname",             capital:"Paramaribo",               capitalPt:"Paramaribo",               continent:"America", continentPt:"América" },
  { emoji:"🇹🇹", en:"Trinidad & Tobago",   pt:"Trinidad e Tobago",    capital:"Port of Spain",            capitalPt:"Porto de Espanha",         continent:"America", continentPt:"América" },
  { emoji:"🇺🇸", en:"United States",       pt:"Estados Unidos",       capital:"Washington D.C.",          capitalPt:"Washington D.C.",          continent:"America", continentPt:"América" },
  { emoji:"🇺🇾", en:"Uruguay",             pt:"Uruguai",              capital:"Montevideo",               capitalPt:"Montevidéu",               continent:"America", continentPt:"América" },
  { emoji:"🇻🇪", en:"Venezuela",           pt:"Venezuela",            capital:"Caracas",                  capitalPt:"Caracas",                  continent:"America", continentPt:"América" },
  // Oceania
  { emoji:"🇦🇺", en:"Australia",           pt:"Austrália",            capital:"Canberra",                 capitalPt:"Camberra",                 continent:"Oceania", continentPt:"Oceania" },
  { emoji:"🇫🇯", en:"Fiji",                pt:"Fiji",                 capital:"Suva",                     capitalPt:"Suva",                     continent:"Oceania", continentPt:"Oceania" },
  { emoji:"🇰🇮", en:"Kiribati",            pt:"Kiribati",             capital:"South Tarawa",             capitalPt:"Tarawa do Sul",            continent:"Oceania", continentPt:"Oceania" },
  { emoji:"🇲🇭", en:"Marshall Islands",    pt:"Ilhas Marshall",       capital:"Majuro",                   capitalPt:"Majuro",                   continent:"Oceania", continentPt:"Oceania" },
  { emoji:"🇫🇲", en:"Micronesia",          pt:"Micronésia",           capital:"Palikir",                  capitalPt:"Palikir",                  continent:"Oceania", continentPt:"Oceania" },
  { emoji:"🇳🇷", en:"Nauru",               pt:"Nauru",                capital:"Yaren",                    capitalPt:"Yaren",                    continent:"Oceania", continentPt:"Oceania" },
  { emoji:"🇳🇿", en:"New Zealand",         pt:"Nova Zelândia",        capital:"Wellington",               capitalPt:"Wellington",               continent:"Oceania", continentPt:"Oceania" },
  { emoji:"🇵🇼", en:"Palau",               pt:"Palau",                capital:"Ngerulmud",                capitalPt:"Ngerulmud",                continent:"Oceania", continentPt:"Oceania" },
  { emoji:"🇵🇬", en:"Papua New Guinea",    pt:"Papua Nova Guiné",     capital:"Port Moresby",             capitalPt:"Port Moresby",             continent:"Oceania", continentPt:"Oceania" },
  { emoji:"🇼🇸", en:"Samoa",               pt:"Samoa",                capital:"Apia",                     capitalPt:"Ápia",                     continent:"Oceania", continentPt:"Oceania" },
  { emoji:"🇸🇧", en:"Solomon Islands",     pt:"Ilhas Salomão",        capital:"Honiara",                  capitalPt:"Honiara",                  continent:"Oceania", continentPt:"Oceania" },
  { emoji:"🇹🇴", en:"Tonga",               pt:"Tonga",                capital:"Nuku'alofa",               capitalPt:"Nuku'alofa",               continent:"Oceania", continentPt:"Oceania" },
  { emoji:"🇹🇻", en:"Tuvalu",              pt:"Tuvalu",               capital:"Funafuti",                 capitalPt:"Funafuti",                 continent:"Oceania", continentPt:"Oceania" },
  { emoji:"🇻🇺", en:"Vanuatu",             pt:"Vanuatu",              capital:"Port Vila",                capitalPt:"Port Vila",                continent:"Oceania", continentPt:"Oceania" },
];

// All UI strings
const i18n = {
  en: {
    appTitle: "World Flags",
    appSubtitle: "Flash Cards",
    pickRegion: "Pick a region to start",
    worldwide: "Worldwide",
    countries: "countries",
    flags: "flags",
    continent: "Continent",
    capital: "Capital",
    tapReveal: "Tap to reveal",
    next: "Next Flag →",
    finish: "Finish 🎉",
    changeRegion: "← Change Region",
    deckComplete: "Deck Complete!",
    reviewed: "You reviewed all",
    worldFlags: "world",
    playAgain: "Play Again",
    chooseRegion: "Choose Region",
    of: "/",
    regionNames: {
      Worldwide: "Worldwide", Europe: "Europe", Asia: "Asia",
      Africa: "Africa", America: "America", Oceania: "Oceania"
    }
  },
  pt: {
    appTitle: "Bandeiras do Mundo",
    appSubtitle: "Flash Cards",
    pickRegion: "Escolha uma região para começar",
    worldwide: "Mundo Todo",
    countries: "países",
    flags: "bandeiras",
    continent: "Continente",
    capital: "Capital",
    tapReveal: "Toque para revelar",
    next: "Próxima →",
    finish: "Concluir 🎉",
    changeRegion: "← Mudar Região",
    deckComplete: "Baralho Completo!",
    reviewed: "Você revisou todas as",
    worldFlags: "bandeiras do mundo",
    playAgain: "Jogar Novamente",
    chooseRegion: "Escolher Região",
    of: "/",
    regionNames: {
      Worldwide: "Mundo Todo", Europe: "Europa", Asia: "Ásia",
      Africa: "África", America: "América", Oceania: "Oceania"
    }
  }
};

const continentColors = {
  Worldwide: { bg: "#0f172a", accent: "#38bdf8", pill: "#1e3a5f" },
  Europe:    { bg: "#1a1035", accent: "#a78bfa", pill: "#2e1f5e" },
  Asia:      { bg: "#1a0e1a", accent: "#f472b6", pill: "#3d1c3d" },
  Africa:    { bg: "#1a1000", accent: "#fbbf24", pill: "#3d2800" },
  America:   { bg: "#0a1f0a", accent: "#4ade80", pill: "#142a14" },
  Oceania:   { bg: "#001a2e", accent: "#22d3ee", pill: "#002e4a" },
};

const regionEmojis = {
  Worldwide: "🌍", Europe: "🏰", Asia: "🏯",
  Africa: "🌿", America: "🗽", Oceania: "🌊"
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Language toggle button component
function LangToggle({ lang, onToggle }) {
  return (
    <button
      onClick={onToggle}
      style={{
        position: "absolute",
        top: "18px",
        right: "18px",
        background: "rgba(255,255,255,0.07)",
        border: "1.5px solid rgba(255,255,255,0.15)",
        borderRadius: "99px",
        padding: "6px 14px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "7px",
        transition: "background 0.2s",
        zIndex: 10,
      }}
    >
      <span style={{ fontSize: "16px" }}>{lang === "en" ? "🇧🇷" : "🇬🇧"}</span>
      <span style={{ fontSize: "12px", fontWeight: 700, color: "#e2e8f0", letterSpacing: "0.5px" }}>
        {lang === "en" ? "PT" : "EN"}
      </span>
    </button>
  );
}

export default function FlagFlashcardGame() {
  const [lang, setLang] = useState("en");
  const [region, setRegion] = useState(null);
  const [deck, setDeck] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const t = i18n[lang];

  const startGame = useCallback((r) => {
    const key = r === "Worldwide" || r === "Mundo Todo" ? "Worldwide" : r;
    const pool = key === "Worldwide"
      ? flags
      : flags.filter(f => f.continent === key || f.continentPt === key);
    setDeck(shuffle(pool));
    setIndex(0);
    setFlipped(false);
    setRegion(key);
  }, []);

  const handleFlip = () => { if (!flipped) setFlipped(true); };

  const handleNext = () => {
    if (index + 1 >= deck.length) {
      setFlipped(false);
      setIndex(deck.length);
      return;
    }
    setFlipped(false);
    setTimeout(() => setIndex(i => i + 1), 200);
  };

  const toggleLang = () => setLang(l => l === "en" ? "pt" : "en");

  const card = deck[index];
  const theme = region ? continentColors[region] : continentColors["Worldwide"];

  const regionCounts = {
    Worldwide: flags.length,
    Europe:  flags.filter(f => f.continent === "Europe").length,
    Asia:    flags.filter(f => f.continent === "Asia").length,
    Africa:  flags.filter(f => f.continent === "Africa").length,
    America: flags.filter(f => f.continent === "America").length,
    Oceania: flags.filter(f => f.continent === "Oceania").length,
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');
    * { box-sizing: border-box; }
    .reg-btn:hover { transform: scale(1.04) !important; box-shadow: 0 8px 28px rgba(0,0,0,0.35) !important; }
    .reg-btn:active { transform: scale(0.97) !important; }
    .action-btn:hover { opacity: 0.88; transform: scale(1.02); }
    .action-btn:active { transform: scale(0.97) !important; }
    .lang-btn:hover { background: rgba(255,255,255,0.13) !important; }
    @keyframes pulse { 0%,100%{opacity:1;transform:translateY(0)} 50%{opacity:0.45;transform:translateY(3px)} }
    @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  `;

  const root = {
    minHeight: "100vh",
    background: region ? theme.bg : "#0f172a",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Outfit', 'Segoe UI', sans-serif",
    padding: "20px 16px",
    transition: "background 0.5s ease",
    position: "relative",
    overflow: "hidden",
  };

  const blob = {
    position: "absolute",
    top: "8%",
    left: "50%",
    transform: "translateX(-50%)",
    width: "360px",
    height: "360px",
    borderRadius: "50%",
    background: `radial-gradient(circle, ${theme.accent}16 0%, transparent 70%)`,
    pointerEvents: "none",
    transition: "background 0.5s ease",
  };

  // ── DONE SCREEN ──────────────────────────────────────────────────────────────
  if (region && index >= deck.length) {
    return (
      <div style={root}>
        <style>{css}</style>
        <div style={blob} />
        <LangToggle lang={lang} onToggle={toggleLang} />
        <div style={{ textAlign: "center", position: "relative", zIndex: 1, animation: "fadeUp 0.4s ease" }}>
          <div style={{ fontSize: "64px", marginBottom: "12px" }}>🎉</div>
          <div style={{ fontSize: "26px", fontWeight: 800, color: "#fff", marginBottom: "8px" }}>{t.deckComplete}</div>
          <div style={{ fontSize: "14px", color: "#94a3b8", marginBottom: "28px" }}>
            {t.reviewed} {deck.length} {region === "Worldwide" ? t.worldFlags : t.regionNames[region]} {lang === "pt" ? "bandeiras" : "flags"}
          </div>
          <button className="action-btn" onClick={() => startGame(region)}
            style={{ padding: "14px", borderRadius: "99px", background: theme.accent, color: "#000", fontWeight: 800, fontSize: "15px", border: "none", cursor: "pointer", marginBottom: "10px", display: "block", width: "260px", boxShadow: `0 4px 20px ${theme.accent}50` }}>
            {t.playAgain}
          </button>
          <button className="action-btn" onClick={() => setRegion(null)}
            style={{ padding: "14px", borderRadius: "99px", background: "transparent", color: "#94a3b8", fontWeight: 600, fontSize: "14px", border: "1.5px solid #334155", cursor: "pointer", width: "260px" }}>
            {t.chooseRegion}
          </button>
        </div>
      </div>
    );
  }

  // ── GAME SCREEN ──────────────────────────────────────────────────────────────
  if (region && card) {
    const countryName = lang === "en" ? card.en : card.pt;
    const capitalName = lang === "en" ? card.capital : card.capitalPt;
    const continentName = lang === "en" ? card.continent : card.continentPt;

    return (
      <div style={root}>
        <style>{css}</style>
        <div style={blob} />
        <LangToggle lang={lang} onToggle={toggleLang} />

        {/* Region label */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", zIndex: 1, position: "relative" }}>
          <span style={{ fontSize: "18px" }}>{regionEmojis[region]}</span>
          <span style={{ fontSize: "14px", fontWeight: 700, color: theme.accent }}>{t.regionNames[region]}</span>
        </div>

        {/* Progress */}
        <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "8px", zIndex: 1, position: "relative" }}>
          {index + 1} {t.of} {deck.length}
        </div>
        <div style={{ width: "300px", background: "#1e293b", borderRadius: "99px", height: "6px", marginBottom: "20px", overflow: "hidden", zIndex: 1, position: "relative" }}>
          <div style={{ height: "100%", borderRadius: "99px", background: theme.accent, width: `${((index + 1) / deck.length) * 100}%`, transition: "width 0.3s ease" }} />
        </div>

        {/* Flip card */}
        <div
          onClick={handleFlip}
          style={{ width: "300px", height: "340px", perspective: "1000px", cursor: flipped ? "default" : "pointer", position: "relative", zIndex: 1 }}
        >
          <div style={{
            width: "100%", height: "100%", position: "relative", transformStyle: "preserve-3d",
            transition: "transform 0.55s cubic-bezier(0.4,0.2,0.2,1)",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)"
          }}>
            {/* Front */}
            <div style={{
              position: "absolute", width: "100%", height: "100%", borderRadius: "22px",
              backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              background: "linear-gradient(145deg,#1e293b,#0f172a)",
              border: `2px solid ${theme.accent}30`,
              boxShadow: `0 20px 60px rgba(0,0,0,0.5),0 0 40px ${theme.accent}10`,
            }}>
              <div style={{ fontSize: "100px", lineHeight: 1, marginBottom: "16px", filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.4))" }}>{card.emoji}</div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ fontSize: "22px", animation: "pulse 2s infinite" }}>👆</div>
                <div style={{ fontSize: "13px", color: "#64748b", letterSpacing: "0.3px" }}>{t.tapReveal}</div>
              </div>
            </div>
            {/* Back */}
            <div style={{
              position: "absolute", width: "100%", height: "100%", borderRadius: "22px",
              backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              background: `linear-gradient(145deg,${theme.pill},#0f172a)`,
              border: `2px solid ${theme.accent}50`,
              boxShadow: `0 20px 60px rgba(0,0,0,0.5),0 0 40px ${theme.accent}20`,
              transform: "rotateY(180deg)",
            }}>
              <div style={{ fontSize: "60px", marginBottom: "10px" }}>{card.emoji}</div>
              <div style={{ fontSize: "24px", fontWeight: 800, color: "#fff", textAlign: "center", marginBottom: "6px", padding: "0 20px" }}>{countryName}</div>
              <div style={{ width: "40px", height: "2px", background: theme.accent, borderRadius: "2px", margin: "10px auto" }} />
              <div style={{ fontSize: "11px", fontWeight: 700, color: theme.accent, textTransform: "uppercase", letterSpacing: "1px" }}>{t.continent}</div>
              <div style={{ fontSize: "14px", color: "#cbd5e1", fontWeight: 500, marginTop: "2px" }}>{continentName}</div>
              <div style={{ fontSize: "11px", fontWeight: 700, color: theme.accent, textTransform: "uppercase", letterSpacing: "1px", marginTop: "10px" }}>{t.capital}</div>
              <div style={{ fontSize: "14px", color: "#cbd5e1", fontWeight: 500, marginTop: "2px", textAlign: "center", padding: "0 16px" }}>{capitalName}</div>
            </div>
          </div>
        </div>

        {flipped && (
          <button className="action-btn" onClick={handleNext}
            style={{ marginTop: "20px", padding: "14px 32px", borderRadius: "99px", background: theme.accent, color: "#000", fontWeight: 800, fontSize: "15px", border: "none", cursor: "pointer", zIndex: 1, position: "relative", boxShadow: `0 4px 20px ${theme.accent}50`, animation: "fadeUp 0.25s ease" }}>
            {index + 1 >= deck.length ? t.finish : t.next}
          </button>
        )}

        <button className="action-btn" onClick={() => setRegion(null)}
          style={{ marginTop: "14px", background: "transparent", border: "none", color: "#64748b", fontSize: "13px", cursor: "pointer", zIndex: 1, position: "relative", letterSpacing: "0.3px" }}>
          {t.changeRegion}
        </button>
      </div>
    );
  }

  // ── HOME / REGION PICKER ─────────────────────────────────────────────────────
  return (
    <div style={root}>
      <style>{css}</style>
      <div style={blob} />
      <LangToggle lang={lang} onToggle={toggleLang} />

      <div style={{ textAlign: "center", marginBottom: "28px", position: "relative", zIndex: 1 }}>
        <p style={{ fontSize: "12px", color: "#94a3b8", letterSpacing: "1px", textTransform: "uppercase", margin: "0 0 4px" }}>{t.appSubtitle}</p>
        <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#fff", letterSpacing: "-0.5px", margin: 0 }}>{t.appTitle} 🌐</h1>
        <p style={{ fontSize: "14px", color: "#64748b", marginTop: "6px" }}>{t.pickRegion}</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", width: "100%", maxWidth: "340px", position: "relative", zIndex: 1 }}>
        {/* Worldwide — full width */}
        <button className="reg-btn" onClick={() => startGame("Worldwide")}
          style={{ gridColumn: "span 2", background: "linear-gradient(135deg,#1e3a5f,#0f2d4a)", border: "1.5px solid #38bdf840", borderRadius: "14px", padding: "16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", transition: "transform 0.18s,box-shadow 0.18s" }}>
          <span style={{ fontSize: "28px" }}>🌍</span>
          <div>
            <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>{t.regionNames.Worldwide}</div>
            <div style={{ fontSize: "12px", color: "#38bdf8", fontWeight: 500 }}>{regionCounts.Worldwide} {t.countries}</div>
          </div>
        </button>

        {["Europe","Asia","Africa","America","Oceania"].map(r => (
          <button key={r} className="reg-btn" onClick={() => startGame(r)}
            style={{ background: continentColors[r].pill, border: `1.5px solid ${continentColors[r].accent}30`, borderRadius: "14px", padding: "16px 12px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", transition: "transform 0.18s,box-shadow 0.18s", color: "#fff" }}>
            <span style={{ fontSize: "26px" }}>{regionEmojis[r]}</span>
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#e2e8f0" }}>{t.regionNames[r]}</span>
            <span style={{ fontSize: "11px", color: continentColors[r].accent, fontWeight: 500 }}>{regionCounts[r]} {t.flags}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
