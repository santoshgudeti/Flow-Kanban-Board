import { useEffect, useReducer } from "react";
import { boardReducer, initialState } from "../store/reducer";
import { BoardState } from "../types";

const STORAGE_KEY = "flow_tasks";

export function useBoard() {
    const [state, dispatch] = useReducer(boardReducer, initialState);

    // Load from localStorage
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved) as BoardState;
                dispatch({ type: "INITIALIZE", payload: parsed });
            } catch (e) {
                console.error("Failed to parse tasks from localStorage", e);
            }
        }
    }, []);

    // Save to localStorage
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state]);

    return [state, dispatch] as const;
}
