"use client";

import { Wishlistcontext } from "@/app/context/wishlistContext";
import { AddAWishlist } from "@/app/Services/WishlistActions/AddtoWishlist";
import { DeleteAWishlist } from "@/app/Services/WishlistActions/deleteWishlist";
import { GetmyWishlist } from "@/app/Services/WishlistActions/GetmyWishlist";
import { Heart } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { toast } from "sonner";

export default function ADDtoWishlist({
  id,
  detailsPage,
}: {
  id: string;
  detailsPage: boolean;
}) {
  const { Wishlist, setWishlist } = useContext(Wishlistcontext);
  const { data: session } = useSession();
  const route = useRouter();
  const isSaved =
    Wishlist?.data?.some((item) => item._id == id) ?? false;

  async function toggleWishlist() {
    try {
      const res = isSaved ? await DeleteAWishlist(id) : await AddAWishlist(id);
      if (res.status == "success") {
        const wishlist = await GetmyWishlist();
        setWishlist(wishlist);
        toast.success(res.message);
      } else {
        toast.error(res.message ?? "Could not update your wishlist.");
      }
    } catch {
      toast.error("Could not update your wishlist.");
    }
  }

  return (
    <>
      {session ? (
        <>
          {" "}
          {detailsPage ? (
            <button
              onClick={toggleWishlist}
              className={`inline-flex cursor-pointer  items-center justify-center w-full mt-3 gap-2 rounded-lg border border-[#dfe4ea] bg-white px-5 py-3 text-xs font-bold text-[#667180] transition-all duration-150 active:scale-[0.98] ${isSaved ? "" : "hover:border-[#E3BB70] hover:text-[#E3BB70] focus-visible:ring-[#E3BB70]"} focus-visible:outline-none focus-visible:ring-2 `}
            >
              <Heart
                size={15}
                className={isSaved ? "text-transparent" : ""}
                fill={isSaved ? "red" : "white"}
              />{" "}
              {isSaved ? "Saved to Wishlist" : "Add to Wishlist"}
            </button>
          ) : (
            <button
              onClick={toggleWishlist}
              aria-label={
                isSaved ? "Remove from wishlist" : "Add to wishlist"
              }
              className={`absolute right-3 top-3 z-10 cursor-pointer grid size-8 place-items-center rounded-full active:scale-[0.98] bg-white/90 ${isSaved ? "" : "text-[#151922] hover:bg-[#151922] hover:text-white"}  shadow-sm transition-all duration-150   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3BB70]`}
            >
              <Heart
                size={14}
                className={isSaved ? "text-transparent" : ""}
                fill={isSaved ? "red" : "white"}
              />
            </button>
          )}
        </>
      ) : (
        <>
          {" "}
          {detailsPage ? (
            <button
              onClick={() => {
                route.push("/LogIn");
              }}
              className={`inline-flex cursor-pointer  items-center justify-center w-full mt-3 gap-2 rounded-lg border border-[#dfe4ea] bg-white px-5 py-3 text-xs font-bold text-[#667180] transition-all duration-150 active:scale-[0.98] hover:border-[#E3BB70] hover:text-[#E3BB70] focus-visible:ring-[#E3BB70] focus-visible:outline-none focus-visible:ring-2 `}
            >
              <Heart size={15} /> Add to Wishlist
            </button>
          ) : (
            <button
              onClick={() => {
                route.push("/LogIn");
              }}
              aria-label="Add to wishlist"
              className={`absolute right-3 top-3 z-10 cursor-pointer grid size-8 place-items-center rounded-full active:scale-[0.98] bg-white/90  text-[#151922] hover:bg-[#151922] hover:text-white  shadow-sm transition-all duration-150   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3BB70]`}
            >
              <Heart size={14} />
            </button>
          )}
        </>
      )}
    </>
  );
}
