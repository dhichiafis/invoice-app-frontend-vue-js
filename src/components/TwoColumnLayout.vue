<script setup>
import { ref } from 'vue'

// controls sidebar visibility on mobile
const showSidebar = ref(false)

function toggleSidebar() {
  showSidebar.value = !showSidebar.value
}
</script>

<template>
  <div class="layout">
    <!-- Sidebar -->
    <aside :class="{ open: showSidebar }">
      <div class="logo">MyApp</div>
      <slot name="aside" />
    </aside>

    <!-- Main content -->
    <main>
      <header class="topbar">
        <button class="menu-btn" @click="toggleSidebar">
          ☰
        </button>
        <h1 class="page-title">Dashboard</h1>
      </header>

      <section class="main-content">
        <slot name="main" />
      </section>
    </main>
  </div>
</template>

<style scoped>
/* Global layout container */
.layout {
  display: flex;
  height: 100vh;
  font-family: 'Segoe UI', Tahom]a, Geneva, Verdana, sans-serif;
  background-color: #f6f8fa;
  overflow: hidden;
}

/* Sidebar styles */
aside {
  background-color: #111;
  color: white;
  width: 220px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.3s ease;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.2);
}

aside .logo {
  font-weight: bold;
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
}

aside ::v-deep(a),
.linki {
  display: block;
  width: 100%;
  text-align: center;
  background-color: #222;
  color: white;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  text-decoration: none;
  margin-bottom: 0.75rem;
  transition: all 0.2s ease;
}

aside ::v-deep(a:hover),
.linki:hover {
  background-color: #0055cc;
}

/* Main content area */
main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

/* Topbar (mobile visible) */
.topbar {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  background-color: #fff;
  padding: 1rem;
  border-bottom: 1px solid #ddd;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
}

.menu-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  margin-right: 1rem;
  cursor: pointer;
  display: none; /* Hidden on desktop */
}

.page-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
}

.main-content {
  flex: 1;
  padding: 1.5rem;
}

/* ✅ Responsive Behavior */

/* On mobile: sidebar hidden by default */
@media (max-width: 768px) {
  aside {
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    transform: translateX(-100%);
    z-index: 100;
  }

  aside.open {
    transform: translateX(0);
  }

  .menu-btn {
    display: inline-block;
  }

  /* Add a backdrop when sidebar is open */
  aside.open::after {
    content: '';
    position: fixed;
    top: 0;
    left: 220px;
    width: calc(100vw - 220px);
    height: 100vh;
    background: rgba(0, 0, 0, 0.4);
  }
}

/* On medium+ screens: sidebar always visible */
@media (min-width: 769px) {
  aside {
    transform: none !important;
    position: static;
  }
}
</style>

