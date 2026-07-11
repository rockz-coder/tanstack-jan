import { Link } from "@tanstack/react-router";
import { ModeToggle } from "../mode-toggle";
import { Button, buttonVariants } from "../ui/button";
import { authClient } from "#/lib/auth-client";
import { toast } from "sonner";


export function Navbar() {

    const {data: session, isPending} = authClient.useSession();

    const handleSignOut = async () => {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    toast.success('Signed out successfully');
                },
                onError: ({error}) => {
                    toast.error(error.message);
                }
            }
        })
    }

    return (
        <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60:">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
                <div className="flex items-center gap-2">
                    <img src="https://tse4.mm.bing.net/th/id/OIP.c2lOSC2n3l87Do0OD-MQ_wHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" width="30" height="30" alt="" />
                    <h1 className="text-lg font-semibold"> Tanstack Start</h1>
                </div>
                <div className="flex items-center gap-3">
                    <ModeToggle/>
                     { isPending ? null : session ? (
                        <>
                         <Button onSubmit={handleSignOut} variant="secondary"> Logout </Button>
                        <Link to="/"> Dashboard </Link>
                       
                        </>
                     ) : (
                        <>
                        <Link to="/auth/login" className={buttonVariants({variant: 'secondary'})}> Login </Link>
                    <Link to="/auth/signup" className={buttonVariants()}> Signup </Link>
                        </>
                     ) }
                    
                </div>
            </div>
        </nav>
    )
}                   