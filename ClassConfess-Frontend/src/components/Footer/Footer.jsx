import { ChatBubbleLeftRightIcon, HeartIcon } from "@heroicons/react/24/outline";

function Footer() {
  return (
    <footer className="bg-gradient-to-t from-purple-800 via-purple-700 to-indigo-800 text-white py-8">
      <div className="max-w-5xl mx-auto px-6 text-center space-y-4">

        {/* Logo & Description */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <ChatBubbleLeftRightIcon className="h-5 w-5 text-pink-300 drop-shadow-md" />
            <span className="text-lg font-bold text-white drop-shadow-md">ClassConfess</span>
          </div>
          <p className="text-sm text-white/90 drop-shadow-sm">
            A secure space for anonymous college confessions. Your privacy is protected.
          </p>
        </div>

        {/* Links */}
        <div className="flex justify-center gap-6 text-sm">
          <a href="#privacy" className="hover:text-pink-300 transition-all duration-300">Privacy Policy</a>
          <a href="#guidelines" className="hover:text-pink-300 transition-all duration-300">Guidelines</a>
          <a href="#contact" className="hover:text-pink-300 transition-all duration-300">Contact</a>
        </div>

        {/* Credits */}
        <div className="text-xs flex justify-center items-center gap-1 text-white/70">
          Made with <HeartIcon className="h-4 w-4 text-pink-500" /> by students of MIT-WPU
        </div>
      </div>
    </footer>
  );
}

export default Footer;
