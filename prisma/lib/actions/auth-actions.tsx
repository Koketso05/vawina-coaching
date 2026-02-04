'use server';

import { headers } from "next/headers";
import { auth } from "../auth";
import { auth } from "../";

export async function getCurrentUser() {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    return session?.user;
}