import { NavLink } from "react-router-dom";
import { BookOpen, PlusCircle, X } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-17 z-50 h-full left-0
          w-64 bg-white border-r
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          
          md:static md:translate-x-0
          md:sticky md:top-16
          md:h-[calc(100vh-4rem)]
        `}
      >
        {/* Mobile header */}
        <div className="flex items-center justify-between p-4 border-b md:hidden">
          <span className="font-semibold">Menu</span>
          <button onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          <NavLink
            to="/blogs"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded-md transition
               ${isActive ? "bg-gray-100 font-medium" : "hover:bg-gray-50"}`
            }
          >
            <BookOpen size={18} />
            Blogs
          </NavLink>

          <NavLink
            to="/create-blog"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded-md transition
               ${isActive ? "bg-gray-100 font-medium" : "hover:bg-gray-50"}`
            }
          >
            <PlusCircle size={18} />
            Create Blog
          </NavLink>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
