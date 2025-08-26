

// export default function LandingPage() {
//   return (
//     <div className="font-sans text-gray-800">
//       {/* Hero Section */}
//       <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20 px-6">
//         <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
//           <div>
//             <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
//               Next generation digital banking
//             </h1>
//             <p className="text-xl opacity-90 mb-8">
//               Take your financial life online. Your Easybank account will be a one-stop-shop for spending, saving, budgeting, investing, and much more.
//             </p>
//             <button className="bg-bright-green hover:bg-green-500 text-white font-semibold py-3 px-8 rounded-full shadow-lg transform transition hover:scale-105">
//               Request Invite
//             </button>
//           </div>
//           <div>
//             <img
//               src="https://bank-website.vercel.app/static/media/hero-mobile.68e3242f.jpg"
//               alt="Hero"
//               className="md:hidden w-full rounded-lg shadow-xl"
//             />
//             <img
//               src="https://bank-website.vercel.app/static/media/hero-desktop.0d38cf88.jpg"
//               alt="Hero Desktop"
//               className="hidden md:block w-full rounded-lg shadow-xl"
//             />
//           </div>
//         </div>
//       </section>

//       {/* Why Choose Easybank */}
//       <section className="py-16 px-6 bg-gray-50">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-3xl font-bold text-center mb-12">
//             Why choose Easybank?
//           </h2>
//           <p className="text-lg text-center max-w-3xl mx-auto text-gray-600 mb-14">
//             We leverage Open Banking to turn your bank account into your financial hub. Control your finances like never before.
//           </p>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {/* Feature 1 */}
//             <div className="bg-white p-8 rounded-lg shadow-md text-center">
//               <img
//                 src="https://bank-website.vercel.app/static/media/icon-online.8a167bdd.svg"
//                 alt="Online Banking"
//                 className="w-12 h-12 mx-auto mb-6"
//               />
//               <h3 className="text-xl font-semibold mb-4">Online Banking</h3>
//               <p className="text-gray-600">
//                 Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.
//               </p>
//             </div>

//             {/* Feature 2 */}
//             <div className="bg-white p-8 rounded-lg shadow-md text-center">
//               <img
//                 src="https://bank-website.vercel.app/static/media/icon-budgeting.5603b84a.svg"
//                 alt="Simple Budgeting"
//                 className="w-12 h-12 mx-auto mb-6"
//               />
//               <h3 className="text-xl font-semibold mb-4">Simple Budgeting</h3>
//               <p className="text-gray-600">
//                 See exactly where your money goes each month. Receive notifications when you’re close to hitting your limits.
//               </p>
//             </div>

//             {/* Feature 3 */}
//             <div className="bg-white p-8 rounded-lg shadow-md text-center">
//               <img
//                 src="https://bank-website.vercel.app/static/media/icon-onboarding.33847627.svg"
//                 alt="Fast Onboarding"
//                 className="w-12 h-12 mx-auto mb-6"
//               />
//               <h3 className="text-xl font-semibold mb-4">Fast Onboarding</h3>
//               <p className="text-gray-600">
//                 We don’t do branches. Open your account in minutes online and start taking control of your finances right away.
//               </p>
//             </div>

//             {/* Feature 4 */}
//             <div className="bg-white p-8 rounded-lg shadow-md text-center">
//               <img
//                 src="https://bank-website.vercel.app/static/media/icon-api.0ec7c831.svg"
//                 alt="Open API"
//                 className="w-12 h-12 mx-auto mb-6"
//               />
//               <h3 className="text-xl font-semibold mb-4">Open API</h3>
//               <p className="text-gray-600">
//                 Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Latest Articles */}
//       <section className="py-16 px-6 bg-white">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-3xl font-bold text-center mb-12">Latest Articles</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               {
//                 author: 'Claire Robinson',
//                 title: 'Receive money in any currency with no fees',
//                 excerpt:
//                   'The world is getting smaller and we’re becoming more mobile. So why should you be forced to only receive money in a single …',
//                 img: 'https://bank-website.vercel.app/static/media/image-currency.696336e4.jpg',
//               },
//               {
//                 author: 'Wilson Hutton',
//                 title: 'Treat yourself without worrying about money',
//                 excerpt:
//                   'Our simple budgeting feature allows you to separate out your spending and set realistic limits each month. That means you …',
//                 img: 'https://bank-website.vercel.app/static/media/image-restaurant.878995b8.jpg',
//               },
//               {
//                 author: 'Wilson Hutton',
//                 title: 'Take your Easybank card wherever you go',
//                 excerpt:
//                   'We want you to enjoy your travels. This is why we don’t charge any fees on purchases while you’re abroad. We’ll even show you …',
//                 img: 'https://bank-website.vercel.app/static/media/image-plane.7698eaa4.jpg',
//               },
//               {
//                 author: 'Claire Robinson',
//                 title: 'Our invite-only Beta accounts are now live!',
//                 excerpt:
//                   'After a lot of hard work by the whole team, we’re excited to launch our closed beta. It’s easy to request an invite through the site …',
//                 img: 'https://bank-website.vercel.app/static/media/image-confetti.090c910e.jpg',
//               },
//             ].map((article, idx) => (
//               <div
//                 key={idx}
//                 className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer transform hover:-translate-y-1"
//               >
//                 <img src={article.img} alt={article.title} className="w-full h-48 object-cover" />
//                 <div className="p-5">
//                   <p className="text-sm text-blue-600 mb-1">By {article.author}</p>
//                   <h3 className="font-semibold text-gray-800 mb-2">{article.title}</h3>
//                   <p className="text-sm text-gray-600 leading-relaxed">{article.excerpt}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// frontend/src/components/LandingPage.jsx
// import { useState } from 'react';

