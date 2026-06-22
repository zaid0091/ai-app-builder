import { PricingTable } from "@clerk/nextjs"
import { dark } from "@clerk/themes"
import { BlueTitle } from "./reusables"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog"

interface PricingModalProps {
    children: React.ReactNode,
    reason?: "credits" | "upgrade"
}

const PricingModal = ({ children, reason = "upgrade" }: PricingModalProps) => {
    const title = reason === "credits" ? "Get More Credits" : "Upgrade Your Plan"
    const description = reason === "credits" ? "You have used all your free credits. Purchase to continue building " : "Choose a plan that fits how much you build. "

    return (
        <Dialog>
            <DialogTrigger className={"cursor-pointer"}>{children}</DialogTrigger>
            <DialogContent className={"border-white/8 bg-[#0f0f0f] p-0 text-white sm:max-w-6xl max-h-[90dvh] overflow-y-auto"}>
                <DialogHeader className="px-6 pt-6 pb-2">
                    <DialogTitle className="font-serif text-xl tracking-tight text-white/90">
                        <BlueTitle className="text-4xl" >{title}</BlueTitle>
                    </DialogTitle>
                    <DialogDescription className="text-sm text-white/35">
                        {description}
                    </DialogDescription>
                </DialogHeader>

                <div className="px-6 pb-6">
                    <PricingTable
                        appearance={{
                            theme: dark,
                        
                        }}
                        checkoutProps={{
                            appearance: {
                                elements: {
                                    drawerRoot: {
                                        zIndex: 2000,
                                    },
                                },
                            },
                        }}
                    />
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default PricingModal