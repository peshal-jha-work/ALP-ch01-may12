<template>
  <main class="simulator-view">
    <div class="sim-layout">
      <!-- Left: Match Info Panel -->
      <aside class="sim-sidebar">
        <!-- Match Header -->
        <div class="match-header card">
          <div class="mh-top">
            <span class="badge badge-live">LIVE</span>
            <span class="phase-badge" :class="`phase-${store.matchPhase}`">
              {{ phaseLabel }}
            </span>
          </div>
          <div class="scoreboard">
            <div class="score-main">
              <span class="score-runs">{{ store.teamScore.runs }}/{{ store.teamScore.wickets }}</span>
              <span class="score-overs">({{ store.currentOver }}.{{ store.currentBall }} ov)</span>
            </div>
            <div class="score-team">{{ currentMatch?.team1?.shortName }} batting</div>
          </div>

          <!-- Ball by Ball -->
          <div class="ball-row">
            <span
              v-for="(ball, i) in recentBalls"
              :key="i"
              class="ball-chip"
              :class="getBallClass(ball)"
            >{{ ball }}</span>
          </div>
        </div>

        <!-- Batsmen -->
        <div class="panel card">
          <h3 class="panel-title">🏏 At The Crease</h3>
          <div class="batter-row" v-for="(b, key) in store.currentBatsmanStats" :key="key">
            <div class="batter-info">
              <span class="batter-name">{{ b.name }}</span>
              <span v-if="key === 'striker'" class="striker-dot">●</span>
            </div>
            <div class="batter-stats">
              <span class="bs-runs">{{ b.runs }}</span>
              <span class="bs-sep">({{ b.balls }})</span>
              <span class="bs-sr">SR: {{ b.sr }}</span>
            </div>
          </div>
        </div>

        <!-- Current Bowler -->
        <div class="panel card">
          <h3 class="panel-title">⚡ Bowling</h3>
          <div class="bowler-row">
            <div>
              <div class="batter-name">{{ store.currentBowler.name }}</div>
              <div class="bs-sr">{{ store.currentBowler.overs }} ov</div>
            </div>
            <div class="bowler-figures">
              <span class="bf-main">{{ store.currentBowler.wickets }}/{{ store.currentBowler.runs }}</span>
              <span class="bs-sr">Econ: {{ store.currentBowler.economy }}</span>
            </div>
          </div>
        </div>

        <!-- Merit Score -->
        <div class="panel card score-panel">
          <h3 class="panel-title">🎯 Your Tactical Merit</h3>
          <div class="merit-display">
            <div class="merit-ring" :style="ringStyle">
              <span class="merit-value">{{ store.score }}</span>
              <span class="merit-label">/ 100</span>
            </div>
          </div>
          <div class="rank-badge" :style="{ color: store.meritRank.color }">
            {{ store.meritRank.icon }} {{ store.meritRank.label }}
          </div>
          <div class="decisions-count">
            {{ store.fanDecisions.length }} decisions made
          </div>
        </div>
      </aside>

      <!-- Main: Decision Area -->
      <section class="sim-main">
        <!-- Decision Card -->
        <transition name="decision-pop" mode="out-in">
          <div v-if="store.activeDecision && !store.showResult" key="question" class="decision-card">
            <div class="dc-header">
              <div class="dc-type">
                {{ store.activeDecision.type === 'field' ? '📍 Field Placement' : '🎳 Bowling Change' }}
              </div>
              <div class="dc-timer" :class="{ urgent: store.decisionTimer <= 10 }">
                <svg class="timer-ring" viewBox="0 0 44 44">
                  <circle cx="22" cy="22" r="18" stroke-width="3" fill="none" stroke="rgba(255,255,255,0.1)" />
                  <circle
                    cx="22" cy="22" r="18" stroke-width="3" fill="none"
                    stroke="currentColor"
                    stroke-dasharray="113"
                    :stroke-dashoffset="timerDashOffset"
                    stroke-linecap="round"
                    transform="rotate(-90 22 22)"
                  />
                </svg>
                <span class="timer-text">{{ store.decisionTimer }}</span>
              </div>
            </div>

            <h2 class="dc-question">{{ store.activeDecision.question }}</h2>

            <div class="dc-options">
              <button
                v-for="opt in store.activeDecision.options"
                :key="opt.id"
                class="option-btn"
                @click="store.submitDecision(opt.id)"
              >
                <span class="opt-icon">{{ opt.icon }}</span>
                <span class="opt-label">{{ opt.label }}</span>
                <span class="opt-merit-preview">{{ store.activeDecision.historicalMerit[opt.id] }}% merit</span>
              </button>
            </div>

            <!-- Field Visualization -->
            <div v-if="store.activeDecision.type === 'field'" class="field-viz">
              <div class="cricket-field">
                <div class="field-pitch"></div>
                <div class="field-circle"></div>
                <div class="field-boundary"></div>
                <div class="fielder-dot fd-1"></div>
                <div class="fielder-dot fd-2"></div>
                <div class="fielder-dot fd-3"></div>
                <div class="fielder-dot fd-4 pulsing"></div>
              </div>
              <p class="field-hint">🔴 Pulsing dot = decision zone</p>
            </div>
          </div>

          <div v-else-if="store.showResult" key="result" class="result-card">
            <div class="result-header">
              <span class="result-icon">{{ resultEmoji }}</span>
              <h2 class="result-title">{{ resultTitle }}</h2>
            </div>

            <div class="result-compare">
              <div class="rc-col">
                <div class="rc-label">Your Decision</div>
                <div class="rc-value fan" :class="{ correct: fanMatchedCaptain }">
                  {{ fanOptionLabel }}
                </div>
                <div class="merit-bar-wrap">
                  <div class="merit-bar" :style="{ width: fanMerit + '%', background: fanMerit > 70 ? '#22c55e' : '#f59e0b' }"></div>
                </div>
                <span class="merit-pct">{{ fanMerit }}% merit</span>
              </div>
              <div class="rc-divider">VS</div>
              <div class="rc-col">
                <div class="rc-label">Captain's Call</div>
                <div class="rc-value captain">{{ captainOptionLabel }}</div>
                <div class="merit-bar-wrap">
                  <div class="merit-bar" :style="{ width: captainMerit + '%', background: '#4f8ef7' }"></div>
                </div>
                <span class="merit-pct">{{ captainMerit }}% merit</span>
              </div>
            </div>

            <div class="rationale-box">
              <span class="rationale-label">📚 Why this works:</span>
              <p>{{ store.activeDecision?.rationale }}</p>
            </div>

            <div class="result-footer">
              <span class="result-pts">+{{ earnedPoints }} pts added to your score</span>
              <span class="next-hint">Next decision in a moment…</span>
            </div>
          </div>
        </transition>

        <!-- Decision History -->
        <div class="history-section" v-if="store.fanDecisions.length">
          <h3 class="panel-title">📋 Decision History</h3>
          <div class="history-list">
            <div
              v-for="(d, i) in [...store.fanDecisions].reverse().slice(0, 5)"
              :key="i"
              class="history-item"
              :class="{ matched: d.matched }"
            >
              <div class="hi-q">{{ d.question.slice(0, 60) }}…</div>
              <div class="hi-meta">
                <span :class="d.matched ? 'hi-match' : 'hi-miss'">
                  {{ d.matched ? '✅ Matched Captain' : '❌ Different Call' }}
                </span>
                <span class="hi-merit">{{ d.merit }}% merit</span>
                <span class="hi-time">{{ d.timestamp }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useMatchStore } from '../stores/matchStore'

