import { closestCenter, DndContext } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import React from "react";
import { v4 as uuidv4 } from "uuid";
import {
  addBtn,
  cardCls,
  Field,
  handleDragEnd,
  inputCls,
  removeBtn,
  sectionHeadingCls,
  SortableItem,
  useDndSensors,
} from "../shared";

interface Props {
  register: any;
  langArray: any;
}

const LanguagesSection: React.FC<Props> = ({ register, langArray }) => {
  const sensors = useDndSensors();

  return (
    <section>
      <h2 className={sectionHeadingCls}>Languages</h2>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={(e: any) =>
          handleDragEnd(e, langArray.fields, langArray.move)
        }
      >
        <SortableContext
          items={langArray.fields.map((f: any) => f.id)}
          strategy={verticalListSortingStrategy}
        >
          {langArray.fields.map((item: any, idx: number) => (
            <SortableItem id={item.id} key={item.id}>
              <div className={cardCls}>
                <input
                  type="hidden"
                  {...register(`languages.${idx}.id` as const)}
                />
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Language">
                    <input
                      placeholder="English"
                      {...register(`languages.${idx}.name` as const)}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Level (0–5)">
                    <input
                      type="number"
                      min={0}
                      max={5}
                      {...register(`languages.${idx}.level` as const, {
                        valueAsNumber: true,
                      })}
                      className={inputCls}
                    />
                  </Field>
                </div>
                <button
                  type="button"
                  onClick={() => langArray.remove(idx)}
                  style={removeBtn}
                >
                  ✕ Remove
                </button>
              </div>
            </SortableItem>
          ))}
        </SortableContext>
      </DndContext>
      <button
        type="button"
        onClick={() =>
          langArray.append({ id: uuidv4(), name: "", level: 0 } as any)
        }
        style={addBtn}
      >
        + Add language
      </button>
    </section>
  );
};

export default LanguagesSection;
