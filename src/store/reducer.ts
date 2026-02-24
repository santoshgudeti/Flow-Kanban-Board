import { Action, BoardState } from "../types";

export const initialState: BoardState = [];

export function boardReducer(state: BoardState, action: Action): BoardState {
    switch (action.type) {
        case "INITIALIZE":
            return action.payload;

        case "ADD_TASK":
            return [...state, action.payload];

        case "MOVE_TASK":
            return state.map((task) =>
                task.id === action.payload.id
                    ? { ...task, status: action.payload.status }
                    : task
            );

        case "DELETE_TASK":
            return state.filter((task) => task.id !== action.payload);

        case "UPDATE_TASK":
            return state.map((task) =>
                task.id === action.payload.id
                    ? { ...task, title: action.payload.title, description: action.payload.description }
                    : task
            );

        case "REORDER_TASKS":
            return action.payload;

        default:
            return state;
    }
}