const route = useRoute()
const store = useMatchStore()

onMounted(() => {
  store.loadMatch(route.params.matchId)
})

const currentMatch = computed(() => store.currentMatch)

const phaseLabel = computed(() => ({
  powerplay: '⚡ Power Play',
  middle: '🎯 Middle Overs',
  death: '💀 Death Overs',
}[store.matchPhase] || ''))

const recentBalls = computed(() => store.ballByBall.slice(-12))

const getBallClass = (b) => {
  if (b === 'W') return 'ball-wicket'
  if (b === 6) return 'ball-six'
  if (b === 4) return 'ball-four'
  if (b === 0) return 'ball-dot'
  return 'ball-run'
}

const timerDashOffset = computed(() => {
  const pct = store.decisionTimer / 30
  return 113 * (1 - pct)
})

const ringStyle = computed(() => {
  const pct = store.score / 100
  return {
    background: `conic-gradient(var(--clr-primary) ${pct * 360}deg, rgba(255,255,255,0.05) 0deg)`,
  }
})

const fanMerit = computed(() => {
  if (!store.activeDecision || !store.fanAnswer) return 0
  return store.activeDecision.historicalMerit[store.fanAnswer] || 0
})
const captainMerit = computed(() => {
  if (!store.activeDecision) return 0
  return store.activeDecision.historicalMerit[store.activeDecision.captainAnswer] || 0
})
const fanMatchedCaptain = computed(() => store.fanAnswer === store.activeDecision?.captainAnswer)

