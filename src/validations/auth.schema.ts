import {z} from "zod"
export const signupSchema=z.object({
    username:z.string().min(3,"username must be at least 3 characaters")
                       .max(10,"username must not exceed 10 charcaters"),
    password:z.string().min(8,"password must be at least 8 characaters")
                       .max(20,"username must not exceed 20 charcaters")
                       .regex(/[A-Z]/, "Must contain at least one uppercase letter")
                       .regex(/[a-z]/, "Must contain at least one lowercase letter")
                       .regex(/[0-9]/, "Must contain at least one number")
                       .regex(/[^A-Za-z0-9]/, "Must contain at least one special character"),
})