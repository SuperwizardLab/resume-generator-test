import React from 'react';
import { sectionHeadingCls, textareaCls } from '../shared';

interface Props {
  register: any
}

const SummarySection: React.FC<Props> = ({ register }) => (
  <section>
    <h2 className={sectionHeadingCls}>Summary</h2>
    <textarea
      placeholder="A brief professional summary..."
      {...register('summary')}
      className={textareaCls}
    />
  </section>
);

export default SummarySection;
