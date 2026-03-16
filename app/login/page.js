import { signInWithGoogle } from './actions'

export const dynamic = 'force-dynamic'

export default function LoginPage() {
    return (
        <main className="min-h-screen flex items-center justify-center bg-slate-950">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 w-full max-w-sm shadow-xl">
                <h1 className="text-2xl font-semibold text-white mb-2">
                    Sign in to your tasks
                </h1>
                <p className="text-slate-400 mb-6 text-sm">
                    Use your Google account to access your calendar and tasks.
                </p>

                <form action={signInWithGoogle}>
                    <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 rounded-lg bg-white text-slate-900 py-2.5 text-sm font-medium hover:bg-slate-100 transition"
                    >
                        <svg
                            className="w-5 h-5"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                fill="#EA4335"
                                d="M12 10.2v3.9h5.4c-.2 1.2-.9 2.3-2 3.1l3.2 2.5c1.9-1.7 3-4.1 3-7 0-.7-.1-1.4-.2-2H12z"
                            />
                            <path
                                fill="#34A853"
                                d="M6.6 14.3 5.9 14.8l-2.6 2c1.5 3 4.6 5.1 8.3 5.1 2.5 0 4.7-.8 6.2-2.3l-3.2-2.5c-.9.6-2 .9-3 .9-2.4 0-4.4-1.6-5.1-3.7z"
                            />
                            <path
                                fill="#4A90E2"
                                d="M3.3 7.4C2.6 8.6 2.2 10 2.2 11.5s.4 2.9 1.1 4.1l3.4-2.7C6.4 12.2 6.2 11.9 6.2 11.5c0-.4.1-.7.2-1.1L3.3 7.4z"
                            />
                            <path
                                fill="#FBBC05"
                                d="M11.6 4.3c1.3 0 2.4.5 3.3 1.4l2.4-2.4C15.9 1.8 13.8 1 11.6 1 7.9 1 4.8 3.1 3.3 6.1l3.4 2.7c.7-2.2 2.7-3.7 4.9-3.7z"
                            />
                        </svg>
                        <span>Continue with Google</span>
                    </button>
                </form>
            </div>
        </main>
    )
}
