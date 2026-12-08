export const GLOBAL_MARKETS = [
  {
    id: 'asia',
    name: 'Asia',
    label: 'ASIA',
    status: 'Market region',
    summary: 'TAKAMASU market region includes Central Asia, Eastern Asia, South-eastern Asia, Southern Asia and Western Asia. Japan, China, South Korea and Pakistan are named market countries.',
    accent: '#e51f2b',
    subregions: [
      {
        name: 'Central Asia',
        countries: ['Kazakhstan', 'Kyrgyzstan', 'Tajikistan', 'Turkmenistan', 'Uzbekistan']
      },
      {
        name: 'Eastern Asia',
        countries: ['China', 'Japan', 'Mongolia', 'North Korea', 'South Korea']
      },
      {
        name: 'South-eastern Asia',
        countries: ['Brunei', 'Cambodia', 'Indonesia', 'Laos', 'Malaysia', 'Myanmar', 'Philippines', 'Singapore', 'Thailand', 'Timor-Leste', 'Vietnam']
      },
      {
        name: 'Southern Asia',
        countries: ['Afghanistan', 'Bangladesh', 'Bhutan', 'India', 'Maldives', 'Nepal', 'Pakistan', 'Sri Lanka']
      },
      {
        name: 'Western Asia (Middle East)',
        countries: ['Armenia', 'Azerbaijan', 'Bahrain', 'Cyprus', 'Georgia', 'Iraq', 'Israel', 'Jordan', 'Kuwait', 'Lebanon', 'Oman', 'Qatar', 'Saudi Arabia', 'State of Palestine', 'Syria', 'Türkiye', 'United Arab Emirates', 'Yemen']
      }
    ],
    highlighted: ['China', 'Japan', 'South Korea', 'Pakistan']
  },
  {
    id: 'europe',
    name: 'Europe',
    label: 'EUROPE',
    status: 'Market region',
    summary: 'TAKAMASU market region includes Eastern Europe, Northern Europe, Southern Europe and Western Europe.',
    accent: '#f0444d',
    subregions: [
      {
        name: 'Eastern Europe',
        countries: ['Belarus', 'Bulgaria', 'Czechia', 'Hungary', 'Moldova', 'Poland', 'Romania', 'Russia', 'Slovakia', 'Ukraine']
      },
      {
        name: 'Northern Europe',
        countries: ['Aland Islands', 'Denmark', 'Estonia', 'Faroe Islands', 'Finland', 'Guernsey', 'Iceland', 'Ireland', 'Isle of Man', 'Jersey', 'Latvia', 'Lithuania', 'Norway', 'Svalbard and Jan Mayen', 'Sweden', 'United Kingdom']
      },
      {
        name: 'Southern Europe',
        countries: ['Albania', 'Andorra', 'Bosnia and Herzegovina', 'Croatia', 'Gibraltar', 'Greece', 'Italy', 'Malta', 'Montenegro', 'North Macedonia', 'Portugal', 'San Marino', 'Serbia', 'Slovenia', 'Spain', 'Vatican City']
      },
      {
        name: 'Western Europe',
        countries: ['Austria', 'Belgium', 'France', 'Germany', 'Liechtenstein', 'Luxembourg', 'Monaco', 'Netherlands', 'Switzerland']
      }
    ],
    highlighted: []
  },
  {
    id: 'americas',
    name: 'Americas',
    label: 'AMERICAS',
    status: 'Market region',
    summary: 'TAKAMASU market region includes Northern America, Central America, the Caribbean and South America.',
    accent: '#b94b58',
    subregions: [
      {
        name: 'Northern America',
        countries: ['Bermuda', 'Canada', 'Greenland', 'Saint Pierre and Miquelon', 'United States']
      },
      {
        name: 'Central America',
        countries: ['Belize', 'Costa Rica', 'El Salvador', 'Guatemala', 'Honduras', 'Mexico', 'Nicaragua', 'Panama']
      },
      {
        name: 'Caribbean',
        countries: ['Anguilla', 'Antigua and Barbuda', 'Aruba', 'Bahamas', 'Barbados', 'Bonaire, Sint Eustatius and Saba', 'British Virgin Islands', 'Cayman Islands', 'Cuba', 'Curacao', 'Dominica', 'Dominican Republic', 'Grenada', 'Guadeloupe', 'Haiti', 'Jamaica', 'Martinique', 'Montserrat', 'Puerto Rico', 'Saint Barthelemy', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Martin', 'Saint Vincent and the Grenadines', 'Sint Maarten', 'Trinidad and Tobago', 'Turks and Caicos Islands', 'United States Virgin Islands']
      },
      {
        name: 'South America',
        countries: ['Argentina', 'Bolivia', 'Brazil', 'Chile', 'Colombia', 'Ecuador', 'Falkland Islands', 'French Guiana', 'Guyana', 'Paraguay', 'Peru', 'South Georgia and the South Sandwich Islands', 'Suriname', 'Uruguay', 'Venezuela']
      }
    ],
    highlighted: []
  },
  {
    id: 'oceania',
    name: 'Oceania',
    label: 'OCEANIA',
    status: 'Market region',
    summary: 'TAKAMASU market region includes Australia and New Zealand, Melanesia, Micronesia and Polynesia.',
    accent: '#a85564',
    subregions: [
      {
        name: 'Australia and New Zealand',
        countries: ['Australia', 'Christmas Island', 'Cocos (Keeling) Islands', 'New Zealand', 'Norfolk Island']
      },
      {
        name: 'Melanesia',
        countries: ['Fiji', 'New Caledonia', 'Papua New Guinea', 'Solomon Islands', 'Vanuatu']
      },
      {
        name: 'Micronesia',
        countries: ['Guam', 'Kiribati', 'Marshall Islands', 'Micronesia', 'Nauru', 'Northern Mariana Islands', 'Palau']
      },
      {
        name: 'Polynesia',
        countries: ['American Samoa', 'Cook Islands', 'French Polynesia', 'Niue', 'Pitcairn Islands', 'Samoa', 'Tokelau', 'Tonga', 'Tuvalu', 'Wallis and Futuna']
      }
    ],
    highlighted: []
  },
  {
    id: 'antarctica',
    name: 'Antarctica',
    label: 'ANTARCTICA',
    status: 'Market region',
    summary: 'Antarctica is included as a TAKAMASU market region.',
    accent: '#8e9aa8',
    subregions: [
      {
        name: 'Antarctica',
        countries: ['Antarctica', 'Bouvet Island', 'French Southern Territories', 'Heard Island and McDonald Islands', 'South Georgia and the South Sandwich Islands']
      }
    ],
    highlighted: []
  }
];
