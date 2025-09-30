import { redirect } from "next/navigation";

import { ROUTES } from "@/shared/config/routes";

export const SignInPage = () => redirect(ROUTES.SIGN_IN);
