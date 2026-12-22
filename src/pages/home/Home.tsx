import Hero from './sections/Hero';
import SelectedWork from './sections/SelectedWork';
import Expertise from './sections/Expertise';
import About from './sections/About';
import Contact from './sections/Contact';

const Home: React.FC = () => (
	<>
		<Hero />
		<SelectedWork />
		<Expertise />
		<About />
		<Contact />
	</>
);

export default Home;