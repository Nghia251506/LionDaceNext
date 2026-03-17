'use client'
import { useMe } from "@/features/auth/hooks/use-auth";
import React from "react";

export function AuthInitializer({ children }: { children: React.ReactNode }) {
    // Thằng này sẽ âm thầm chạy dưới nền để "hồi phục" Store
    useMe();

    return (<>{ children } </>);
}