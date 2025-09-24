// import React from "react";
// import ProductCard from "./ProductCard";

// function App() {
//   const handleAddToCart = () => {
//     alert("เพิ่มลงตะกร้าแล้ว!");
//   };

//   return (
//     <main className="min-h-screen w-full bg-gray-200 px-4 py-6">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-2xl font-bold text-center mb-6">
//           รายการสินค้าของเรา
//         </h1>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
//           <ProductCard
//             imageUrl="https://media.wired.com/photos/67896cc4ad521e22ddd81136/3:2/w_2560%2Cc_limit/Nintendo-Switch-2-screen-joy-cons-SOURCE-Nintendo.jpg"
//             title="Nintendo switch 2"
//             description="เครื่องเล่นเกมอัจฉริยะเเละยอดเยี่ยมที่สุด"
//             price={18800}
//             onAddToCart={handleAddToCart}
//           />
//           <ProductCard
//             imageUrl="https://images.macrumors.com/t/h94LDq8hcQZUYyGkE_wGSaDm1bE=/1600x0/article-new/2025/09/series-11.jpg"
//             title="Apple Watch Series 11"
//             description="นาฬิกาสุดหรู กันน้ำ ดีไซน์ทันสมัย"
//             price={14900}
//             onAddToCart={handleAddToCart}
//           />
//           <ProductCard
//             imageUrl="https://assets.christiandior.com/is/image/diorprod/M4600UTZQM928_E01?$default_GHC$&crop=455,1200,1045,624&wid=1850&hei=2000&scale=0.875&bfc=on&qlt=85"
//             title="กระเป๋า Small 30 Montaigne Pocket"
//             description="กระเป๋าของแท้ ดีไซน์คลาสสิค"
//             price={3590}
//             onAddToCart={handleAddToCart}
//           />
//         </div>
//       </div>
//     </main>
//   );
// }

import React, { useState } from "react";
import Navbar from "./Navbar";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-gray-200 min-h-screen">
      <Navbar isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />

      <div
        className={`pt-20 max-w-4xl mx-auto px-4 transition-all duration-300 ${
          isMenuOpen ? "mt-40" : ""
        }`}
      >
        <h1 className="text-2xl font-bold mb-4">เนื้อหาหลักของหน้าเว็บ</h1>
        <p>
          นี้คือส่วนเนื้อหาของหน้าเว็บที่อยู่ใต้ Navigation Bar ลองปรับขนาดหน้าจอเพื่อดูการทำงานของ Responsive Navbar
        </p>
      </div>
    </div>
  );
}

export default App;
