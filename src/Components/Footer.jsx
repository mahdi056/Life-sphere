const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* About */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">LifeSphere</h3>
          <p className="text-gray-400">
            LifeSphere is your hub for heart health insights, personalized movie recommendations, local crime risk analysis, and sustainability tips.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-yellow-500 transition">Home</a></li>
            <li><a href="/heart" className="hover:text-red-500 transition">Heart Health</a></li>
            <li><a href="/movies" className="hover:text-yellow-500 transition">Movie Recommender</a></li>
            <li><a href="/crime" className="hover:text-red-500 transition">Crime Risk</a></li>
            <li><a href="/sustainability" className="hover:text-green-500 transition">Sustainability</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
          <p className="text-gray-400">Email: support@lifesphere.com</p>
          <p className="text-gray-400">Phone: +880 1707226784</p>
          <p className="text-gray-400">Address: Kamal Bazar, Sylhet, Bangladesh</p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Follow Us</h3>
          <div className="flex flex-col space-x-4">
            <a href="#" className="hover:text-blue-500 transition">Facebook</a>
            <a href="#" className="hover:text-blue-400 transition">Twitter</a>
            <a href="#" className="hover:text-pink-500 transition">Instagram</a>
            <a href="#" className="hover:text-purple-500 transition">LinkedIn</a>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} LifeSphere. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
