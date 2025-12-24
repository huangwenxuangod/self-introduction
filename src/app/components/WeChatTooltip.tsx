"use client";

import { MessageCircle, Check } from "lucide-react";
import { useState } from "react";

export default function WeChatTooltip() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [copied, setCopied] = useState(false);
  const wechatId = "hwx3745359";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(wechatId);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setShowTooltip(false);
      }, 2000);
    } catch (err) {
      console.error("复制失败:", err);
    }
  };

  return (
    <div className="relative">
      <button
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => !copied && setShowTooltip(false)}
        onClick={handleCopy}
        className="group flex items-center gap-2 text-zinc-600 transition-colors hover:text-zinc-900 cursor-pointer"
        aria-label="微信"
      >
        <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />
        <span className="text-sm">微信</span>
      </button>
      {showTooltip && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-zinc-900 text-white text-sm rounded-md whitespace-nowrap shadow-lg z-10">
          <div className="flex items-center gap-2">
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span>已复制</span>
              </>
            ) : (
              <>
                <span>{wechatId}</span>
                <span className="text-zinc-400 text-xs ml-1">点击复制</span>
              </>
            )}
          </div>
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1">
            <div className="border-4 border-transparent border-t-zinc-900"></div>
          </div>
        </div>
      )}
    </div>
  );
}

