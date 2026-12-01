import Image from "next/image";
import { signOutAction } from "@/lib/actions/auth";

type UserMenuProps = {
  name: string | null;
  email: string;
  image: string | null;
};

export function UserMenu({ name, email, image }: UserMenuProps) {
  return (
    <div className="flex items-center gap-3 px-2">
      {image ? (
        <Image src={image} alt="" width={32} height={32} className="size-8 rounded-full" />
      ) : (
        <span className="flex size-8 items-center justify-center rounded-full bg-zinc-200 text-sm font-medium">
          {(name ?? email).charAt(0).toUpperCase()}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm font-medium text-zinc-900">{name ?? email}</span>
        <form action={signOutAction}>
          <button type="submit" className="text-xs text-zinc-500 hover:text-zinc-900">
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
