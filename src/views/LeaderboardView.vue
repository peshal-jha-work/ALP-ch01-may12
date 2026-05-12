<template>
  <main class="leaderboard-view">
    <div class="lb-inner">
      <div class="lb-header">
        <div>
          <h1 class="lb-title">🏆 National Leaderboard</h1>
          <p class="lb-subtitle">India's Top Cricket Coaching Minds – IPL 2024</p>
        </div>
        <div class="lb-filters">
          <button
            v-for="f in filters"
            :key="f.key"
            class="filter-btn"
            :class="{ active: activeFilter === f.key }"
            @click="activeFilter = f.key"
          >{{ f.label }}</button>
        </div>
      </div>

      <!-- Podium -->
      <div class="podium-section">
        <div class="podium-card podium-2">
          <div class="podium-avatar">🥈</div>
          <div class="podium-name">{{ store.leaderboard[1].name }}</div>
          <div class="podium-score">{{ store.leaderboard[1].score }}</div>
          <div class="podium-block p-block-2">2</div>
        </div>
        <div class="podium-card podium-1">
          <div class="podium-crown">👑</div>
          <div class="podium-avatar top">🥇</div>
          <div class="podium-name">{{ store.leaderboard[0].name }}</div>
          <div class="podium-score champion">{{ store.leaderboard[0].score }}</div>
          <div class="podium-block p-block-1">1</div>
        </div>
        <div class="podium-card podium-3">
          <div class="podium-avatar">🥉</div>
          <div class="podium-name">{{ store.leaderboard[2].name }}</div>
          <div class="podium-score">{{ store.leaderboard[2].score }}</div>
          <div class="podium-block p-block-3">3</div>
        </div>
      </div>

      <!-- Full Table -->
      <div class="lb-table card">
        <table class="lb-tbl">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Coach</th>
              <th>Tactical Score</th>
              <th>Matches</th>
              <th>Merit Bar</th>
              <th>Badge</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(player, i) in store.leaderboard" :key="player.rank" :class="{ 'my-row': i === 3 }">
              <td><span class="rank-num" :class="getRankClass(player.rank)">#{{ player.rank }}</span></td>
              <td>
                <div class="player-cell">
                  <div class="player-avatar" :style="{ background: getAvatarColor(i) }">
                    {{ player.name[0] }}
                  </div>
                  <span class="player-name">{{ player.name }}</span>
                  <span v-if="i === 3" class="you-tag">YOU</span>
                </div>
              </td>
              <td>
                <span class="score-cell">{{ player.score }}</span>
              </td>
              <td><span class="matches-cell">{{ player.matches }}</span></td>
              <td>
                <div class="merit-bar-wrap">
                  <div class="merit-bar-fill" :style="{ width: player.score + '%', background: getBarColor(player.score) }"></div>
                </div>
              </td>
              <td><span class="badge-emoji">{{ player.badge }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Your Stats Summary -->
      <div class="my-stats card">
        <h2 class="ms-title">Your Performance</h2>
        <div class="ms-grid">
          <div class="ms-stat" v-for="s in myStats" :key="s.label">
            <span class="ms-icon">{{ s.icon }}</span>
            <span class="ms-value">{{ s.value }}</span>
            <span class="ms-label">{{ s.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useMatchStore } from '../stores/matchStore'

const store = useMatchStore()
const activeFilter = ref('overall')

const filters = [
  { key: 'overall', label: 'All Time' },
  { key: 'season', label: 'IPL 2024' },
  { key: 'weekly', label: 'This Week' },
]

const myStats = [
  { icon: '🎯', value: store.score || 76, label: 'Tactical Score' },
  { icon: '🤝', value: `${store.fanDecisions.filter(d => d.matched).length}/${store.fanDecisions.length || 8}`, label: 'Captain Matches' },
  { icon: '📊', value: '82%', label: 'Avg Merit' },
  { icon: '🏅', value: '#4', label: 'National Rank' },
  { icon: '🏏', value: '30', label: 'Matches Played' },
  { icon: '⭐', value: 'Expert', label: 'Category' },
]

const getRankClass = (r) => r === 1 ? 'rank-gold' : r === 2 ? 'rank-silver' : r === 3 ? 'rank-bronze' : ''
const getAvatarColor = (i) => {
  const colors = ['linear-gradient(135deg,#ff6b35,#e85520)', 'linear-gradient(135deg,#94a3b8,#64748b)', 'linear-gradient(135deg,#cd853f,#a0522d)', 'linear-gradient(135deg,#4f8ef7,#3b7de8)', 'linear-gradient(135deg,#22c55e,#16a34a)', 'linear-gradient(135deg,#a855f7,#9333ea)']
  return colors[i % colors.length]
}
const getBarColor = (score) => score >= 85 ? '#ffd700' : score >= 70 ? '#4f8ef7' : '#22c55e'
</script>

<style scoped>
.leaderboard-view { flex: 1; padding: 2rem 1.5rem; }
.lb-inner { max-width: 960px; margin: 0 auto; }
.lb-header {
  display: flex; justify-content: space-between; align-items: flex-start;
  gap: 1rem; margin-bottom: 2.5rem; flex-wrap: wrap;
}
.lb-title { font-size: 2rem; margin-bottom: 0.25rem; }
.lb-subtitle { color: var(--clr-text-muted); font-size: 0.9rem; }
.lb-filters { display: flex; gap: 0.5rem; }
.filter-btn {
  padding: 0.4rem 1rem; border-radius: var(--radius-sm);
  border: 1px solid var(--clr-border);
  background: transparent; color: var(--clr-text-muted);
  font-size: 0.85rem; cursor: pointer; transition: var(--transition);
}
.filter-btn.active, .filter-btn:hover {
  background: rgba(255,107,53,0.12);
  border-color: var(--clr-primary);
  color: var(--clr-primary);
}

/* Podium */
.podium-section {
  display: flex; align-items: flex-end; justify-content: center;
  gap: 1rem; margin-bottom: 2.5rem;
}
.podium-card { text-align: center; display: flex; flex-direction: column; align-items: center; }
.podium-avatar { font-size: 2.5rem; }
.podium-avatar.top { font-size: 3rem; }
.podium-crown { font-size: 1.5rem; animation: float 3s ease-in-out infinite; }
.podium-name { font-size: 0.85rem; font-weight: 600; margin: 0.3rem 0; white-space: nowrap; }
.podium-score { font-family: 'Rajdhani', sans-serif; font-size: 1.4rem; font-weight: 700; }
.podium-score.champion { color: var(--clr-accent); }
.podium-block {
  width: 100px; margin-top: 0.5rem;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Rajdhani', sans-serif; font-size: 2rem; font-weight: 700;
  color: rgba(255,255,255,0.3); border-radius: 8px 8px 0 0;
}
.p-block-1 { height: 90px; background: linear-gradient(180deg, rgba(255,215,0,0.2) 0%, rgba(255,215,0,0.05) 100%); border: 1px solid rgba(255,215,0,0.2); }
.p-block-2 { height: 65px; background: linear-gradient(180deg, rgba(148,163,184,0.15) 0%, rgba(148,163,184,0.04) 100%); border: 1px solid rgba(148,163,184,0.15); }
.p-block-3 { height: 48px; background: linear-gradient(180deg, rgba(205,133,63,0.15) 0%, rgba(205,133,63,0.04) 100%); border: 1px solid rgba(205,133,63,0.15); }

/* Table */
.lb-table { overflow: hidden; padding: 0; margin-bottom: 1.5rem; }
.lb-tbl { width: 100%; border-collapse: collapse; }
.lb-tbl th {
  text-align: left; padding: 0.85rem 1rem;
  font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em;
  color: var(--clr-text-muted);
  border-bottom: 1px solid var(--clr-border);
}
.lb-tbl td { padding: 0.85rem 1rem; border-bottom: 1px solid rgba(255,255,255,0.03); }
.lb-tbl tbody tr:hover { background: rgba(255,255,255,0.02); }
.lb-tbl tbody tr:last-child td { border-bottom: none; }
.my-row { background: rgba(255,107,53,0.05) !important; }

.rank-num { font-family: 'Rajdhani', sans-serif; font-size: 1.1rem; font-weight: 700; }
.rank-gold { color: var(--clr-accent); }
.rank-silver { color: #94a3b8; }
.rank-bronze { color: #cd853f; }

.player-cell { display: flex; align-items: center; gap: 0.75rem; }
.player-avatar {
  width: 32px; height: 32px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.8rem; font-weight: 700; flex-shrink: 0;
}
.player-name { font-weight: 600; font-size: 0.9rem; }
.you-tag {
  font-size: 0.65rem; font-weight: 700; letter-spacing: 0.08em;
  background: rgba(255,107,53,0.2); color: var(--clr-primary);
  border: 1px solid rgba(255,107,53,0.3); border-radius: 999px;
  padding: 0.1rem 0.4rem;
}
.score-cell { font-family: 'Rajdhani', sans-serif; font-size: 1.1rem; font-weight: 700; }
.matches-cell { color: var(--clr-text-muted); font-size: 0.9rem; }
.merit-bar-wrap { height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; width: 100px; }
.merit-bar-fill { height: 6px; border-radius: 3px; transition: width 0.8s ease; }
.badge-emoji { font-size: 1.2rem; }

/* My Stats */
.my-stats { }
.ms-title { font-size: 1.25rem; margin-bottom: 1.25rem; }
.ms-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 1rem; }
.ms-stat {
  display: flex; flex-direction: column; align-items: center;
  text-align: center; padding: 1rem;
  background: var(--clr-surface2); border-radius: var(--radius-sm);
}
.ms-icon { font-size: 1.5rem; margin-bottom: 0.4rem; }
.ms-value { font-family: 'Rajdhani', sans-serif; font-size: 1.4rem; font-weight: 700; color: var(--clr-primary); }
.ms-label { font-size: 0.75rem; color: var(--clr-text-muted); }
</style>
