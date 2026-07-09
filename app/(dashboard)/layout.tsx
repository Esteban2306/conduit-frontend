import { AuthGate } from "@/src/components/auth/auth-gate";
import { DashboardShell } from "@/src/components/layout/dashboard-shell";

const SKIP_AUTH =
process.env.NEXT_PUBLIC_SKIP_AUTH === "true";

export default function DashboardLayout({
    children,
}:{
    children:React.ReactNode
}){
    if(SKIP_AUTH){
        return (
            <DashboardShell>
                {children}
            </DashboardShell>
        )
    }

    return(
        <AuthGate>
            <DashboardShell>
                {children}
            </DashboardShell>
        </AuthGate>
    )
}
