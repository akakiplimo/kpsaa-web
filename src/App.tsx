import { useState } from 'react';
import { RouterProvider } from './router';
import { Header } from './components/Header';
import { Hero } from './sections/Hero';
import { Intro } from './sections/Intro';
import { Leadership } from './sections/Leadership';
import { Committees } from './sections/Committees';
import { Members } from './sections/Members';
import { Scholarship } from './sections/Scholarship';
import { GiveBack } from './sections/GiveBack';
import { Events } from './sections/Events';
import { News } from './sections/News';
import { ContactForm } from './sections/ContactForm';
import { ContactDetails } from './sections/ContactDetails';

export default function App() {
  // Choosing a "give back" option or an event pre-fills the contact form with that topic.
  const [topic, setTopic] = useState('');

  return (
    <RouterProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Intro />
        <Leadership />
        <Committees onEnquire={setTopic} />
        <Members />
        <Scholarship />
        <GiveBack onEnquire={setTopic} />
        <Events onEnquire={setTopic} />
        <News />
        <ContactForm topic={topic} />
      </main>
      <ContactDetails />
    </RouterProvider>
  );
}
