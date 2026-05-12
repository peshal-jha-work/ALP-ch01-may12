<template>
  <main class="profile-view">
    <div class="profile-inner">
      <div class="profile-header card">
        <div class="profile-avatar-wrap">
          <div class="profile-avatar">VM</div>
          <div class="profile-avatar-ring"></div>
        </div>
        <div class="profile-info">
          <h1 class="profile-name">Vimlesh Kumar</h1>
          <div class="profile-handle">@CricketMind_VM</div>
          <div class="profile-rank">
            <span class="rank-badge-display" :style="{ color: store.meritRank.color }">
              {{ store.meritRank.icon }} {{ store.meritRank.label }}
            </span>
          </div>
        </div>
        <div class="profile-quick-stats">
          <div class="qs" v-for="s in quickStats" :key="s.label">
            <span class="qs-val">{{ s.val }}</span>
            <span class="qs-label">{{ s.label }}</span>
          </div>
        </div>
      </div>

      <div class="profile-body">
        <!-- Stats Grid -->
        <div class="stats-section">
          <h2 class="section-h2">📊 Coaching Statistics</h2>
          <div class="stat-cards">
            <div class="stat-card" v-for="s in statsCards" :key="s.title">
              <div class="sc-icon">{{ s.icon }}</div>
              <div class="sc-value" :style="{ color: s.color }">{{ s.value }}</div>
              <div class="sc-title">{{ s.title }}</div>
              <div class="sc-sub">{{ s.sub }}</div>
            </div>
          </div>
        </div>

        <!-- Strengths & Weaknesses -->
        <div class="sw-section">
          <div class="sw-card card">
            <h3 class="sw-title">💪 Strengths</h3>
            <div class="sw-item" v-for="s in strengths" :key="s.skill">
              <div class="sw-label">{{ s.skill }}</div>
              <div class="sw-bar-wrap">
                <div class="sw-bar" :style="{ width: s.pct + '%', background: '#22c55e' }"></div>
              </div>
              <span class="sw-pct">{{ s.pct }}%</span>
            </div>
          </div>
          <div class="sw-card card">
            <h3 class="sw-title">📈 Areas to Improve</h3>
            <div class="sw-item" v-for="s in weaknesses" :key="s.skill">
              <div class="sw-label">{{ s.skill }}</div>
              <div class="sw-bar-wrap">
                <div class="sw-bar" :style="{ width: s.pct + '%', background: '#f59e0b' }"></div>
              </div>
              <span class="sw-pct">{{ s.pct }}%</span>
            </div>
          </div>
        </div>

        <!-- Recent Decisions -->
        <div class="recent-section">
          <h2 class="section-h2">🕐 Recent Decisions</h2>
          <div class="recent-list">
            <div
              class="recent-item card"
              v-for="(d, i) in recentDecisions"
              :key="i"
              :class="{ matched: d.matched }"
            >
              <div class="ri-left">
                <span class="ri-type">{{ d.type }}</span>
                <p class="ri-q">{{ d.question }}</p>
              </div>
              <div class="ri-right">
                <span class="ri-result" :class="d.matched ? 'match' : 'miss'">
                  {{ d.matched ? '✅' : '❌' }}
                </span>
                <span class="ri-merit">{{ d.merit }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useMatchStore } from '../stores/matchStore'

const store = useMatchStore()

const quickStats = [
  { val: '#4', label: 'National Rank' },
  { val: '30', label: 'Matches' },
  { val: store.score || 76, label: 'Merit Score' },
]

const statsCards = [
  { icon: '🎯', value: '85%', title: 'Decision Accuracy', sub: 'vs captain\'s calls', color: '#22c55e' },
  { icon: '📍', value: '91%', title: 'Field Merit', sub: 'placement decisions', color: '#4f8ef7' },
  { icon: '🎳', value: '79%', title: 'Bowling Merit', sub: 'bowling changes', color: '#a855f7' },
  { icon: '⚡', value: '22s', title: 'Avg Decision Time', sub: 'out of 30s', color: '#ffd700' },
]

const strengths = [
  { skill: 'Death Over Field Setup', pct: 91 },
  { skill: 'Left-hander Tactics', pct: 87 },
  { skill: 'Power Play Bowling', pct: 83 },
]
const weaknesses = [
  { skill: 'Middle Over Spin Usage', pct: 58 },
  { skill: 'Slip Cordon Timing', pct: 63 },
  { skill: 'Chase Situation Reads', pct: 67 },
]

