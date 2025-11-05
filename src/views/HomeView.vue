<script setup>
import { onMounted, ref } from 'vue';
import axios from 'axios';
import TwoColumnLayout from '../components/TwoColumnLayout.vue';
import { RouterLink, useRouter } from 'vue-router';

const router = useRouter();
const invoices = ref([]);
const loading = ref(false);
const error = ref(null);

async function getInvoices() {
  try {
    loading.value = true;
    const response = await axios.get('http://localhost:8000/invoices/all');
    invoices.value = response.data;
  } catch (err) {
    console.error('Error fetching invoices:', err);
    error.value = 'Failed to load invoices';
  } finally {
    loading.value = false;
  }
}

function createInvoice() {
  router.push('/new/invoice');
}

onMounted(getInvoices);
</script>

<template>
  <TwoColumnLayout>
    <template #aside>
      <RouterLink to="/about" class="linki">About</RouterLink>
    </template>

    <template #main>
      <div class="invoices-container">
        <div class="header-div">
          <h2>Invoices</h2>
          <button @click="createInvoice">+ Add Invoice</button>
        </div>

        <div v-if="loading" class="status-msg">Loading invoices...</div>
        <div v-else-if="error" class="status-msg error">{{ error }}</div>

        <div v-else class="invoice-list">
          <div
            v-for="invoice in invoices"
            :key="invoice.id"
            class="invoice-card"
          >
            <div class="invoice-header">
              <p class="invoice-ref">{{ invoice.reference || 'No Reference' }}</p>
              <p class="invoice-date">
                Due: {{ new Date(invoice.due_date).toLocaleDateString() }}
              </p>
            </div>
            <div class="invoice-body">
              <p>Status: <strong>{{ invoice.status || 'Pending' }}</strong></p>
            </div>
          </div>
        </div>
      </div>
    </template>
  </TwoColumnLayout>
</template>

<style scoped>
.invoices-container {
  max-width: 900px;
  margin: 0 auto;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Header section */
.header-div {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.header-div h2 {
  font-size: 1.8rem;
  color: #333;
}

.header-div button {
  background-color: #007bff;
  color: #fff;
  font-weight: bold;
  border: none;
  border-radius: 6px;
  padding: 0.6rem 1.2rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.header-div button:hover {
  background-color: #0056b3;
}

/* Loading / Error states */
.status-msg {
  text-align: center;
  color: #666;
  margin: 2rem 0;
}

.status-msg.error {
  color: #c00;
}

/* Invoice list styles */
.invoice-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.2rem;
}

.invoice-card {
  background-color: #fff;
  border-radius: 8px;
  padding: 1.2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.invoice-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.invoice-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.8rem;
  color: #333;
  font-weight: 500;
}

.invoice-date {
  color: #777;
  font-size: 0.9rem;
}

.invoice-body {
  color: #444;
  font-size: 0.95rem;
}
</style>
