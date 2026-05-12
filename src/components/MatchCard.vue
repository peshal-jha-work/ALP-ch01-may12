<template>
  <div class="match-card" :class="{ 'match-card--live': match.status === 'LIVE' }">
    <div class="match-card-header">
      <span class="badge" :class="match.status === 'LIVE' ? 'badge-live' : 'badge-upcoming'">
        {{ match.status }}
      </span>
      <span class="match-venue">📍 {{ match.venue.split(',')[0] }}</span>
    </div>

    <div class="teams-row">
      <div class="team">
        <span class="team-logo">{{ match.team1.logo }}</span>
        <div class="team-info">
          <span class="team-name" :style="{ color: match.team1.color }">{{ match.team1.shortName }}</span>
          <span v-if="match.team1.score" class="team-score">{{ match.team1.score }} ({{ match.team1.overs }})</span>
        </div>
      </div>
      <div class="vs-badge">VS</div>
      <div class="team team-right">
        <div class="team-info text-right">
          <span class="team-name" :style="{ color: match.team2.color || '#fff' }">{{ match.team2.shortName }}</span>
        </div>
        <span class="team-logo">{{ match.team2.logo }}</span>
      </div>
    </div>

    <div class="match-meta">{{ match.toss }}</div>

    <div class="match-card-footer">
      <router-link
        v-if="match.status === 'LIVE'"
        :to="`/simulator/${match.id}`"
        class="btn-primary"
        style="font-size: 0.85rem; padding: 0.5rem 1.2rem;"
      >
        🏏 Simulate Now
      </router-link>
      <span v-else class="upcoming-label">Starts Soon</span>
    </div>
  </div>
</template>

<script setup>
defineProps({ match: Object })
</script>

<style scoped>
.match-card {
  background: var(--clr-surface);
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-md);
  padding: 1.25rem;
  transition: var(--transition);
  cursor: pointer;
}
.match-card--live {
  border-color: rgba(239, 68, 68, 0.2);
  animation: pulse-glow 3s ease-in-out infinite;
}
.match-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(0,0,0,0.3);
}
.match-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}
.badge-upcoming {
  background: rgba(79, 142, 247, 0.15);
  color: var(--clr-blue);
  border: 1px solid rgba(79, 142, 247, 0.3);
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.05em;
}
.match-venue {
  font-size: 0.78rem;
  color: var(--clr-text-muted);
}
.teams-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}
.team {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.team-right { justify-content: flex-end; }
.text-right { text-align: right; }
.team-logo { font-size: 2rem; }
.team-info { display: flex; flex-direction: column; }
.team-name {
  font-family: 'Rajdhani', sans-serif;
  font-size: 1.2rem;
  font-weight: 700;
}
.team-score {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--clr-text-muted);
}
.vs-badge {
  font-family: 'Rajdhani', sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--clr-text-muted);
  border: 1px solid var(--clr-border);
  border-radius: 6px;
  padding: 0.2rem 0.5rem;
}
.match-meta {
  font-size: 0.78rem;
  color: var(--clr-text-muted);
  margin-bottom: 1rem;
  line-height: 1.5;
}
.match-card-footer { display: flex; align-items: center; }
.upcoming-label {
  font-size: 0.82rem;
  color: var(--clr-blue);
  font-weight: 600;
}
</style>
