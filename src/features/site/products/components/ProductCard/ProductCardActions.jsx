// import Link from "next/link";

// import {
//   FiShoppingCart,
//   FiPlus,
//   FiMinus,
//   FiTrash2,
// } from "react-icons/fi";

// export default function ProductCardActions({
//   quantity = 0,
//   stock = 0,
//   onAdd,
//   onQuantityChange,
// }) {
//   return (
//     <div className="mt-auto pt-2">

//       {/* Add To Cart */}
//       {quantity === 0 ? (

//         <button
//           type="button"
//           onClick={onAdd}
//           disabled={stock <= 0}
//           className="
//             flex min-h-11 w-full
//             items-center justify-center gap-2
//             rounded-full
//             bg-linear-to-l
//             from-brand-active
//             via-brand-primary
//             to-[#B99562]
//             px-3 py-3
//             text-sm font-medium text-white
//             shadow-sm
//             transition-all duration-300
//             cursor-pointer
//             hover:shadow-md hover:brightness-105
//             disabled:cursor-not-allowed
//             disabled:opacity-50
//           "
//         >
//           <FiShoppingCart size={20} />

//           {stock > 0
//             ? "افزودن به سبد خرید"
//             : "ناموجود"}
//         </button>

//       ) : (

//         <div className="flex flex-wrap items-center gap-2">

//           {/* Quantity Control */}
//           <div
//             className="
//               flex h-11 flex-1 basis-28
//               items-center justify-between
//               overflow-hidden rounded-full
//               border border-border-subtle
//               text-text-primary
//             "
//           >
//             <button
//               type="button"
//               aria-label="افزایش تعداد"
//               disabled={quantity >= stock}
//               onClick={() =>
//                 onQuantityChange(quantity + 1)
//               }
//               className="
//                 flex size-10 items-center justify-center
//                 cursor-pointer
//                 hover:bg-brand-soft
//                 disabled:opacity-40
//                 disabled:cursor-not-allowed
//               "
//             >
//               <FiPlus size={18} />
//             </button>

//             <span className="font-semibold" aria-live="polite">
//               {quantity.toLocaleString("fa-IR")}
//             </span>

//             <button
//               type="button"
//               aria-label={
//                 quantity === 1 ? "حذف محصول" : "کاهش تعداد"
//               }
//               onClick={() =>
//                 onQuantityChange(quantity - 1)
//               }
//               className="
//                 flex size-10 items-center justify-center
//                 cursor-pointer hover:bg-brand-soft
//               "
//             >
//               {quantity === 1
//                 ? <FiTrash2 size={17} />
//                 : <FiMinus size={18} />}
//             </button>

//           </div>

//           {/* View Cart */}
//           <Link
//             href="/cart"
//             className="
//               flex h-11 flex-1 basis-28
//               items-center justify-center gap-1.5
//               rounded-full border border-brand-primary
//               px-3 text-xs font-medium
//               text-brand-primary
//               transition-colors duration-300
//               hover:bg-brand-primary hover:text-white
//             "
//           >
//             <FiShoppingCart size={17} />
//             مشاهده سبد
//           </Link>

//         </div>
//       )}

//     </div>
//   );
// }