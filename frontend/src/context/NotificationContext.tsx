"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";

export interface Notification {
    id: number;
    message: string;
    type: "success" | "error" | "loading";
    fading?: boolean;
}

interface NotificationContextType {
    notifications: Notification[];
    addNotification: (message: string, type?: Notification["type"]) => number;
    removeNotification: (id: number) => void;
    updateNotification: (id: number, newProps: Partial<Notification>) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: {children: ReactNode }) {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const addNotification = (message: string, type: Notification["type"] = "loading") => {
        const id = Date.now(); // simple unique id
        setNotifications(prev => [...prev, { id, message, type }]);
        // optional: auto-remove after 3s
        setTimeout(() => removeNotification(id), 5000);
        return id;
    };

    const updateNotification = (id: number, newProps: Partial<Notification>) => {
        setNotifications(prev => prev.map(noti => noti.id === id ? {...noti, ...newProps} : noti));
    }

    const removeNotification = (id: number) => {
        setNotifications(prev => prev.filter(n => (n.id === id ? {...n, fading: true} : n)));

        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }, 500);
    };

    return (
        <NotificationContext.Provider value={{ notifications, addNotification, removeNotification, updateNotification }}>
            {children}
        </NotificationContext.Provider>
    );
}

export function useNotification() {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error("useNotification must be used within a NotificationProvider");
    }
    return context;
}