const fanOptionLabel = computed(() => {
  const opt = store.activeDecision?.options?.find(o => o.id === store.fanAnswer)
  return opt ? `${opt.icon} ${opt.label}` : '⏱ Timed Out'
})
const captainOptionLabel = computed(() => {
  const opt = store.activeDecision?.options?.find(o => o.id === store.activeDecision?.captainAnswer)
  return opt ? `${opt.icon} ${opt.label}` : '—'
})

const earnedPoints = computed(() => {
  return Math.round(fanMerit.value * 0.5 + (fanMatchedCaptain.value ? 30 : 0))
})

const resultEmoji = computed(() => {
  if (fanMatchedCaptain.value) return '🎉'
  if (fanMerit.value > 70) return '✨'
  return '🤔'
})
const resultTitle = computed(() => {
  if (fanMatchedCaptain.value) return 'Perfect Match! You think like the Captain!'
  if (fanMerit.value > 70) return 'Smart Call! High tactical merit.'
  return 'Good try! The captain went differently.'
})
</script>

<style scoped>
.simulator-view { flex: 1; padding: 1.5rem; }
.sim-layout {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 1.5rem;
  align-items: start;
}
@media (max-width: 900px) {
  .sim-layout { grid-template-columns: 1fr; }
}

/* Sidebar */
.sim-sidebar { display: flex; flex-direction: column; gap: 1rem; position: sticky; top: 80px; }
.match-header { border-color: rgba(239,68,68,0.2); }
.mh-top { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem; }
.phase-badge {
  font-size: 0.75rem; font-weight: 600; padding: 0.2rem 0.6rem;
  border-radius: 999px;
}
.phase-powerplay { background: rgba(79,142,247,0.15); color: var(--clr-blue); border: 1px solid rgba(79,142,247,0.3); }
.phase-middle { background: rgba(168,85,247,0.15); color: var(--clr-purple); border: 1px solid rgba(168,85,247,0.3); }
.phase-death { background: rgba(239,68,68,0.15); color: var(--clr-red); border: 1px solid rgba(239,68,68,0.3); }

.scoreboard { margin-bottom: 0.75rem; }
.score-main { display: flex; align-items: baseline; gap: 0.5rem; }
.score-runs { font-family: 'Rajdhani', sans-serif; font-size: 2.5rem; font-weight: 700; line-height: 1; }
.score-overs { font-size: 0.9rem; color: var(--clr-text-muted); }
.score-team { font-size: 0.8rem; color: var(--clr-text-muted); }

.ball-row { display: flex; gap: 0.35rem; flex-wrap: wrap; }
.ball-chip {
  width: 28px; height: 28px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.72rem; font-weight: 700;
}
.ball-dot { background: rgba(255,255,255,0.06); color: var(--clr-text-muted); }
.ball-run { background: rgba(34,197,94,0.15); color: var(--clr-green); border: 1px solid rgba(34,197,94,0.3); }
.ball-four { background: rgba(79,142,247,0.2); color: var(--clr-blue); border: 1px solid rgba(79,142,247,0.4); }
.ball-six { background: rgba(168,85,247,0.2); color: var(--clr-purple); border: 1px solid rgba(168,85,247,0.4); }
.ball-wicket { background: rgba(239,68,68,0.2); color: var(--clr-red); border: 1px solid rgba(239,68,68,0.4); }