export default function LandingPage() {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/bg-intro-mobile.svg"
            alt="Mobile background"
            className="md:hidden w-full h-full object-cover opacity-50"
          />
          <img
            src="/images/bg-intro-desktop.svg"
            alt="Desktop background"
            className="hidden md:block w-full h-full object-cover opacity-50"
          />
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Next generation digital banking
            </h1>
            <p className="text-xl opacity-90 mb-8">
              Take your financial life online. Your Easybank account will be a one-stop-shop for spending, saving, budgeting, investing, and much more.
            </p>
            <button className="bg-yellow-500 hover:bg-yellow-400 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition transform hover:scale-105">
              Request Invite
            </button>
          </div>
          <div className="relative">
            <img src="/images/image-mockups.png" alt="Phones showing app" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Why Choose Easybank */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why choose Mybank?</h2>
          <p className="text-lg text-center max-w-3xl mx-auto text-gray-600 mb-14">
            We leverage Open Banking to turn your bank account into your financial hub. Control your finances like never before.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                img: "/images/icon-online.svg",
                title: "Online Banking",
                desc: "Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.",
              },
              {
                img: "/images/icon-budgeting.svg",
                title: "Simple Budgeting",
                desc: "See exactly where your money goes each month. Receive notifications when you’re close to hitting your limits.",
              },
              {
                img: "/images/icon-onboarding.svg",
                title: "Fast Onboarding",
                desc: "We don’t do branches. Open your account in minutes online and start taking control of your finances right away.",
              },
              {
                img: "/images/icon-api.svg",
                title: "Open API",
                desc: "Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.",
              },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-md text-center">
                <img src={feature.img} alt={feature.title} className="w-12 h-12 mx-auto mb-6" />
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                author: "Claire Robinson",
                title: "Receive money in any currency with no fees",
                excerpt:
                  "The world is getting smaller and we’re becoming more mobile. So why should you be forced to only receive money in a single …",
                img: "/images/image-currency.jpg",
              },
              {
                author: "Wilson Hutton",
                title: "Treat yourself without worrying about money",
                excerpt:
                  "Our simple budgeting feature allows you to separate out your spending and set realistic limits each month. That means you …",
                img: "/images/image-restaurant.jpg",
              },
              {
                author: "Wilson Hutton",
                title: "Take your Easybank card wherever you go",
                excerpt:
                  "We want you to enjoy your travels. This is why we don’t charge any fees on purchases while you’re abroad. We’ll even show you …",
                img: "/images/image-plane.jpg",
              },
              {
                author: "Claire Robinson",
                title: "Our invite-only Beta accounts are now live!",
                excerpt:
                  "After a lot of hard work by the whole team, we’re excited to launch our closed beta. It’s easy to request an invite through the site …",
                img: "/images/image-confetti.jpg",
              },
            ].map((article, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer transform hover:-translate-y-1"
              >
                <img src={article.img} alt={article.title} className="w-full h-48 object-cover" />
                <div className="p-5">
                  <p className="text-sm text-blue-600 mb-1">By {article.author}</p>
                  <h3 className="font-semibold text-gray-800 mb-2">{article.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{article.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <img src="/images/logo-footer.svg" alt="Easybank Logo" className="w-32" />
            </div>
            <nav className="flex space-x-6">
              <a href="#" className="hover:text-gray-300">About Us</a>
              <a href="#" className="hover:text-gray-300">Contact</a>
              <a href="#" className="hover:text-gray-300">Blog</a>
              <a href="#" className="hover:text-gray-300">Careers</a>
              <a href="#" className="hover:text-gray-300">Support</a>
              <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            </nav>
          </div>
          <div className="mt-8 flex flex-col md:flex-row justify-between items-center">
            <button className="bg-yellow-500 hover:bg-yellow-400 text-white font-semibold py-2 px-6 rounded-full">
              Request Invite
            </button>
            <p className="text-gray-400 mt-4 md:mt-0">© Mybank. All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}