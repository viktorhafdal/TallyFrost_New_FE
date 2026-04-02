import * as z from 'zod/v4'

export const emailSchema = z.email('Email is required.')
export const passwordSchema = z.string().min(1, 'Password is required.')

export const loginSchema = z.object({
    userEmail: emailSchema,
    password: passwordSchema,
})

export const signupSchema = z.object({
    username: z.string().min(1, 'Username is required.'),
    userEmail: emailSchema,
    password: passwordSchema,
})

export type LoginSchema = z.infer<typeof loginSchema>
export type SignUpSchema = z.infer<typeof signupSchema>