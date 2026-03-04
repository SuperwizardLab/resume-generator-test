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
  eduArray: any;
}

const EducationSection: React.FC<Props> = ({ register, eduArray }) => {
  const sensors = useDndSensors();

  return (
    <section>
      <h2 className={sectionHeadingCls}>Education</h2>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={(e: any) => handleDragEnd(e, eduArray.fields, eduArray.move)}
      >
        <SortableContext
          items={eduArray.fields.map((f: any) => f.id)}
          strategy={verticalListSortingStrategy}
        >
          {eduArray.fields.map((item: any, idx: number) => (
            <SortableItem id={item.id} key={item.id}>
              <div className={cardCls}>
                <input
                  type="hidden"
                  {...register(`education.${idx}.id` as const)}
                />
                <Field label="Institution">
                  <input
                    placeholder="MIT"
                    {...register(`education.${idx}.institution` as const)}
                    className={inputCls}
                  />
                </Field>
                <Field label="Degree">
                  <input
                    placeholder="B.Sc. Computer Science"
                    {...register(`education.${idx}.degree` as const)}
                    className={inputCls}
                  />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Start date">
                    <input
                      placeholder="Sep 2018"
                      {...register(`education.${idx}.startDate` as const)}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="End date">
                    <input
                      placeholder="Jun 2022"
                      {...register(`education.${idx}.endDate` as const)}
                      className={inputCls}
                    />
                  </Field>
                </div>
                <button
                  type="button"
                  onClick={() => eduArray.remove(idx)}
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
          eduArray.append({
            id: uuidv4(),
            institution: "",
            degree: "",
            startDate: "",
            endDate: "",
            description: "",
          } as any)
        }
        style={addBtn}
      >
        + Add education
      </button>
    </section>
  );
};

export default EducationSection;
