import { createSlice } from "@reduxjs/toolkit"

const tasksSlice = createSlice({
    name: "tasks",
    initialState: [],
    reducers: {
        addTask: (state, action) => {
            state.push({
                id: Date.now(),
                title: action.payload.title,
                body: action.payload.body,
                completed: false,
            })
        },
        deleteTask: (state, action) => {
            return state.filter(task => task.id !== action.payload)
        },
        toggleCompleted: (state, action) => {
            const task = state.find(t => t.id === action.payload)
            if (task) task.completed = !task.completed
        },
        clearAll: () => {
            return []
        },
    },
})

export const { addTask, deleteTask, toggleCompleted, clearAll } = tasksSlice.actions
export default tasksSlice.reducer
