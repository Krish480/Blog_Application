import { Menu } from "lucide-react";

const Header = ({ onMenuClick }: { onMenuClick: () => void }) => {
  return (
    <header className="fixed w-full top-0 z-60 border-b bg-white">
      <div className="flex items-center justify-between px-4 md:px-6 py-4">
        <div className="flex items-center gap-3">
          {/* Mobile menu button */}
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 rounded-md hover:bg-gray-100"
          >
            <Menu size={20} />
          </button>

          <h1 className="text-lg md:text-xl font-bold">
            CA Monk Blog
          </h1>
        </div>

        <span className="flex gap-6 text-sm text-muted-foreground">
          <a className="px-2 py-1 bg-gray-100 rounded" href="">Finance</a>
          <a className="px-2 py-1 bg-gray-100 rounded" href="">Tech</a>
          <a className="px-2 py-1 bg-gray-100 rounded" href="">Growth</a>
        </span>
      </div>
    </header>
  );
};

export default Header;
