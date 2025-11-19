import { create } from 'zustand'

interface PromptVariable {
  key: string
  value: string
  type: 'text' | 'number' | 'select'
  options?: string[]
}

interface PromptBuilderState {
  title: string
  content: string
  variables: PromptVariable[]
  setTitle: (title: string) => void
  setContent: (content: string) => void
  addVariable: (variable: PromptVariable) => void
  updateVariable: (index: number, variable: PromptVariable) => void
  removeVariable: (index: number) => void
  reset: () => void
}

export const usePromptBuilder = create<PromptBuilderState>((set) => ({
  title: '',
  content: '',
  variables: [],
  setTitle: (title) => set({ title }),
  setContent: (content) => set({ content }),
  addVariable: (variable) =>
    set((state) => ({ variables: [...state.variables, variable] })),
  updateVariable: (index, variable) =>
    set((state) => ({
      variables: state.variables.map((v, i) => (i === index ? variable : v)),
    })),
  removeVariable: (index) =>
    set((state) => ({
      variables: state.variables.filter((_, i) => i !== index),
    })),
  reset: () => set({ title: '', content: '', variables: [] }),
}))