.panel { }
.panel-title { font-size: 0.85rem; color: var(--clr-text-muted); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 0.75rem; }
.batter-row { display: flex; justify-content: space-between; align-items: center; padding: 0.4rem 0; border-bottom: 1px solid var(--clr-border); }
.batter-row:last-child { border-bottom: none; }
.batter-info { display: flex; align-items: center; gap: 0.4rem; }
.batter-name { font-size: 0.9rem; font-weight: 600; }
.striker-dot { color: var(--clr-primary); font-size: 0.6rem; }
.batter-stats { display: flex; gap: 0.5rem; align-items: baseline; }
.bs-runs { font-family: 'Rajdhani', sans-serif; font-size: 1.1rem; font-weight: 700; }
.bs-sep { font-size: 0.8rem; color: var(--clr-text-muted); }
.bs-sr { font-size: 0.75rem; color: var(--clr-text-muted); }

.bowler-row { display: flex; justify-content: space-between; align-items: center; }
.bowler-figures { text-align: right; }
.bf-main { font-family: 'Rajdhani', sans-serif; font-size: 1.3rem; font-weight: 700; display: block; }

.score-panel { text-align: center; }
.merit-display { display: flex; justify-content: center; margin: 1rem 0; }
.merit-ring {
  width: 80px; height: 80px; border-radius: 50%;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  position: relative;
}
.merit-value { font-family: 'Rajdhani', sans-serif; font-size: 1.6rem; font-weight: 700; line-height: 1; }
.merit-label { font-size: 0.7rem; color: var(--clr-text-muted); }
.rank-badge { font-weight: 700; font-size: 1rem; margin-bottom: 0.3rem; }
.decisions-count { font-size: 0.78rem; color: var(--clr-text-muted); }

/* Decision Card */
.sim-main { display: flex; flex-direction: column; gap: 1.5rem; }
.decision-card, .result-card {
  background: var(--clr-surface);
  border: 1px solid rgba(255,107,53,0.2);
  border-radius: var(--radius-lg);
  padding: 2rem;
  animation: slide-up 0.35s ease;
}
.dc-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
.dc-type {
  font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em;
  color: var(--clr-primary);
}
.dc-timer {
  position: relative; width: 44px; height: 44px;
  display: flex; align-items: center; justify-content: center;
  color: var(--clr-green);
}
.dc-timer.urgent { color: var(--clr-red); }
.timer-ring { position: absolute; inset: 0; width: 44px; height: 44px; transition: stroke-dashoffset 1s linear; }
.timer-text { font-family: 'Rajdhani', sans-serif; font-size: 1rem; font-weight: 700; position: relative; z-index: 1; }

.dc-question {
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: 1.75rem;
}
.dc-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
  margin-bottom: 1.5rem;
}
@media (max-width: 600px) { .dc-options { grid-template-columns: 1fr; } }
.option-btn {
  background: var(--clr-surface2);
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-sm);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  text-align: left;
  transition: var(--transition);
  color: var(--clr-text);
}
.option-btn:hover {
  border-color: var(--clr-primary);
  background: rgba(255,107,53,0.08);
  transform: translateY(-2px);
}
.opt-icon { font-size: 1.5rem; }
.opt-label { font-size: 0.9rem; font-weight: 600; }
.opt-merit-preview { font-size: 0.72rem; color: var(--clr-text-muted); }

