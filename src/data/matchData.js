export const matchData = [
  {
    id: 'csk-vs-mi-2024',
    title: 'CSK vs MI',
    venue: 'Wankhede Stadium, Mumbai',
    date: '2024-04-15',
    status: 'LIVE',
    team1: { name: 'CSK', shortName: 'CSK', color: '#f9d64a', logo: '🦁', score: '87/2', overs: '10.4' },
    team2: { name: 'Mumbai Indians', shortName: 'MI', color: '#004BA0', logo: '🏏' },
    toss: 'CSK won the toss and elected to bat',
    pitch: 'Good batting surface, dew expected later',
  },
  {
    id: 'rcb-vs-kkr-2024',
    title: 'RCB vs KKR',
    venue: 'M. Chinnaswamy Stadium, Bengaluru',
    date: '2024-04-16',
    status: 'LIVE',
    team1: { name: 'Royal Challengers Bengaluru', shortName: 'RCB', color: '#c8102e', logo: '🔥', score: '142/4', overs: '15.2' },
    team2: { name: 'Kolkata Knight Riders', shortName: 'KKR', color: '#3a225d', logo: '⚔️' },
    toss: 'RCB won the toss and elected to bat',
    pitch: 'Spin-friendly, slow and low expected',
  },
  {
    id: 'srh-vs-dc-2024',
    title: 'SRH vs DC',
    venue: 'Rajiv Gandhi International Stadium, Hyderabad',
    date: '2024-04-17',
    status: 'UPCOMING',
    team1: { name: 'Sunrisers Hyderabad', shortName: 'SRH', color: '#ff822a', logo: '🌅' },
    team2: { name: 'Delhi Capitals', shortName: 'DC', color: '#282968', logo: '🏛️' },
    toss: 'TBD',
    pitch: 'Expected to assist pace bowlers early',
  },
]

export const historicalData = {
  fieldPlacements: {
    squareLeg: { effectiveness: 88, scenarios: ['pull shot', 'flick', 'leg glance'] },
    fineLeg: { effectiveness: 55, scenarios: ['fine glance', 'tickle'] },
    coverPoint: { effectiveness: 72, scenarios: ['cut shot', 'square drive'] },
    midOn: { effectiveness: 65, scenarios: ['straight drive', 'flick'] },
  },
  bowlingStrategies: {
    yorker: { effectiveness: 92, deathOvers: true },
    slower: { effectiveness: 78, midPhase: true },
    legSpin: { effectiveness: 70, pitchDependent: true },
  },
}
