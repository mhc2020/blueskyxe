const RightSideMenu = () => {
  const menuItems = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
    { id: "testimonials", label: "Testimonials" },
    { id: "footer", label: "About" },
  ];

  return (
    <nav className="fixed right-4 top-1/2 z-50 -translate-y-1/2">
      <div className="flex flex-col gap-3 rounded-3xl bg-slate-900/80 p-3 shadow-soft backdrop-blur">
        {menuItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="group flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-primary hover:bg-primary hover:text-slate-950"
          >
            <span className="h-2 w-2 rounded-full bg-slate-500 transition group-hover:bg-slate-950" />
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
};

export default RightSideMenu;
