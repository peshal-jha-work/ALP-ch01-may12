import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { matchData, historicalData } from '../data/matchData'

export const useMatchStore = defineStore('match', () => {
  // Current match state
  const currentMatch = ref(null)
  const currentOver = ref(0)
  const currentBall = ref(0)
  const isLive = ref(false)
  const matchPhase = ref('powerplay') // powerplay | middle | death

  // Fan decisions log
  const fanDecisions = ref([])
  const captainDecisions = ref([])
  const score = ref(0) // tactical merit score 0-100

  // Leaderboard
  const leaderboard = ref([
    { rank: 1, name: 'CricketGuru99', score: 94, matches: 18, badge: '🏆' },
    { rank: 2, name: 'TacticalTen', score: 91, matches: 22, badge: '🥈' },
    { rank: 3, name: 'MSDhoniMind', score: 88, matches: 15, badge: '🥉' },
    { rank: 4, name: 'ViratFan007', score: 85, matches: 30, badge: '⭐' },
    { rank: 5, name: 'RohitStriker', score: 82, matches: 25, badge: '⭐' },
    { rank: 6, name: 'BowlingWizard', score: 79, matches: 19, badge: '⭐' },
    { rank: 7, name: 'IPLNerd2024', score: 76, matches: 28, badge: '⭐' },
    { rank: 8, name: 'PitchReader', score: 73, matches: 12, badge: '⭐' },
  ])

  // Active decision prompt
  const activeDecision = ref(null)
  const decisionTimer = ref(30)
  const timerInterval = ref(null)
  const fanAnswer = ref(null)
  const showResult = ref(false)

  // Live score simulation data
  const ballByBall = ref([])
  const currentBatsmanStats = ref({
    striker: { name: 'V. Kohli', runs: 34, balls: 28, sr: 121.4 },
    nonStriker: { name: 'S. Iyer', runs: 12, balls: 10, sr: 120.0 },
  })
  const currentBowler = ref({ name: 'J. Bumrah', overs: 2.4, runs: 18, wickets: 1, economy: 6.75 })
  const teamScore = ref({ runs: 87, wickets: 2, overs: 10.4, target: null })

  // Load match
  function loadMatch(id) {
    currentMatch.value = matchData.find(m => m.id === id) || matchData[0]
    isLive.value = true
    score.value = 0
    fanDecisions.value = []
    captainDecisions.value = []
    ballByBall.value = []
    startSimulation()
  }

  // Simulate live match progression
  let simInterval = null
  function startSimulation() {
    if (simInterval) clearInterval(simInterval)
    simInterval = setInterval(() => {
      simulateBall()
    }, 4000)
    triggerDecision()
  }

  function simulateBall() {
    const outcomes = [0, 1, 2, 4, 6, 'W', 1, 1, 2, 0, 4]
    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)]
    ballByBall.value.push(outcome)
    if (outcome === 'W') {
      teamScore.value.wickets = Math.min(10, teamScore.value.wickets + 1)
    } else {
      teamScore.value.runs += Number(outcome)
    }
    currentBall.value = (currentBall.value + 1) % 6
    if (currentBall.value === 0) currentOver.value++
    updatePhase()
  }

  function updatePhase() {
    if (currentOver.value < 6) matchPhase.value = 'powerplay'
    else if (currentOver.value < 15) matchPhase.value = 'middle'
    else matchPhase.value = 'death'
  }

  // Decision system
  const decisions = [
    {
      id: 'field-1',
      type: 'field',
      question: 'Batsman is scoring heavily on the leg side. Where do you place your fielder?',
      options: [
        { id: 'a', label: 'Fine Leg', icon: '↙' },
        { id: 'b', label: 'Square Leg', icon: '←' },
        { id: 'c', label: 'Mid-wicket', icon: '↖' },
        { id: 'd', label: 'Mid-on', icon: '↑' },
      ],
      captainAnswer: 'b',
      historicalMerit: { a: 55, b: 88, c: 70, d: 40 },
      rationale: 'Square Leg catches the most pull/flick shots statistically – 88% merit based on last 3 IPL seasons.',
    },
    {
      id: 'bowl-1',
      type: 'bowling',
      question: 'Death overs (18th over). Batsman is a left-hander. Which bowler do you bring on?',
      options: [
        { id: 'a', label: 'Fast Yorker Specialist', icon: '⚡' },
        { id: 'b', label: 'Leg Spinner', icon: '🌀' },
        { id: 'c', label: 'Slower Ball Expert', icon: '🐢' },
        { id: 'd', label: 'Off Spinner', icon: '🔄' },
      ],
      captainAnswer: 'a',
      historicalMerit: { a: 92, b: 55, c: 78, d: 45 },
      rationale: 'Yorkers in death overs against LHB have 92% merit – bowled/LBW probability peaks.',
    },
    {
      id: 'field-2',
      type: 'field',
      question: 'Power-play ends. Where do you remove the fielder from inside the 30-yard circle?',
      options: [
        { id: 'a', label: 'Cover Point', icon: '↗' },
        { id: 'b', label: 'Point', icon: '→' },
        { id: 'c', label: 'Mid-off', icon: '↑' },
        { id: 'd', label: 'Short Fine Leg', icon: '↙' },
      ],
      captainAnswer: 'c',
      historicalMerit: { a: 72, b: 68, c: 85, d: 50 },
      rationale: 'Moving Mid-off to long-off restricts straight boundaries (85% merit in powerplay exit situations).',
    },
    {
      id: 'bowl-2',
      type: 'bowling',
      question: 'Batsman has hit 3 consecutive fours off spin. Your move?',
      options: [
        { id: 'a', label: 'Continue with spinner (test confidence)', icon: '💪' },
        { id: 'b', label: 'Bring back your pace ace', icon: '🔥' },
        { id: 'c', label: 'Slow it down with off-cutter', icon: '🎯' },
        { id: 'd', label: 'Set a trap – bait with full toss', icon: '🪤' },
      ],
      captainAnswer: 'd',
      historicalMerit: { a: 35, b: 60, c: 72, d: 81 },
      rationale: 'Setting a trap after form creates 81% strategic value — batsmen over-attack and miscue.',
    },
    {
      id: 'field-3',
      type: 'field',
      question: 'New hard ball. Slip cordon or aggressive infield?',
      options: [
        { id: 'a', label: '2 Slips + gully', icon: '🎣' },
        { id: 'b', label: '1 Slip + aggressive infield', icon: '⚔️' },
        { id: 'c', label: 'No slips – defensive field', icon: '🛡️' },
        { id: 'd', label: '3 Slips + short leg', icon: '🕸️' },
      ],
      captainAnswer: 'b',
      historicalMerit: { a: 70, b: 85, c: 45, d: 65 },
      rationale: '1 Slip + infield balances wicket chance with run prevention (85% merit for powerplay openers).',
    },
  ]

  let decisionIndex = 0
  function triggerDecision() {
    if (decisionIndex >= decisions.length) decisionIndex = 0
    activeDecision.value = decisions[decisionIndex++]
    fanAnswer.value = null
    showResult.value = false
    decisionTimer.value = 30
    startTimer()
  }

  function startTimer() {
    if (timerInterval.value) clearInterval(timerInterval.value)
    timerInterval.value = setInterval(() => {
      decisionTimer.value--
      if (decisionTimer.value <= 0) {
        clearInterval(timerInterval.value)
        if (!fanAnswer.value) submitDecision(null)
      }
    }, 1000)
  }

  function submitDecision(answerId) {
    if (showResult.value) return
    fanAnswer.value = answerId
    showResult.value = true
    clearInterval(timerInterval.value)

    const d = activeDecision.value
    const merit = answerId ? d.historicalMerit[answerId] : 0
    const matched = answerId === d.captainAnswer

    fanDecisions.value.push({
      question: d.question,
      fanAnswer: answerId,
      captainAnswer: d.captainAnswer,
      merit,
      matched,
      timestamp: new Date().toLocaleTimeString(),
    })
    captainDecisions.value.push(d.captainAnswer)

    // Update score
    const points = Math.round(merit * 0.5 + (matched ? 30 : 0))
    score.value = Math.min(100, Math.round((score.value + points) / 2))

    // Next decision after 8 seconds
    setTimeout(() => {
      triggerDecision()
    }, 8000)
  }

  const meritRank = computed(() => {
    if (score.value >= 85) return { label: 'Cricket Mastermind', color: '#ffd700', icon: '👑' }
    if (score.value >= 70) return { label: 'Tactical Expert', color: '#a855f7', icon: '🎯' }
    if (score.value >= 55) return { label: 'Smart Fan', color: '#4f8ef7', icon: '⭐' }
    return { label: 'Rising Star', color: '#22c55e', icon: '🌱' }
  })

  return {
    currentMatch, matchData, currentOver, currentBall, isLive, matchPhase,
    fanDecisions, captainDecisions, score, meritRank,
    leaderboard, activeDecision, decisionTimer, fanAnswer, showResult,
    ballByBall, currentBatsmanStats, currentBowler, teamScore,
    loadMatch, submitDecision,
  }
})
