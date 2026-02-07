import { useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { KanbanColumn } from "./KanbanColumn";
import { type ColumnType } from "../../types";
import "../../index.css";

const initialData: ColumnType[] = [
  {
    id: "todo",
    title: "Todo",
    color: "blue",
    cards: [
      { id: "1", title: "Create initial project plan" },
      { id: "2", title: "Design landing page" },
      { id: "3", title: "Review codebase structure" },
    ],
  },
  {
    id: "progress",
    title: "In Progress",
    color: "orange",
    cards: [
      { id: "4", title: "Implement authentication" },
      { id: "5", title: "Set up database schema" },
      { id: "6", title: "Fix navbar bugs" },
    ],
  },
  {
    id: "done",
    title: "Done",
    color: "green",
    cards: [
      { id: "7", title: "Organize project repository" },
      { id: "8", title: "Write API documentation" },
    ],
  },
];

export const KanbanBoard = () => {
  const [columns, setColumns] = useState<ColumnType[]>(initialData);

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="kanban-board">
        <div className="kanban-columns">
          {columns.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
              columns={columns}
              setColumns={setColumns}
            />
          ))}
        </div>
      </div>
    </DndProvider>
  );
};
