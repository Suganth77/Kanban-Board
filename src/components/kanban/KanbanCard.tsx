import { useState, useRef, useEffect } from "react";
import { useDrag } from "react-dnd";
import { type CardType, type ColumnType } from "../../types";

const ITEM_TYPE = "CARD";

interface Props {
  card: CardType;
  columnId: string;
  columns: ColumnType[];
  setColumns: React.Dispatch<React.SetStateAction<ColumnType[]>>;
  isDoneColumn: boolean;
}

export const KanbanCard = ({
  card,
  columnId,
  columns,
  setColumns,
  isDoneColumn,
}: Props) => {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(card.title);

  const cardRef = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: ITEM_TYPE,
    item: { card, from: columnId },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  useEffect(() => {
    if (cardRef.current) {
      drag(cardRef);
    }
  }, [drag]);

  const save = () => {
    setColumns((prev) =>
      prev.map((c) =>
        c.id === columnId
          ? {
              ...c,
              cards: c.cards.map((cd) =>
                cd.id === card.id ? { ...cd, title: text } : cd,
              ),
            }
          : c,
      ),
    );
    setEditing(false);
  };

  const remove = () => {
    setColumns((prev) =>
      prev.map((c) =>
        c.id === columnId
          ? { ...c, cards: c.cards.filter((cd) => cd.id !== card.id) }
          : c,
      ),
    );
  };

  return (
    <div
      ref={cardRef}
      className="kanban-card"
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      {editing ? (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={save}
          autoFocus
        />
      ) : (
        <span onDoubleClick={() => setEditing(true)}>{card.title}</span>
      )}

      {!isDoneColumn && (
        <button
          className="delete-card"
          onClick={remove}
          aria-label="Delete card"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      )}
    </div>
  );
};
