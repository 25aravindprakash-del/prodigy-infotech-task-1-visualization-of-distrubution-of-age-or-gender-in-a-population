const POPULATION_DATA = [
  {
    "name": "India",
    "code": "IND",
    "region": "South Asia",
    "income": "Lower middle income",
    "pop1960": 435990338,
    "pop1990": 864972221,
    "pop2024": 1450935791,
    "growth": 232.79
  },
  {
    "name": "China",
    "code": "CHN",
    "region": "East Asia & Pacific",
    "income": "Upper middle income",
    "pop1960": 667070000,
    "pop1990": 1135185000,
    "pop2024": 1408975000,
    "growth": 111.22
  },
  {
    "name": "United States",
    "code": "USA",
    "region": "North America",
    "income": "High income",
    "pop1960": 180671000,
    "pop1990": 249623000,
    "pop2024": 340110988,
    "growth": 88.25
  },
  {
    "name": "Indonesia",
    "code": "IDN",
    "region": "East Asia & Pacific",
    "income": "Upper middle income",
    "pop1960": 88296070,
    "pop1990": 183501098,
    "pop2024": 283487931,
    "growth": 221.07
  },
  {
    "name": "Pakistan",
    "code": "PAK",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Lower middle income",
    "pop1960": 45709310,
    "pop1990": 116155576,
    "pop2024": 251269164,
    "growth": 449.71
  },
  {
    "name": "Nigeria",
    "code": "NGA",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 45053782,
    "pop1990": 97120925,
    "pop2024": 232679478,
    "growth": 416.45
  },
  {
    "name": "Brazil",
    "code": "BRA",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 72388126,
    "pop1990": 149143223,
    "pop2024": 211998573,
    "growth": 192.86
  },
  {
    "name": "Bangladesh",
    "code": "BGD",
    "region": "South Asia",
    "income": "Lower middle income",
    "pop1960": 51828660,
    "pop1990": 111633717,
    "pop2024": 173562364,
    "growth": 234.88
  },
  {
    "name": "Russian Federation",
    "code": "RUS",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 119897000,
    "pop1990": 147969406,
    "pop2024": 143533851,
    "growth": 19.71
  },
  {
    "name": "Ethiopia",
    "code": "ETH",
    "region": "Sub-Saharan Africa",
    "income": "Not Classified",
    "pop1960": 21376693,
    "pop1990": 47609755,
    "pop2024": 132059767,
    "growth": 517.77
  },
  {
    "name": "Mexico",
    "code": "MEX",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 36724615,
    "pop1990": 82820170,
    "pop2024": 130861007,
    "growth": 256.33
  },
  {
    "name": "Japan",
    "code": "JPN",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 93216000,
    "pop1990": 123478000,
    "pop2024": 123975371,
    "growth": 33.0
  },
  {
    "name": "Egypt, Arab Rep.",
    "code": "EGY",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Lower middle income",
    "pop1960": 26896479,
    "pop1990": 58396618,
    "pop2024": 116538258,
    "growth": 333.28
  },
  {
    "name": "Philippines",
    "code": "PHL",
    "region": "East Asia & Pacific",
    "income": "Lower middle income",
    "pop1960": 27891897,
    "pop1990": 62854666,
    "pop2024": 115843670,
    "growth": 315.33
  },
  {
    "name": "Congo, Dem. Rep.",
    "code": "COD",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 15264846,
    "pop1990": 36684063,
    "pop2024": 109276265,
    "growth": 615.87
  },
  {
    "name": "Viet Nam",
    "code": "VNM",
    "region": "East Asia & Pacific",
    "income": "Lower middle income",
    "pop1960": 32531933,
    "pop1990": 65504552,
    "pop2024": 100987686,
    "growth": 210.43
  },
  {
    "name": "Iran, Islamic Rep.",
    "code": "IRN",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Upper middle income",
    "pop1960": 21470434,
    "pop1990": 58380092,
    "pop2024": 91567738,
    "growth": 326.48
  },
  {
    "name": "Turkiye",
    "code": "TUR",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 28329898,
    "pop1990": 56015628,
    "pop2024": 85518661,
    "growth": 201.87
  },
  {
    "name": "Germany",
    "code": "DEU",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 72814900,
    "pop1990": 79433029,
    "pop2024": 83510950,
    "growth": 14.69
  },
  {
    "name": "Thailand",
    "code": "THA",
    "region": "East Asia & Pacific",
    "income": "Upper middle income",
    "pop1960": 26851747,
    "pop1990": 54738329,
    "pop2024": 71668011,
    "growth": 166.9
  },
  {
    "name": "United Kingdom",
    "code": "GBR",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 52400000,
    "pop1990": 57247586,
    "pop2024": 69226000,
    "growth": 32.11
  },
  {
    "name": "Tanzania",
    "code": "TZA",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 9901419,
    "pop1990": 26110207,
    "pop2024": 68560157,
    "growth": 592.43
  },
  {
    "name": "France",
    "code": "FRA",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 47412964,
    "pop1990": 58261012,
    "pop2024": 68516699,
    "growth": 44.51
  },
  {
    "name": "South Africa",
    "code": "ZAF",
    "region": "Sub-Saharan Africa",
    "income": "Upper middle income",
    "pop1960": 16440172,
    "pop1990": 40746268,
    "pop2024": 64007187,
    "growth": 289.33
  },
  {
    "name": "Italy",
    "code": "ITA",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 50199700,
    "pop1990": 56719240,
    "pop2024": 58986023,
    "growth": 17.5
  },
  {
    "name": "Kenya",
    "code": "KEN",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 7695307,
    "pop1990": 22892651,
    "pop2024": 56432944,
    "growth": 633.34
  },
  {
    "name": "Myanmar",
    "code": "MMR",
    "region": "East Asia & Pacific",
    "income": "Lower middle income",
    "pop1960": 21730250,
    "pop1990": 39817251,
    "pop2024": 54500091,
    "growth": 150.8
  },
  {
    "name": "Colombia",
    "code": "COL",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 15606209,
    "pop1990": 32440069,
    "pop2024": 52886363,
    "growth": 238.88
  },
  {
    "name": "Korea, Rep.",
    "code": "KOR",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 25012374,
    "pop1990": 42869283,
    "pop2024": 51751065,
    "growth": 106.9
  },
  {
    "name": "Sudan",
    "code": "SDN",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 8364489,
    "pop1990": 22021481,
    "pop2024": 50448963,
    "growth": 503.13
  },
  {
    "name": "Uganda",
    "code": "UGA",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 7640973,
    "pop1990": 17569897,
    "pop2024": 50015092,
    "growth": 554.56
  },
  {
    "name": "Spain",
    "code": "ESP",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 30455000,
    "pop1990": 38867322,
    "pop2024": 48807137,
    "growth": 60.26
  },
  {
    "name": "Algeria",
    "code": "DZA",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Upper middle income",
    "pop1960": 11424922,
    "pop1990": 25375810,
    "pop2024": 46814308,
    "growth": 309.76
  },
  {
    "name": "Iraq",
    "code": "IRQ",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Upper middle income",
    "pop1960": 7022052,
    "pop1990": 17581206,
    "pop2024": 46042015,
    "growth": 555.68
  },
  {
    "name": "Argentina",
    "code": "ARG",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 20386045,
    "pop1990": 32755901,
    "pop2024": 45696159,
    "growth": 124.15
  },
  {
    "name": "Afghanistan",
    "code": "AFG",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Low income",
    "pop1960": 9035043,
    "pop1990": 12045660,
    "pop2024": 42647492,
    "growth": 372.02
  },
  {
    "name": "Canada",
    "code": "CAN",
    "region": "North America",
    "income": "High income",
    "pop1960": 17909356,
    "pop1990": 27691138,
    "pop2024": 41288599,
    "growth": 130.54
  },
  {
    "name": "Yemen, Rep.",
    "code": "YEM",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Low income",
    "pop1960": 5532301,
    "pop1990": 13887862,
    "pop2024": 40583164,
    "growth": 633.57
  },
  {
    "name": "Morocco",
    "code": "MAR",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Lower middle income",
    "pop1960": 11624933,
    "pop1990": 24375551,
    "pop2024": 38081173,
    "growth": 227.58
  },
  {
    "name": "Angola",
    "code": "AGO",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 5231654,
    "pop1990": 11626360,
    "pop2024": 37885849,
    "growth": 624.17
  },
  {
    "name": "Ukraine",
    "code": "UKR",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 42824093,
    "pop1990": 52054092,
    "pop2024": 37860221,
    "growth": -11.59
  },
  {
    "name": "Poland",
    "code": "POL",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 29637450,
    "pop1990": 38110782,
    "pop2024": 36554707,
    "growth": 23.34
  },
  {
    "name": "Uzbekistan",
    "code": "UZB",
    "region": "Europe & Central Asia",
    "income": "Lower middle income",
    "pop1960": 8209109,
    "pop1990": 20464956,
    "pop2024": 36361859,
    "growth": 342.95
  },
  {
    "name": "Malaysia",
    "code": "MYS",
    "region": "East Asia & Pacific",
    "income": "Upper middle income",
    "pop1960": 7956197,
    "pop1990": 17833171,
    "pop2024": 35557673,
    "growth": 346.92
  },
  {
    "name": "Saudi Arabia",
    "code": "SAU",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "High income",
    "pop1960": 2435403,
    "pop1990": 10640691,
    "pop2024": 35300280,
    "growth": 1349.46
  },
  {
    "name": "Mozambique",
    "code": "MOZ",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 6713695,
    "pop1990": 13094537,
    "pop2024": 34631766,
    "growth": 415.84
  },
  {
    "name": "Ghana",
    "code": "GHA",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 6961215,
    "pop1990": 15394648,
    "pop2024": 34427414,
    "growth": 394.56
  },
  {
    "name": "Peru",
    "code": "PER",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 10174127,
    "pop1990": 22014771,
    "pop2024": 34217848,
    "growth": 236.32
  },
  {
    "name": "Madagascar",
    "code": "MDG",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 5111029,
    "pop1990": 12055639,
    "pop2024": 31964956,
    "growth": 525.41
  },
  {
    "name": "Cote d'Ivoire",
    "code": "CIV",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 3673666,
    "pop1990": 12189778,
    "pop2024": 31934230,
    "growth": 769.27
  },
  {
    "name": "Nepal",
    "code": "NPL",
    "region": "South Asia",
    "income": "Lower middle income",
    "pop1960": 10123658,
    "pop1990": 19524573,
    "pop2024": 29651054,
    "growth": 192.89
  },
  {
    "name": "Cameroon",
    "code": "CMR",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 5159057,
    "pop1990": 11331821,
    "pop2024": 29123744,
    "growth": 464.52
  },
  {
    "name": "Venezuela, RB",
    "code": "VEN",
    "region": "Latin America & Caribbean",
    "income": "Not Classified",
    "pop1960": 8160090,
    "pop1990": 19827010,
    "pop2024": 28405543,
    "growth": 248.1
  },
  {
    "name": "Australia",
    "code": "AUS",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 10276477,
    "pop1990": 17065128,
    "pop2024": 27204809,
    "growth": 164.73
  },
  {
    "name": "Niger",
    "code": "NER",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 3505050,
    "pop1990": 8286059,
    "pop2024": 27032412,
    "growth": 671.24
  },
  {
    "name": "Korea, Dem. People's Rep.",
    "code": "PRK",
    "region": "East Asia & Pacific",
    "income": "Low income",
    "pop1960": 11722953,
    "pop1990": 21112137,
    "pop2024": 26498823,
    "growth": 126.04
  },
  {
    "name": "Syrian Arab Republic",
    "code": "SYR",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Low income",
    "pop1960": 4673500,
    "pop1990": 12579208,
    "pop2024": 24672760,
    "growth": 427.93
  },
  {
    "name": "Mali",
    "code": "MLI",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 5402550,
    "pop1990": 9178830,
    "pop2024": 24478595,
    "growth": 353.09
  },
  {
    "name": "Burkina Faso",
    "code": "BFA",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 4778621,
    "pop1990": 9159356,
    "pop2024": 23548781,
    "growth": 392.79
  },
  {
    "name": "Sri Lanka",
    "code": "LKA",
    "region": "South Asia",
    "income": "Lower middle income",
    "pop1960": 9661389,
    "pop1990": 16352458,
    "pop2024": 21916000,
    "growth": 126.84
  },
  {
    "name": "Malawi",
    "code": "MWI",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 3628134,
    "pop1990": 9545852,
    "pop2024": 21655286,
    "growth": 496.87
  },
  {
    "name": "Zambia",
    "code": "ZMB",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 3153729,
    "pop1990": 7786169,
    "pop2024": 21314956,
    "growth": 575.87
  },
  {
    "name": "Kazakhstan",
    "code": "KAZ",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 9429981,
    "pop1990": 17154054,
    "pop2024": 20592571,
    "growth": 118.37
  },
  {
    "name": "Chad",
    "code": "TCD",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 3049838,
    "pop1990": 5982833,
    "pop2024": 20299123,
    "growth": 565.58
  },
  {
    "name": "Chile",
    "code": "CHL",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 8153350,
    "pop1990": 13437176,
    "pop2024": 19764771,
    "growth": 142.41
  },
  {
    "name": "Romania",
    "code": "ROU",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 18406905,
    "pop1990": 23201835,
    "pop2024": 19069340,
    "growth": 3.6
  },
  {
    "name": "Somalia",
    "code": "SOM",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 2876331,
    "pop1990": 7082811,
    "pop2024": 19009151,
    "growth": 560.88
  },
  {
    "name": "Senegal",
    "code": "SEN",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 3340907,
    "pop1990": 7720523,
    "pop2024": 18501984,
    "growth": 453.8
  },
  {
    "name": "Guatemala",
    "code": "GTM",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 4063655,
    "pop1990": 9024773,
    "pop2024": 18406359,
    "growth": 352.95
  },
  {
    "name": "Ecuador",
    "code": "ECU",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 4590891,
    "pop1990": 10473673,
    "pop2024": 18135478,
    "growth": 295.03
  },
  {
    "name": "Netherlands",
    "code": "NLD",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 11486631,
    "pop1990": 14951510,
    "pop2024": 17994237,
    "growth": 56.65
  },
  {
    "name": "Cambodia",
    "code": "KHM",
    "region": "East Asia & Pacific",
    "income": "Lower middle income",
    "pop1960": 5449966,
    "pop1990": 7374752,
    "pop2024": 17638801,
    "growth": 223.65
  },
  {
    "name": "Zimbabwe",
    "code": "ZWE",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 3809389,
    "pop1990": 10137281,
    "pop2024": 16634373,
    "growth": 336.67
  },
  {
    "name": "Guinea",
    "code": "GIN",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 3556749,
    "pop1990": 6434374,
    "pop2024": 14754785,
    "growth": 314.84
  },
  {
    "name": "Benin",
    "code": "BEN",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 2517286,
    "pop1990": 5281479,
    "pop2024": 14462724,
    "growth": 474.54
  },
  {
    "name": "Rwanda",
    "code": "RWA",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 3022294,
    "pop1990": 7375307,
    "pop2024": 14256567,
    "growth": 371.71
  },
  {
    "name": "Burundi",
    "code": "BDI",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 2764258,
    "pop1990": 5587052,
    "pop2024": 14047786,
    "growth": 408.19
  },
  {
    "name": "Bolivia",
    "code": "BOL",
    "region": "Latin America & Caribbean",
    "income": "Lower middle income",
    "pop1960": 3702323,
    "pop1990": 7130142,
    "pop2024": 12413315,
    "growth": 235.28
  },
  {
    "name": "Tunisia",
    "code": "TUN",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Lower middle income",
    "pop1960": 4267288,
    "pop1990": 8324509,
    "pop2024": 12277109,
    "growth": 187.7
  },
  {
    "name": "South Sudan",
    "code": "SSD",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 2931559,
    "pop1990": 4737633,
    "pop2024": 11943408,
    "growth": 307.41
  },
  {
    "name": "Belgium",
    "code": "BEL",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 9153489,
    "pop1990": 9967379,
    "pop2024": 11876844,
    "growth": 29.75
  },
  {
    "name": "Haiti",
    "code": "HTI",
    "region": "Latin America & Caribbean",
    "income": "Lower middle income",
    "pop1960": 3858443,
    "pop1990": 6854441,
    "pop2024": 11772557,
    "growth": 205.11
  },
  {
    "name": "Jordan",
    "code": "JOR",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Lower middle income",
    "pop1960": 853471,
    "pop1990": 3621908,
    "pop2024": 11552876,
    "growth": 1253.63
  },
  {
    "name": "Dominican Republic",
    "code": "DOM",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 3268336,
    "pop1990": 7151166,
    "pop2024": 11427557,
    "growth": 249.64
  },
  {
    "name": "Cuba",
    "code": "CUB",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 7238081,
    "pop1990": 10631799,
    "pop2024": 10979783,
    "growth": 51.69
  },
  {
    "name": "Czechia",
    "code": "CZE",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 9602006,
    "pop1990": 10333355,
    "pop2024": 10882164,
    "growth": 13.33
  },
  {
    "name": "United Arab Emirates",
    "code": "ARE",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "High income",
    "pop1960": 131334,
    "pop1990": 1898220,
    "pop2024": 10876981,
    "growth": 8181.92
  },
  {
    "name": "Honduras",
    "code": "HND",
    "region": "Latin America & Caribbean",
    "income": "Lower middle income",
    "pop1960": 2062060,
    "pop1990": 4980488,
    "pop2024": 10825703,
    "growth": 424.99
  },
  {
    "name": "Portugal",
    "code": "PRT",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 8857716,
    "pop1990": 9983218,
    "pop2024": 10701636,
    "growth": 20.82
  },
  {
    "name": "Tajikistan",
    "code": "TJK",
    "region": "Europe & Central Asia",
    "income": "Lower middle income",
    "pop1960": 2112131,
    "pop1990": 5398768,
    "pop2024": 10590927,
    "growth": 401.43
  },
  {
    "name": "Papua New Guinea",
    "code": "PNG",
    "region": "East Asia & Pacific",
    "income": "Lower middle income",
    "pop1960": 1995110,
    "pop1990": 3896481,
    "pop2024": 10576502,
    "growth": 430.12
  },
  {
    "name": "Sweden",
    "code": "SWE",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 7484656,
    "pop1990": 8558835,
    "pop2024": 10569709,
    "growth": 41.22
  },
  {
    "name": "Greece",
    "code": "GRC",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 8331725,
    "pop1990": 10196792,
    "pop2024": 10388805,
    "growth": 24.69
  },
  {
    "name": "Azerbaijan",
    "code": "AZE",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 3894500,
    "pop1990": 7175200,
    "pop2024": 10202850,
    "growth": 161.98
  },
  {
    "name": "Israel",
    "code": "ISR",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "High income",
    "pop1960": 2114020,
    "pop1990": 4660000,
    "pop2024": 9974400,
    "growth": 371.82
  },
  {
    "name": "Hungary",
    "code": "HUN",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 9983512,
    "pop1990": 10373988,
    "pop2024": 9562314,
    "growth": -4.22
  },
  {
    "name": "Togo",
    "code": "TGO",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 1673110,
    "pop1990": 3998761,
    "pop2024": 9515236,
    "growth": 468.72
  },
  {
    "name": "Austria",
    "code": "AUT",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 7047539,
    "pop1990": 7677850,
    "pop2024": 9178482,
    "growth": 30.24
  },
  {
    "name": "Belarus",
    "code": "BLR",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 8198000,
    "pop1990": 10189348,
    "pop2024": 9133712,
    "growth": 11.41
  },
  {
    "name": "Switzerland",
    "code": "CHE",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 5327827,
    "pop1990": 6715519,
    "pop2024": 9034102,
    "growth": 69.56
  },
  {
    "name": "Sierra Leone",
    "code": "SLE",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 2268356,
    "pop1990": 4196828,
    "pop2024": 8642022,
    "growth": 280.98
  },
  {
    "name": "Lao PDR",
    "code": "LAO",
    "region": "East Asia & Pacific",
    "income": "Lower middle income",
    "pop1960": 2121514,
    "pop1990": 4311955,
    "pop2024": 7769819,
    "growth": 266.24
  },
  {
    "name": "Hong Kong SAR, China",
    "code": "HKG",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 3094840,
    "pop1990": 5704500,
    "pop2024": 7524100,
    "growth": 143.12
  },
  {
    "name": "Turkmenistan",
    "code": "TKM",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 1643457,
    "pop1990": 3760562,
    "pop2024": 7494498,
    "growth": 356.02
  },
  {
    "name": "Libya",
    "code": "LBY",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Upper middle income",
    "pop1960": 1492890,
    "pop1990": 4445239,
    "pop2024": 7381023,
    "growth": 394.41
  },
  {
    "name": "Kyrgyz Republic",
    "code": "KGZ",
    "region": "Europe & Central Asia",
    "income": "Lower middle income",
    "pop1960": 2172300,
    "pop1990": 4391236,
    "pop2024": 7224614,
    "growth": 232.58
  },
  {
    "name": "Paraguay",
    "code": "PRY",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 1883514,
    "pop1990": 4035747,
    "pop2024": 6929153,
    "growth": 267.88
  },
  {
    "name": "Nicaragua",
    "code": "NIC",
    "region": "Latin America & Caribbean",
    "income": "Lower middle income",
    "pop1960": 1782370,
    "pop1990": 4162559,
    "pop2024": 6916140,
    "growth": 288.03
  },
  {
    "name": "Serbia",
    "code": "SRB",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 6638992,
    "pop1990": 7897937,
    "pop2024": 6587202,
    "growth": -0.78
  },
  {
    "name": "Bulgaria",
    "code": "BGR",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 7867374,
    "pop1990": 8718289,
    "pop2024": 6444366,
    "growth": -18.09
  },
  {
    "name": "El Salvador",
    "code": "SLV",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 2791459,
    "pop1990": 5399726,
    "pop2024": 6338193,
    "growth": 127.06
  },
  {
    "name": "Congo, Rep.",
    "code": "COG",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 1056732,
    "pop1990": 2380560,
    "pop2024": 6332961,
    "growth": 499.3
  },
  {
    "name": "Singapore",
    "code": "SGP",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 1646400,
    "pop1990": 3047132,
    "pop2024": 6036860,
    "growth": 266.67
  },
  {
    "name": "Denmark",
    "code": "DNK",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 4579603,
    "pop1990": 5140939,
    "pop2024": 5976992,
    "growth": 30.51
  },
  {
    "name": "Lebanon",
    "code": "LBN",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Lower middle income",
    "pop1960": 1794406,
    "pop1990": 3595175,
    "pop2024": 5805962,
    "growth": 223.56
  },
  {
    "name": "Finland",
    "code": "FIN",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 4429634,
    "pop1990": 4986431,
    "pop2024": 5637214,
    "growth": 27.26
  },
  {
    "name": "Liberia",
    "code": "LBR",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 1139522,
    "pop1990": 2223667,
    "pop2024": 5612817,
    "growth": 392.56
  },
  {
    "name": "Norway",
    "code": "NOR",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 3581239,
    "pop1990": 4241473,
    "pop2024": 5572272,
    "growth": 55.6
  },
  {
    "name": "Slovak Republic",
    "code": "SVK",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 4068095,
    "pop1990": 5299187,
    "pop2024": 5422069,
    "growth": 33.28
  },
  {
    "name": "Ireland",
    "code": "IRL",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 2828600,
    "pop1990": 3513974,
    "pop2024": 5380257,
    "growth": 90.21
  },
  {
    "name": "New Zealand",
    "code": "NZL",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 2371800,
    "pop1990": 3329800,
    "pop2024": 5338500,
    "growth": 125.08
  },
  {
    "name": "Central African Republic",
    "code": "CAF",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 1702346,
    "pop1990": 2871910,
    "pop2024": 5330690,
    "growth": 213.14
  },
  {
    "name": "West Bank and Gaza",
    "code": "PSE",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Lower middle income",
    "pop1960": null,
    "pop1990": 1978248,
    "pop2024": 5289152,
    "growth": null
  },
  {
    "name": "Oman",
    "code": "OMN",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "High income",
    "pop1960": 530485,
    "pop1990": 1763954,
    "pop2024": 5281538,
    "growth": 895.61
  },
  {
    "name": "Mauritania",
    "code": "MRT",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 824298,
    "pop1990": 1951878,
    "pop2024": 5169395,
    "growth": 527.13
  },
  {
    "name": "Costa Rica",
    "code": "CRI",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 1327496,
    "pop1990": 3121706,
    "pop2024": 5129910,
    "growth": 286.44
  },
  {
    "name": "Kuwait",
    "code": "KWT",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "High income",
    "pop1960": 311060,
    "pop1990": 1684819,
    "pop2024": 4973861,
    "growth": 1499.0
  },
  {
    "name": "Panama",
    "code": "PAN",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 1126005,
    "pop1990": 2455583,
    "pop2024": 4515577,
    "growth": 301.03
  },
  {
    "name": "Croatia",
    "code": "HRV",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 4140181,
    "pop1990": 4777368,
    "pop2024": 3866300,
    "growth": -6.62
  },
  {
    "name": "Georgia",
    "code": "GEO",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 3645600,
    "pop1990": 4802000,
    "pop2024": 3673850,
    "growth": 0.77
  },
  {
    "name": "Eritrea",
    "code": "ERI",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 972547,
    "pop1990": 2032737,
    "pop2024": 3535603,
    "growth": 263.54
  },
  {
    "name": "Mongolia",
    "code": "MNG",
    "region": "East Asia & Pacific",
    "income": "Upper middle income",
    "pop1960": 977595,
    "pop1990": 2098710,
    "pop2024": 3524788,
    "growth": 260.56
  },
  {
    "name": "Uruguay",
    "code": "URY",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 2529957,
    "pop1990": 3104403,
    "pop2024": 3386588,
    "growth": 33.86
  },
  {
    "name": "Puerto Rico (US)",
    "code": "PRI",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 2358000,
    "pop1990": 3537000,
    "pop2024": 3203295,
    "growth": 35.85
  },
  {
    "name": "Bosnia and Herzegovina",
    "code": "BIH",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 3281381,
    "pop1990": 4448652,
    "pop2024": 3164253,
    "growth": -3.57
  },
  {
    "name": "Armenia",
    "code": "ARM",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 1863705,
    "pop1990": 3552128,
    "pop2024": 3033500,
    "growth": 62.77
  },
  {
    "name": "Namibia",
    "code": "NAM",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 591465,
    "pop1990": 1369303,
    "pop2024": 3030131,
    "growth": 412.31
  },
  {
    "name": "Lithuania",
    "code": "LTU",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 2778550,
    "pop1990": 3697838,
    "pop2024": 2888055,
    "growth": 3.94
  },
  {
    "name": "Qatar",
    "code": "QAT",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "High income",
    "pop1960": 36010,
    "pop1990": 440175,
    "pop2024": 2857822,
    "growth": 7836.19
  },
  {
    "name": "Jamaica",
    "code": "JAM",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 1650005,
    "pop1990": 2379877,
    "pop2024": 2839175,
    "growth": 72.07
  },
  {
    "name": "Gambia, The",
    "code": "GMB",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 398060,
    "pop1990": 1054696,
    "pop2024": 2759988,
    "growth": 593.36
  },
  {
    "name": "Albania",
    "code": "ALB",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 1608800,
    "pop1990": 3286542,
    "pop2024": 2714617,
    "growth": 68.74
  },
  {
    "name": "Gabon",
    "code": "GAB",
    "region": "Sub-Saharan Africa",
    "income": "Upper middle income",
    "pop1960": 512316,
    "pop1990": 983734,
    "pop2024": 2538952,
    "growth": 395.58
  },
  {
    "name": "Botswana",
    "code": "BWA",
    "region": "Sub-Saharan Africa",
    "income": "Upper middle income",
    "pop1960": 516165,
    "pop1990": 1305696,
    "pop2024": 2521139,
    "growth": 388.44
  },
  {
    "name": "Moldova",
    "code": "MDA",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 2058020,
    "pop1990": 2977912,
    "pop2024": 2389275,
    "growth": 16.1
  },
  {
    "name": "Lesotho",
    "code": "LSO",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 736500,
    "pop1990": 1809696,
    "pop2024": 2337423,
    "growth": 217.37
  },
  {
    "name": "Guinea-Bissau",
    "code": "GNB",
    "region": "Sub-Saharan Africa",
    "income": "Low income",
    "pop1960": 577633,
    "pop1990": 973669,
    "pop2024": 2201352,
    "growth": 281.1
  },
  {
    "name": "Slovenia",
    "code": "SVN",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 1584720,
    "pop1990": 1998161,
    "pop2024": 2126324,
    "growth": 34.18
  },
  {
    "name": "Equatorial Guinea",
    "code": "GNQ",
    "region": "Sub-Saharan Africa",
    "income": "Upper middle income",
    "pop1960": 269807,
    "pop1990": 474274,
    "pop2024": 1892516,
    "growth": 601.43
  },
  {
    "name": "Latvia",
    "code": "LVA",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 2120979,
    "pop1990": 2663151,
    "pop2024": 1862441,
    "growth": -12.19
  },
  {
    "name": "North Macedonia",
    "code": "MKD",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 1435059,
    "pop1990": 2063689,
    "pop2024": 1792179,
    "growth": 24.89
  },
  {
    "name": "Bahrain",
    "code": "BHR",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "High income",
    "pop1960": 165477,
    "pop1990": 514797,
    "pop2024": 1588670,
    "growth": 860.05
  },
  {
    "name": "Kosovo",
    "code": "XKX",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 984846,
    "pop1990": 1973790,
    "pop2024": 1527324,
    "growth": 55.08
  },
  {
    "name": "Timor-Leste",
    "code": "TLS",
    "region": "East Asia & Pacific",
    "income": "Lower middle income",
    "pop1960": 468118,
    "pop1990": 760345,
    "pop2024": 1400638,
    "growth": 199.21
  },
  {
    "name": "Estonia",
    "code": "EST",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 1211537,
    "pop1990": 1569174,
    "pop2024": 1371986,
    "growth": 13.24
  },
  {
    "name": "Trinidad and Tobago",
    "code": "TTO",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 844943,
    "pop1990": 1252208,
    "pop2024": 1368333,
    "growth": 61.94
  },
  {
    "name": "Cyprus",
    "code": "CYP",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 586490,
    "pop1990": 788351,
    "pop2024": 1358282,
    "growth": 131.6
  },
  {
    "name": "Mauritius",
    "code": "MUS",
    "region": "Sub-Saharan Africa",
    "income": "Upper middle income",
    "pop1960": 680331,
    "pop1990": 1058775,
    "pop2024": 1259509,
    "growth": 85.13
  },
  {
    "name": "Eswatini",
    "code": "SWZ",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 345337,
    "pop1990": 872428,
    "pop2024": 1242822,
    "growth": 259.89
  },
  {
    "name": "Djibouti",
    "code": "DJI",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "Lower middle income",
    "pop1960": 86024,
    "pop1990": 579538,
    "pop2024": 1168722,
    "growth": 1258.6
  },
  {
    "name": "Fiji",
    "code": "FJI",
    "region": "East Asia & Pacific",
    "income": "Upper middle income",
    "pop1960": 404887,
    "pop1990": 773316,
    "pop2024": 928784,
    "growth": 129.39
  },
  {
    "name": "Comoros",
    "code": "COM",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 197700,
    "pop1990": 444596,
    "pop2024": 866628,
    "growth": 338.36
  },
  {
    "name": "Guyana",
    "code": "GUY",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 569143,
    "pop1990": 749894,
    "pop2024": 831087,
    "growth": 46.02
  },
  {
    "name": "Solomon Islands",
    "code": "SLB",
    "region": "East Asia & Pacific",
    "income": "Lower middle income",
    "pop1960": 139688,
    "pop1990": 331435,
    "pop2024": 819198,
    "growth": 486.45
  },
  {
    "name": "Bhutan",
    "code": "BTN",
    "region": "South Asia",
    "income": "Lower middle income",
    "pop1960": 224084,
    "pop1990": 589287,
    "pop2024": 791524,
    "growth": 253.23
  },
  {
    "name": "Macao SAR, China",
    "code": "MAC",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 173315,
    "pop1990": 334950,
    "pop2024": 687000,
    "growth": 296.39
  },
  {
    "name": "Luxembourg",
    "code": "LUX",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 313970,
    "pop1990": 381850,
    "pop2024": 677717,
    "growth": 115.85
  },
  {
    "name": "Suriname",
    "code": "SUR",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 263918,
    "pop1990": 412493,
    "pop2024": 634431,
    "growth": 140.39
  },
  {
    "name": "Montenegro",
    "code": "MNE",
    "region": "Europe & Central Asia",
    "income": "Upper middle income",
    "pop1960": 480579,
    "pop1990": 606372,
    "pop2024": 623831,
    "growth": 29.81
  },
  {
    "name": "Malta",
    "code": "MLT",
    "region": "Middle East, North Africa, Afghanistan & Pakistan",
    "income": "High income",
    "pop1960": 326550,
    "pop1990": 354170,
    "pop2024": 574346,
    "growth": 75.88
  },
  {
    "name": "Maldives",
    "code": "MDV",
    "region": "South Asia",
    "income": "Upper middle income",
    "pop1960": 91189,
    "pop1990": 224762,
    "pop2024": 527799,
    "growth": 478.8
  },
  {
    "name": "Cabo Verde",
    "code": "CPV",
    "region": "Sub-Saharan Africa",
    "income": "Upper middle income",
    "pop1960": 210024,
    "pop1990": 375428,
    "pop2024": 524877,
    "growth": 149.91
  },
  {
    "name": "Brunei Darussalam",
    "code": "BRN",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 88347,
    "pop1990": 255292,
    "pop2024": 462721,
    "growth": 423.75
  },
  {
    "name": "Belize",
    "code": "BLZ",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 91318,
    "pop1990": 183076,
    "pop2024": 417072,
    "growth": 356.72
  },
  {
    "name": "Iceland",
    "code": "ISL",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 175574,
    "pop1990": 254826,
    "pop2024": 404610,
    "growth": 130.45
  },
  {
    "name": "Bahamas, The",
    "code": "BHS",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 116317,
    "pop1990": 275945,
    "pop2024": 401283,
    "growth": 244.99
  },
  {
    "name": "Vanuatu",
    "code": "VUT",
    "region": "East Asia & Pacific",
    "income": "Lower middle income",
    "pop1960": 64431,
    "pop1990": 148063,
    "pop2024": 327777,
    "growth": 408.73
  },
  {
    "name": "New Caledonia",
    "code": "NCL",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 79819,
    "pop1990": 176456,
    "pop2024": 292639,
    "growth": 266.63
  },
  {
    "name": "Barbados",
    "code": "BRB",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 230893,
    "pop1990": 258582,
    "pop2024": 282467,
    "growth": 22.34
  },
  {
    "name": "French Polynesia",
    "code": "PYF",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 83671,
    "pop1990": 203776,
    "pop2024": 281807,
    "growth": 236.8
  },
  {
    "name": "Sao Tome and Principe",
    "code": "STP",
    "region": "Sub-Saharan Africa",
    "income": "Lower middle income",
    "pop1960": 68012,
    "pop1990": 122980,
    "pop2024": 235536,
    "growth": 246.32
  },
  {
    "name": "Samoa",
    "code": "WSM",
    "region": "East Asia & Pacific",
    "income": "Upper middle income",
    "pop1960": 112490,
    "pop1990": 169042,
    "pop2024": 218019,
    "growth": 93.81
  },
  {
    "name": "St. Lucia",
    "code": "LCA",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 92585,
    "pop1990": 137857,
    "pop2024": 179744,
    "growth": 94.14
  },
  {
    "name": "Channel Islands",
    "code": "CHI",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 110808,
    "pop1990": 143087,
    "pop2024": 168126,
    "growth": 51.73
  },
  {
    "name": "Guam",
    "code": "GUM",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 69525,
    "pop1990": 138610,
    "pop2024": 167777,
    "growth": 141.32
  },
  {
    "name": "Curacao",
    "code": "CUW",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 124826,
    "pop1990": 145400,
    "pop2024": 155900,
    "growth": 24.89
  },
  {
    "name": "Kiribati",
    "code": "KIR",
    "region": "East Asia & Pacific",
    "income": "Lower middle income",
    "pop1960": 47157,
    "pop1990": 74855,
    "pop2024": 134518,
    "growth": 185.26
  },
  {
    "name": "Seychelles",
    "code": "SYC",
    "region": "Sub-Saharan Africa",
    "income": "High income",
    "pop1960": 41700,
    "pop1990": 69507,
    "pop2024": 121354,
    "growth": 191.02
  },
  {
    "name": "Grenada",
    "code": "GRD",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 94058,
    "pop1990": 99957,
    "pop2024": 117207,
    "growth": 24.61
  },
  {
    "name": "Micronesia, Fed. Sts.",
    "code": "FSM",
    "region": "East Asia & Pacific",
    "income": "Lower middle income",
    "pop1960": 43061,
    "pop1990": 100888,
    "pop2024": 113160,
    "growth": 162.79
  },
  {
    "name": "Aruba",
    "code": "ABW",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 54922,
    "pop1990": 62753,
    "pop2024": 107624,
    "growth": 95.96
  },
  {
    "name": "Virgin Islands (U.S.)",
    "code": "VIR",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 32500,
    "pop1990": 103963,
    "pop2024": 104377,
    "growth": 221.16
  },
  {
    "name": "Tonga",
    "code": "TON",
    "region": "East Asia & Pacific",
    "income": "Upper middle income",
    "pop1960": 66170,
    "pop1990": 99700,
    "pop2024": 104175,
    "growth": 57.44
  },
  {
    "name": "St. Vincent and the Grenadines",
    "code": "VCT",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 84388,
    "pop1990": 111812,
    "pop2024": 100616,
    "growth": 19.23
  },
  {
    "name": "Antigua and Barbuda",
    "code": "ATG",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 55603,
    "pop1990": 63066,
    "pop2024": 93772,
    "growth": 68.65
  },
  {
    "name": "Isle of Man",
    "code": "IMN",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 48868,
    "pop1990": 68916,
    "pop2024": 84160,
    "growth": 72.22
  },
  {
    "name": "Andorra",
    "code": "AND",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 9510,
    "pop1990": 52597,
    "pop2024": 81938,
    "growth": 761.6
  },
  {
    "name": "Cayman Islands",
    "code": "CYM",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 8428,
    "pop1990": 25999,
    "pop2024": 74457,
    "growth": 783.45
  },
  {
    "name": "Dominica",
    "code": "DMA",
    "region": "Latin America & Caribbean",
    "income": "Upper middle income",
    "pop1960": 59372,
    "pop1990": 69627,
    "pop2024": 66205,
    "growth": 11.51
  },
  {
    "name": "Bermuda",
    "code": "BMU",
    "region": "North America",
    "income": "High income",
    "pop1960": 42208,
    "pop1990": 57559,
    "pop2024": 64636,
    "growth": 53.14
  },
  {
    "name": "Greenland",
    "code": "GRL",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 32500,
    "pop1990": 55600,
    "pop2024": 56836,
    "growth": 74.88
  },
  {
    "name": "Faroe Islands",
    "code": "FRO",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 34127,
    "pop1990": 47740,
    "pop2024": 54719,
    "growth": 60.34
  },
  {
    "name": "St. Kitts and Nevis",
    "code": "KNA",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 55810,
    "pop1990": 40432,
    "pop2024": 46843,
    "growth": -16.07
  },
  {
    "name": "American Samoa",
    "code": "ASM",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 20133,
    "pop1990": 46640,
    "pop2024": 46765,
    "growth": 132.28
  },
  {
    "name": "Turks and Caicos Islands",
    "code": "TCA",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 5599,
    "pop1990": 11688,
    "pop2024": 46535,
    "growth": 731.13
  },
  {
    "name": "Northern Mariana Islands",
    "code": "MNP",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 8736,
    "pop1990": 43342,
    "pop2024": 44278,
    "growth": 406.85
  },
  {
    "name": "Sint Maarten (Dutch part)",
    "code": "SXM",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 2715,
    "pop1990": 28061,
    "pop2024": 43350,
    "growth": 1496.69
  },
  {
    "name": "Liechtenstein",
    "code": "LIE",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 16451,
    "pop1990": 28742,
    "pop2024": 40197,
    "growth": 144.34
  },
  {
    "name": "British Virgin Islands",
    "code": "VGB",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 7950,
    "pop1990": 15704,
    "pop2024": 39471,
    "growth": 396.49
  },
  {
    "name": "Gibraltar",
    "code": "GIB",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 21839,
    "pop1990": 27200,
    "pop2024": 39329,
    "growth": 80.09
  },
  {
    "name": "Monaco",
    "code": "MCO",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 21808,
    "pop1990": 30358,
    "pop2024": 38631,
    "growth": 77.14
  },
  {
    "name": "Marshall Islands",
    "code": "MHL",
    "region": "East Asia & Pacific",
    "income": "Upper middle income",
    "pop1960": 14703,
    "pop1990": 44629,
    "pop2024": 37548,
    "growth": 155.38
  },
  {
    "name": "San Marino",
    "code": "SMR",
    "region": "Europe & Central Asia",
    "income": "High income",
    "pop1960": 15428,
    "pop1990": 23475,
    "pop2024": 33977,
    "growth": 120.23
  },
  {
    "name": "St. Martin (French part)",
    "code": "MAF",
    "region": "Latin America & Caribbean",
    "income": "High income",
    "pop1960": 4250,
    "pop1990": 28224,
    "pop2024": 26129,
    "growth": 514.8
  },
  {
    "name": "Palau",
    "code": "PLW",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 9328,
    "pop1990": 15259,
    "pop2024": 17695,
    "growth": 89.7
  },
  {
    "name": "Nauru",
    "code": "NRU",
    "region": "East Asia & Pacific",
    "income": "High income",
    "pop1960": 4607,
    "pop1990": 9622,
    "pop2024": 11947,
    "growth": 159.32
  },
  {
    "name": "Tuvalu",
    "code": "TUV",
    "region": "East Asia & Pacific",
    "income": "Upper middle income",
    "pop1960": 5598,
    "pop1990": 8798,
    "pop2024": 9646,
    "growth": 72.31
  }
];