const recentDecisions = computed(() => {
  if (store.fanDecisions.length) {
    return store.fanDecisions.slice(-5).map(d => ({ ...d, type: '📍 Field' }))
  }
  return [
    { type: '📍 Field', question: 'Set slip cordon at powerplay entry...', matched: true, merit: 88 },
    { type: '🎳 Bowling', question: 'Yorker specialist in death overs vs LHB...', matched: true, merit: 92 },
    { type: '📍 Field', question: 'Remove inner ring post powerplay...', matched: false, merit: 72 },
    { type: '🎳 Bowling', question: 'Spin trap after 3 consecutive fours...', matched: false, merit: 81 },
  ]
})
</script>

<style scoped>
.profile-view { flex: 1; padding: 2rem 1.5rem; }
.profile-inner { max-width: 1100px; margin: 0 auto; display: flex; flex-direction: column; gap: 1.5rem; }

.profile-header {
  display: flex; align-items: center; gap: 2rem; flex-wrap: wrap;
  background: linear-gradient(135deg, var(--clr-surface) 0%, rgba(255,107,53,0.04) 100%);
  border-color: rgba(255,107,53,0.15);
}
.profile-avatar-wrap { position: relative; }
.profile-avatar {
  width: 80px; height: 80px; border-radius: 50%;
  background: linear-gradient(135deg, var(--clr-primary), #e85520);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.75rem; font-weight: 700; position: relative; z-index: 1;
}
.profile-avatar-ring {
  position: absolute; inset: -4px;
  border-radius: 50%;
  background: conic-gradient(var(--clr-primary) 0deg, var(--clr-accent) 120deg, transparent 120deg);
  animation: live-blink 2s ease infinite;
  z-index: 0;
}
.profile-info { flex: 1; }
.profile-name { font-size: 1.75rem; margin-bottom: 0.2rem; }
.profile-handle { font-size: 0.85rem; color: var(--clr-text-muted); margin-bottom: 0.5rem; }
.rank-badge-display { font-size: 1rem; font-weight: 700; }
.profile-quick-stats { display: flex; gap: 1.5rem; }
.qs { text-align: center; }
.qs-val { display: block; font-family: 'Rajdhani', sans-serif; font-size: 1.6rem; font-weight: 700; color: var(--clr-primary); }
.qs-label { font-size: 0.75rem; color: var(--clr-text-muted); }

.profile-body { display: flex; flex-direction: column; gap: 1.5rem; }
.section-h2 { font-size: 1.3rem; margin-bottom: 1rem; }

.stat-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; }
.stat-card {
  background: var(--clr-surface);
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-md);
  padding: 1.25rem;
  text-align: center;
  transition: var(--transition);
}
.stat-card:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
.sc-icon { font-size: 1.75rem; margin-bottom: 0.5rem; }
.sc-value { font-family: 'Rajdhani', sans-serif; font-size: 2rem; font-weight: 700; }
.sc-title { font-size: 0.9rem; font-weight: 600; margin: 0.25rem 0; }
.sc-sub { font-size: 0.78rem; color: var(--clr-text-muted); }

.sw-section { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
@media (max-width: 640px) { .sw-section { grid-template-columns: 1fr; } }
.sw-card { }
.sw-title { font-size: 1rem; margin-bottom: 1rem; }
.sw-item { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem; }
.sw-label { font-size: 0.82rem; min-width: 160px; color: var(--clr-text-muted); }
.sw-bar-wrap { flex: 1; height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; }
.sw-bar { height: 6px; border-radius: 3px; transition: width 1s ease; }
.sw-pct { font-size: 0.78rem; font-weight: 600; min-width: 35px; text-align: right; }

.recent-list { display: flex; flex-direction: column; gap: 0.75rem; }
.recent-item { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
.recent-item.matched { border-left: 3px solid var(--clr-green); }
.ri-type { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--clr-text-muted); margin-bottom: 0.25rem; display: block; }
.ri-q { font-size: 0.85rem; }
.ri-right { display: flex; flex-direction: column; align-items: flex-end; gap: 0.25rem; }
.ri-result { font-size: 1.1rem; }
.ri-merit { font-size: 0.8rem; color: var(--clr-text-muted); }
</style>
