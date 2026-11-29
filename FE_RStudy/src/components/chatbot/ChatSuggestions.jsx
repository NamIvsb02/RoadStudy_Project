export default function ChatSuggestions({ items, disabled, onPick }) {
  if (items.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <button
          key={item}
          type="button"
          disabled={disabled}
          onClick={() => onPick(item)}
          className="min-h-11 rounded-full border border-primary-200 bg-primary-50 px-4 py-2 text-left text-sm font-semibold text-primary transition-colors hover:bg-primary-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
        >
          {item}
        </button>
      ))}
    </div>
  );
}
