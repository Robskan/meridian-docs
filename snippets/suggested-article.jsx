export const SuggestedArticle = ({ title, href, children }) => {
  return (
    <a
      href={href}
      className="not-prose block rounded-2xl border border-zinc-950/10 dark:border-white/10 p-6 no-underline hover:border-primary dark:hover:border-primary-light transition-colors"
    >
      <p className="text-sm text-zinc-500 dark:text-zinc-400 m-0">Suggested article</p>
      <p className="font-semibold text-zinc-950 dark:text-white mt-1 mb-0">{title}</p>
      {children && (
        <p className="text-zinc-600 dark:text-zinc-400 mt-1 mb-0">{children}</p>
      )}
    </a>
  );
  };