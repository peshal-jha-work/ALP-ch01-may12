<template>
  <main class="home-view">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-bg">
        <div class="hero-orb hero-orb-1"></div>
        <div class="hero-orb hero-orb-2"></div>
        <div class="hero-grid"></div>
      </div>
      <div class="hero-inner">
        <div class="hero-badge animate-slide-up">
          <span class="badge badge-live">LIVE NOW</span>
          <span class="hero-badge-text">IPL 2024 Season Active</span>
        </div>
        <h1 class="hero-title animate-slide-up">
          Think Like a<br />
          <span class="gradient-text">Cricket Captain</span>
        </h1>
        <p class="hero-desc animate-slide-up">
          Make real-time fielding &amp; bowling decisions during live IPL matches.
          Compete against the captain's actual choices and earn your spot on the
          <strong>national leaderboard</strong>.
        </p>
        <div class="hero-cta animate-slide-up">
          <router-link :to="`/simulator/${matchData[0].id}`" class="btn-primary" style="font-size:1rem; padding: 0.8rem 2rem;">
            🏏 Join Live Match
          </router-link>
          <router-link to="/leaderboard" class="btn-ghost" style="font-size:0.95rem;">
            View Leaderboard →
          </router-link>
        </div>
        <div class="hero-stats animate-slide-up">
          <div class="hero-stat" v-for="stat in heroStats" :key="stat.label">
            <span class="hero-stat-value">{{ stat.value }}</span>
            <span class="hero-stat-label">{{ stat.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Live Matches -->
    <section class="section">
      <div class="section-inner">
        <div class="section-header">
          <h2 class="section-title">🔴 Live Matches</h2>
          <span class="badge badge-live">2 Active</span>
        </div>
        <div class="match-grid">
          <MatchCard v-for="match in matchData" :key="match.id" :match="match" />
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="section how-section">
      <div class="section-inner">
        <h2 class="section-title center-title">How It Works</h2>
        <p class="section-subtitle">Four steps to become the Ultimate IPL Coach</p>
        <div class="steps-grid">
          <div class="step-card" v-for="(step, i) in steps" :key="i">
            <div class="step-icon">{{ step.icon }}</div>
            <div class="step-number">0{{ i + 1 }}</div>
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-desc">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="section">
      <div class="section-inner">
        <h2 class="section-title center-title">Why IPLCoach?</h2>
        <div class="features-grid">
          <div class="feature-card" v-for="feat in features" :key="feat.title">
            <div class="feature-icon">{{ feat.icon }}</div>
            <h3>{{ feat.title }}</h3>
            <p>{{ feat.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import MatchCard from '../components/MatchCard.vue'
import { matchData } from '../data/matchData'

const heroStats = [
  { value: '2.4M+', label: 'Fans Playing' },
  { value: '18 IPL', label: 'Seasons Data' },
  { value: '94%', label: 'Accuracy Model' },
  { value: '₹10L', label: 'Prize Pool' },
]

const steps = [
  { icon: '🎮', title: 'Join a Live Match', desc: 'Pick any ongoing IPL match and enter the coaching simulator in real time.' },
  { icon: '🧠', title: 'Make Your Call', desc: 'Choose field placements and bowling changes within a 30-second window.' },
  { icon: '📊', title: 'Get Scored', desc: 'Your decisions are scored against historical data and the captain\'s actual move.' },
  { icon: '🏆', title: 'Climb the Board', desc: 'Accumulate tactical merit points and earn recognition as India\'s top cricket mind.' },
]

const features = [
  { icon: '⚡', title: 'Real-Time Decisions', desc: 'Decisions pop up live during actual match moments – no replays, just raw instinct.' },
  { icon: '📈', title: 'Historical Intelligence', desc: '18 seasons of IPL data power every decision rating for ultimate accuracy.' },
  { icon: '🤝', title: 'Captain Comparison', desc: 'See exactly what Rohit, Dhoni, or Hardik decided and why – with full breakdown.' },
  { icon: '🏅', title: 'Merit Scoring', desc: 'Unique algorithm rates tactical merit 0–100 – not just right/wrong.' },
  { icon: '👥', title: 'National Leaderboard', desc: 'Compete across India. Top coaches get featured and win exclusive rewards.' },
  { icon: '📱', title: 'Mobile Ready', desc: 'Fully responsive – make decisions from anywhere, anytime during the match.' },
]
</script>

<style scoped>
.home-view { flex: 1; }

/* Hero */
.hero {
  position: relative;
  padding: 5rem 1.5rem 4rem;
  overflow: hidden;
  min-height: 90vh;
  display: flex;
  align-items: center;
}
.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.hero-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.35;
  animation: float 8s ease-in-out infinite;
}
.hero-orb-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, var(--clr-primary) 0%, transparent 70%);
  top: -150px;
  right: -100px;
}
.hero-orb-2 {
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, var(--clr-accent) 0%, transparent 70%);
  bottom: -100px;
  left: -50px;
  animation-delay: -4s;
}
.hero-grid {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
  background-size: 60px 60px;
}
.hero-inner {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}
.hero-badge {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  justify-content: center;
  margin-bottom: 1.5rem;
}
.hero-badge-text {
  font-size: 0.85rem;
  color: var(--clr-text-muted);
  font-weight: 500;
}
.hero-title {
  font-size: clamp(2.5rem, 7vw, 5rem);
  line-height: 1.1;
  margin-bottom: 1.25rem;
}
.gradient-text {
  background: linear-gradient(135deg, var(--clr-primary) 0%, var(--clr-accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% 200%;
  animation: gradient-shift 4s ease infinite;
}
.hero-desc {
  font-size: 1.1rem;
  color: var(--clr-text-muted);
  line-height: 1.75;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}
.hero-desc strong { color: var(--clr-text); }
.hero-cta {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}
.hero-stats {
  display: flex;
  gap: 2rem;
  justify-content: center;
  flex-wrap: wrap;
  padding: 1.5rem;
  background: rgba(255,255,255,0.03);
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-lg);
}
.hero-stat { text-align: center; }
.hero-stat-value {
  display: block;
  font-family: 'Rajdhani', sans-serif;
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--clr-primary);
}
.hero-stat-label {
  font-size: 0.8rem;
  color: var(--clr-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.07em;
}

/* Sections */
.section { padding: 4rem 1.5rem; }
.section-inner { max-width: 1280px; margin: 0 auto; }
.section-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.75rem;
}
.section-title {
  font-size: 1.75rem;
  font-weight: 700;
}
.center-title { text-align: center; margin-bottom: 0.5rem; }
.section-subtitle { text-align: center; color: var(--clr-text-muted); margin-bottom: 2.5rem; }