/* Field Viz */
.field-viz { text-align: center; }
.cricket-field {
  width: 200px; height: 200px;
  border-radius: 50%;
  background: radial-gradient(circle, #2a5c2a 0%, #1a3c1a 60%, #0f2a0f 100%);
  border: 2px solid rgba(255,255,255,0.1);
  position: relative;
  margin: 0 auto 0.5rem;
}
.field-pitch {
  position: absolute;
  width: 30px; height: 90px;
  background: rgba(139,110,78,0.6);
  border: 1px solid rgba(255,255,255,0.1);
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 4px;
}
.field-circle {
  position: absolute;
  width: 120px; height: 120px;
  border: 1px dashed rgba(255,255,255,0.15);
  border-radius: 50%;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}
.field-boundary {
  position: absolute;
  width: 190px; height: 190px;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 50%;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}
.fielder-dot {
  position: absolute;
  width: 10px; height: 10px;
  border-radius: 50%;
  background: var(--clr-accent);
}
.fd-1 { top: 20%; left: 50%; }
.fd-2 { top: 50%; right: 12%; }
.fd-3 { bottom: 20%; left: 30%; }
.fd-4 { top: 35%; right: 20%; background: var(--clr-red); }
.fd-4.pulsing { animation: live-blink 0.8s ease-in-out infinite; }
.field-hint { font-size: 0.78rem; color: var(--clr-text-muted); }

/* Result Card */
.result-header { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; }
.result-icon { font-size: 2rem; }
.result-title { font-size: 1.2rem; font-weight: 700; }
.result-compare {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 1rem;
  margin-bottom: 1.5rem;
  align-items: center;
}
.rc-col { text-align: center; }
.rc-label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--clr-text-muted); margin-bottom: 0.5rem; }
.rc-value {
  font-size: 0.95rem; font-weight: 600; padding: 0.5rem 0.75rem;
  border-radius: var(--radius-sm); margin-bottom: 0.5rem;
}
.rc-value.fan { background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.2); }
.rc-value.fan.correct { background: rgba(255,215,0,0.1); border-color: rgba(255,215,0,0.3); color: var(--clr-accent); }
.rc-value.captain { background: rgba(79,142,247,0.1); border: 1px solid rgba(79,142,247,0.2); color: var(--clr-blue); }
.rc-divider { font-family: 'Rajdhani', sans-serif; font-size: 0.85rem; color: var(--clr-text-muted); font-weight: 700; }
.merit-bar-wrap { height: 4px; background: rgba(255,255,255,0.06); border-radius: 2px; margin-bottom: 0.4rem; }
.merit-bar { height: 4px; border-radius: 2px; transition: width 0.8s ease; }
.merit-pct { font-size: 0.78rem; color: var(--clr-text-muted); }

.rationale-box {
  background: rgba(79,142,247,0.06);
  border: 1px solid rgba(79,142,247,0.15);
  border-radius: var(--radius-sm);
  padding: 1rem;
  margin-bottom: 1rem;
  font-size: 0.85rem;
  line-height: 1.6;
  color: var(--clr-text-muted);
}
.rationale-label { color: var(--clr-blue); font-weight: 600; display: block; margin-bottom: 0.3rem; }
.result-footer { display: flex; justify-content: space-between; align-items: center; }
.result-pts { font-size: 0.85rem; font-weight: 700; color: var(--clr-green); }
.next-hint { font-size: 0.78rem; color: var(--clr-text-muted); }

/* History */
.history-section { }
.history-list { display: flex; flex-direction: column; gap: 0.75rem; margin-top: 0.75rem; }
.history-item {
  background: var(--clr-surface);
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-sm);
  padding: 0.85rem 1rem;
}
.history-item.matched { border-left: 3px solid var(--clr-green); }
.hi-q { font-size: 0.85rem; margin-bottom: 0.4rem; }
.hi-meta { display: flex; gap: 1rem; align-items: center; flex-wrap: wrap; }
.hi-match { font-size: 0.78rem; color: var(--clr-green); font-weight: 600; }
.hi-miss { font-size: 0.78rem; color: var(--clr-red); font-weight: 600; }
.hi-merit { font-size: 0.78rem; color: var(--clr-text-muted); }
.hi-time { font-size: 0.72rem; color: var(--clr-text-muted); margin-left: auto; }

/* Transitions */
.decision-pop-enter-active, .decision-pop-leave-active { transition: all 0.3s ease; }
.decision-pop-enter-from { opacity: 0; transform: scale(0.95) translateY(10px); }
.decision-pop-leave-to { opacity: 0; transform: scale(0.95) translateY(-10px); }
</style>
