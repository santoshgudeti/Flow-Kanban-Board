import { useEffect, useReducer } from "react";
import { boardReducer, initialState } from "../store/reducer";
import { BoardState } from "../types";

const STORAGE_KEY = "flow_tasks";

function getInitialState(): BoardState {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            return JSON.parse(saved) as BoardState;
        } catch (e) {
            console.error("Failed to parse tasks from localStorage", e);
        }
    }
    return initialState;
}

export function useBoard() {
    const [state, dispatch] = useReducer(boardReducer, undefined, getInitialState);

    // Save to localStorage whenever state changes
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state]);

    return [state, dispatch] as const;
}
