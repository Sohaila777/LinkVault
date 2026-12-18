import { FiExternalLink } from "react-icons/fi";
import BookmarkCard from "../components/bookmarks/BookmarkCard";
import reactImage from "../assets/react.png";
import taiwindImage from "../assets/taiwind.jpg";
import HuggingFace from "../assets/HuggingFace.png";
export default function HomePage() {
  return (
    <>
      <div className="p-6 dark:bg-[#020618]">
        <div>
          <div className="text flex items-center justify-between">
            <h1 className="text-[#0F172B] dark:text-[#F1F5F9] font-semibold text-[20px] leading-7 --tw-tracking">
              All Bookmarks
            </h1>
            <button className="font-semibold text-card text-[#314158] flex items-center border border-border bg-white dark:bg-[#0F172B] dark:text-[#E2E8F0] dark:border-[#1D293D] rounded-lg py-[5.75px] px-[11.75px] hover:shadow-[0_1px_2px_0_rgba(0,0,0,0.05),0_0_0_1px_#0000000D] gap-1.5 leading-4">
              <FiExternalLink />
              Open All
            </button>
          </div>
          <p className="dark:text-[#90A1B9] text-text text-card font-normal leading-4">
            7 bookmarks
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <BookmarkCard
            image={reactImage}
            domain="react.dev"
            collection="Frontend & React"
            title="React - The Library for Web and Native User Interfaces"
            description="React lets you build user interfaces out of individual pieces called components."
            isFavorite={true}
          />
          <BookmarkCard
            image={taiwindImage}
            domain="tailwindcss.com"
            collection="Frontend & React"
            title="Tailwind CSS - Rapidly build modern websites without ever leaving your HTML"
            description="A utility-first CSS framework packed with classes like flex, pt-4, text-center and rotate-90."
            isFavorite={true}
          />
          <BookmarkCard
            domain="vite.dev"
            collection="Frontend & React"
            title="Vite | Next Generation Frontend Tooling"
            description="Instant server start, lightning fast HMR, and rich features for modern web projects."
            isFavorite={false}
          />
          <BookmarkCard
            domain="lucide.dev"
            collection="Frontend & React"
            title="Vite | Next Generation Frontend Tooling"
            description="Instant server start, lightning fast HMR, and rich features for modern web projects."
            isFavorite={false}
          />
          <BookmarkCard
            domain="platform.openai.com"
            collection="AI & Tools"
            title="OpenAI Platform Documentation"
            description="Explore developer resources, tutorials, API docs, and dynamic examples to get the most out of OpenAI."
            isFavorite={true}
          />
          <BookmarkCard
            image={HuggingFace}
            domain="huggingface.co"
            collection="AI & Tools"
            title="Hugging Face – Models"
            description="Discover, download, and test thousands of open-source machine learning models and datasets."
            isFavorite={false}
          />
          <BookmarkCard
            domain="martinfowler.com"
            collection="Reading List"
            title="Patterns of Distributed Systems"
            description="A catalog of common architectural patterns for building reliable distributed systems."
            isFavorite={false}
          />
        </div>
      </div>
    </>
  );
}
