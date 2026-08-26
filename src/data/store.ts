import { apiClient } from '../api/client'
import { initialCounterState } from './mockData'
import type { CounterState } from '../types'

const COUNTER_KEY = 'mcp_test_sweep_counter'

function loadCounter(): CounterState {
  const savedValue = localStorage.getItem(COUNTER_KEY)

  if (savedValue) {
    return JSON.parse(savedValue) as CounterState
  }

  localStorage.setItem(COUNTER_KEY, JSON.stringify(initialCounterState))
  return initialCounterState
}

function localGetCounter(): CounterState {
  return loadCounter()
}

function localUpdateCounter(value: number): CounterState {
  const counter = { value: Math.max(0, value) }
  localStorage.setItem(COUNTER_KEY, JSON.stringify(counter))
  return counter
}

// TODO(USE_MOCK): verify path and response shape against the real backend before flipping this to false.
export const USE_MOCK = true

export async function getCounter(): Promise<CounterState> {
  if (USE_MOCK) {
    return localGetCounter()
  }

  const response = await apiClient.get<CounterState>('/api/v1/counter')
  return response.data
}

export async function updateCounter(value: number): Promise<CounterState> {
  if (USE_MOCK) {
    return localUpdateCounter(value)
  }

  const response = await apiClient.put<CounterState>('/api/v1/counter', { value })
  return response.data
}
