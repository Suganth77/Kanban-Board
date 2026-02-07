import { useRef, useEffect } from "react";
import { useDrop } from "react-dnd";
import { KanbanCard } from "./KanbanCard";
import { type ColumnType, type CardType } from "../../types";

const ITEM_TYPE = "CARD";

interface Props {
  column: ColumnType;
  columns: ColumnType[];
  setColumns: React.Dispatch<React.SetStateAction<ColumnType[]>>;
}

export const KanbanColumn = ({ column, columns, setColumns }: Props) => {
  const columnRef = useRef<HTMLDivElement>(null);

  const [, drop] = useDrop(() => ({
    accept: ITEM_TYPE,
    drop: (item: { card: CardType; from: string }) => {
      if (item.from === column.id) return;

      setColumns((prev) => {
        const next = structuredClone(prev);
        const source = next.find((c) => c.id === item.from)!;
        const target = next.find((c) => c.id === column.id)!;

        source.cards = source.cards.filter((c) => c.id !== item.card.id);
        target.cards.push(item.card);

        return next;
      });
    },
  }));

  useEffect(() => {
    if (columnRef.current) {
      drop(columnRef);
    }
  }, [drop]);

  const addCard = () => {
    const title = prompt("Enter card title");
    if (!title) return;

    setColumns((prev) =>
      prev.map((c) =>
        c.id === column.id
          ? {
              ...c,
              cards: [...c.cards, { id: crypto.randomUUID(), title }],
            }
          : c,
      ),
    );
  };

  return (
    <div ref={columnRef} className="kanban-column">
      <div className={`column-header ${column.color}`}>
        <span>{column.title}</span>
        <span className="count">{column.cards.length}</span>
        <button className="add-icon" onClick={addCard} aria-label="Add card">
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
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>

      <button className="add-card" onClick={addCard}>
        + Add Card
      </button>
      {column.cards.map((card) => (
        <KanbanCard
          key={card.id}
          card={card}
          columnId={column.id}
          columns={columns}
          setColumns={setColumns}
          isDoneColumn={column.title === "Done"}
        />
      ))}
    </div>
  );
};
