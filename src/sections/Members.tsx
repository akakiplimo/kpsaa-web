import { members } from '../content';
import { Stripes } from '../components/Stripes';

export function Members() {
  return (
    <section className="panel panel--green members" data-section="about">
      <Stripes tone="red" reverse className="gutter-stripes gutter-stripes--events" />
      <h2 className="title reveal">{members.title}</h2>
      <p className="lead">{members.lead}</p>
      {/* The design leaves the rest of this panel empty: member content goes here. */}
    </section>
  );
}
