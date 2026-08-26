export interface CounterState {
  value: number
}

export type CounterAction = 'increment' | 'decrement' | 'reset'
