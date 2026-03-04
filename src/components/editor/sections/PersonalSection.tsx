import React from "react";
import { Field, inputCls, sectionHeadingCls } from "../shared";

interface Props {
  register: any;
}

const PersonalSection: React.FC<Props> = ({ register }) => (
  <section>
    <h2 className={sectionHeadingCls}>Personal Information</h2>
    <div className="grid grid-cols-2 gap-2">
      <Field label="First name">
        <input
          placeholder="John"
          {...register("personal.firstName")}
          className={inputCls}
        />
      </Field>
      <Field label="Last name">
        <input
          placeholder="Doe"
          {...register("personal.lastName")}
          className={inputCls}
        />
      </Field>
    </div>
    <div className="mt-2 space-y-2">
      <Field label="Email">
        <input
          placeholder="john@example.com"
          {...register("personal.email")}
          className={inputCls}
        />
      </Field>
      <Field label="Phone">
        <input
          placeholder="+1 555 000 0000"
          {...register("personal.phone")}
          className={inputCls}
        />
      </Field>
      <Field label="Address">
        <input
          placeholder="City, Country"
          {...register("personal.address")}
          className={inputCls}
        />
      </Field>
      <Field label="LinkedIn URL">
        <input
          placeholder="linkedin.com/in/..."
          {...register("personal.linkedIn")}
          className={inputCls}
        />
      </Field>
      <Field label="Website">
        <input
          placeholder="yoursite.com"
          {...register("personal.website")}
          className={inputCls}
        />
      </Field>
      <Field label="Profile picture URL">
        <input
          placeholder="https://..."
          {...register("personal.profilePictureUrl")}
          className={inputCls}
        />
      </Field>
    </div>
  </section>
);

export default PersonalSection;