.match-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 1.25rem;
}

/* How It Works */
.how-section { background: rgba(255,255,255,0.015); border-top: 1px solid var(--clr-border); border-bottom: 1px solid var(--clr-border); }
.steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.5rem;
}
.step-card {
  background: var(--clr-surface);
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-md);
  padding: 1.75rem 1.25rem;
  position: relative;
  transition: var(--transition);
}
.step-card:hover {
  border-color: rgba(255, 107, 53, 0.3);
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0,0,0,0.25);
}
.step-icon { font-size: 2rem; margin-bottom: 0.5rem; }
.step-number {
  position: absolute;
  top: 1rem;
  right: 1.25rem;
  font-family: 'Rajdhani', sans-serif;
  font-size: 2.5rem;
  font-weight: 700;
  color: rgba(255,255,255,0.04);
  line-height: 1;
}
.step-title { font-size: 1.1rem; margin-bottom: 0.5rem; }
.step-desc { font-size: 0.85rem; color: var(--clr-text-muted); line-height: 1.6; }

/* Features */
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.25rem;
}
.feature-card {
  background: var(--clr-surface);
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-md);
  padding: 1.5rem;
  transition: var(--transition);
}
.feature-card:hover {
  background: var(--clr-surface2);
  border-color: rgba(255,107,53,0.2);
}
.feature-icon { font-size: 1.75rem; margin-bottom: 0.75rem; }
.feature-card h3 { font-size: 1.05rem; margin-bottom: 0.4rem; }
.feature-card p { font-size: 0.85rem; color: var(--clr-text-muted); line-height: 1.6; }
</style>
