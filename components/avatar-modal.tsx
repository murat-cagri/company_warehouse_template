import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from 'lucide-react';

interface AvatarModalProps {
    name: string;
    role: string;
}

function AvatarModal({name, role}: AvatarModalProps) {
    return(
        <DropdownMenu>
            <DropdownMenuTrigger>
                <div className="flex items-center gap-3 p-1 rounded-full border bg-foreground/5 focus:ring-0 ring-0">
                    <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>{name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col items-start">
                        <span className="text-sm font-medium">{name}</span>
                        <span className="text-xs text-muted-foreground">{role}</span>
                    </div>
                    <ChevronDown className="size-6" />
                </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>Profile</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuLabel className={"text-red-600"}>Logout</DropdownMenuLabel>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export {AvatarModal}