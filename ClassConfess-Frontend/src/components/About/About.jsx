import {
    CpuChipIcon,
    HeartIcon,
    ShieldCheckIcon,
    UserGroupIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <ShieldCheckIcon className="h-10 w-10 text-pink-400" />,
      title: "Complete Anonymity",
      desc: "Your identity is protected. Share thoughts without fear of exposure.",
    },
    {
      icon: <CpuChipIcon className="h-10 w-10 text-fuchsia-400" />,
      title: "AI Moderation",
      desc: "Advanced AI reviews all content to maintain a safe environment.",
    },
    {
      icon: <HeartIcon className="h-10 w-10 text-indigo-400" />,
      title: "Supportive Community",
      desc: "Connect with fellow students through shared experiences and support.",
    },
    {
      icon: <UserGroupIcon className="h-10 w-10 text-purple-400" />,
      title: "Student Focused",
      desc: "Designed specifically for college students to share academic and personal experiences.",
    },
  ];

  const handleShareClick = () => {
    navigate("/post");
  };

  return (
    <section className="flex items-center justify-center min-h-screen bg-gradient-to-br from-fuchsia-600 via-purple-600 to-indigo-600 p-8">
      <div className="w-full max-w-6xl bg-black/40 backdrop-blur-2xl border border-white/30 shadow-2xl rounded-3xl p-12 animate-fadeIn space-y-12">
        {/* Title */}
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-white drop-shadow-lg mb-4">
            About <span className="text-pink-300">ClassConfess</span>
          </h2>
          <p className="text-white text-lg drop-shadow-sm">
            A safe, anonymous platform for college students to share experiences
            and connect.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white/10 border border-white/20 rounded-2xl p-6 text-left hover:border-pink-400/60 hover:bg-white/20 transition transform hover:scale-[1.03] duration-300"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2 drop-shadow-sm">
                {item.title}
              </h3>
              <p className="text-gray-200 text-sm drop-shadow-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-white/10 border border-white/20 rounded-3xl p-10 text-center backdrop-blur-sm">
          <h3 className="text-2xl font-bold text-white mb-3 drop-shadow-lg">
            Ready to Share?
          </h3>
          <p className="text-white text-sm mb-6 drop-shadow-sm">
            Join thousands of students who have found their voice through
            ClassConfess.
          </p>
          <button
            onClick={handleShareClick}
            className="px-6 py-3 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 text-white font-semibold rounded-2xl shadow-xl hover:scale-[1.03] hover:shadow-pink-500/50 transition-transform duration-300"
          >
            Share Your Story
          </button>
        </div>
      </div>
    </section>
  );
}

export default About;
