import { redirect } from "next/navigation";

import { ROUTES } from "@/shared/config/routes";

export const SignUpPage = () => redirect(ROUTES.SIGN_UP);
