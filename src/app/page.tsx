import Image from "next/image";
import { Github, Mail } from "lucide-react";
import WeChatTooltip from "./components/WeChatTooltip";

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-20">
      <main className="w-full max-w-xl">
        {/* Card Container */}
        <div className="border border-zinc-200 rounded-lg p-12 sm:p-16 bg-white">
          {/* Hero Section */}
          <div className="flex flex-col items-center text-center mb-10">
            <div className="mb-6">
              <Image
                src="/mine.jpg"
                alt="淡风11清云"
                width={100}
                height={100}
                className="rounded-full object-cover"
                priority
              />
            </div>
            <h1 className="text-2xl font-light tracking-tight text-zinc-900 sm:text-3xl">
              淡风11清云
            </h1>
          </div>

          {/* Divider */}
          <div className="border-t border-zinc-200 my-10"></div>

          {/* Introduction Section */}
          <div className="mb-10">
            <p className="leading-relaxed text-zinc-700 text-base sm:text-lg mb-4">
              <span className="font-semibold">座右铭：</span>执行力是第一生产力。
            </p>
            <p className="leading-relaxed text-zinc-700 text-base sm:text-lg mb-4">
              <span className="font-semibold">简介：</span>淡风11清云，05年大学生，从前端实习到ai产品实习到现在目标一人创业，保持终身学习，保持谦虚，执行力为王。
            </p>
            <p className="text-zinc-600 text-sm sm:text-base">
              <span className="font-semibold">当前身份：</span>Ai产品经理
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-zinc-200 my-10"></div>

          {/* Social Links Section */}
          <div className="flex justify-center gap-8">
            <a
              href="https://github.com/huangwenxuangod?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-zinc-600 transition-colors hover:text-zinc-900"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5 transition-transform group-hover:scale-110" />
              <span className="text-sm">GitHub</span>
            </a>
            <a
              href="mailto:huangwencg@gmail.com"
              className="group flex items-center gap-2 text-zinc-600 transition-colors hover:text-zinc-900"
              aria-label="Email"
            >
              <Mail className="h-5 w-5 transition-transform group-hover:scale-110" />
              <span className="text-sm">Email</span>
            </a>
            <WeChatTooltip />
          </div>
        </div>
      </main>
    </div>
  );
}
