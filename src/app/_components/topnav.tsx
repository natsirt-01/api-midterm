import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs"; 
export default function TopNav() { 
    return ( 
    <nav className="w-full"> 
    {/* Only show sign in */} 
        <SignedOut> 
            <div className="flex justify-center items-center min-h-screen"> 
                <SignInButton mode="modal"> 
                    <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-pink-400 via-purple-400 
                    to-sky-400 text-white text-lg font-semibold shadow-lg hover:opacity-90 transition"> 
                    Sign In </button> 
                </SignInButton> 
            </div> 
        </SignedOut> 
        
        <SignedIn> 
            <nav className="fixed bottom-6 right-6 z-50"> 
                <UserButton 
                appearance={{ 
                    elements: 
                    { avatarBox: "w-12 h-12 shadow-xl ring-2 ring-pink-400 hover:scale-105 transition-transform" } 
                }} 
                /> 
            </nav> 
        </SignedIn> 
            </nav> 
        ); 
    }