
import avatar from "../assets/alex.png";

function UserMenu() {
  return (
    <button
      className="flex items-center gap-[10px] whitespace-nowrap rounded-[10px] border-0 bg-transparent px-[10px] py-[6px] text-[15px] font-semibold text-[#43516b] cursor-pointer hover:bg-[#f0f6fa]"
      type="button"
    >
      <img
        className="block h-[42px] w-[42px] shrink-0 rounded-full bg-[#e9f5ff] object-cover"
        src={avatar}
        alt=""
      />

      <span>Alex</span>

      <span aria-hidden="true">⌄</span>
    </button>
  );
}

export default UserMenu;

