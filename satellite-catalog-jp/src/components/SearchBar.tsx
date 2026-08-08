export default function SearchBar() {
  return (
    <form action="/products" method="GET" className="flex w-full max-w-xs items-center">
      <label htmlFor="header-search" className="sr-only">
        部品・企業を検索
      </label>
      <input
        id="header-search"
        type="text"
        name="q"
        placeholder="部品名・企業名で検索"
        className="w-full rounded-l-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 whitespace-nowrap rounded-r-md border border-l-0 border-slate-700 bg-sky-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-sky-500"
      >
        検索
      </button>
    </form>
  );
}
